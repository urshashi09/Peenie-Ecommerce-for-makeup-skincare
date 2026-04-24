const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/cart/:uid
router.get('/:uid', async (req, res) => {
    try {
        const cartItems = await prisma.cartItem.findMany({
            where: { userId: req.params.uid },
            include: { product: true }
        });
        res.json(cartItems);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/cart/add
router.post('/add', async (req, res) => {
    try {
        const { uid, productId, quantity } = req.body;
        
        // Ensure user exists
        let user = await prisma.user.findUnique({ where: { uid }});
        if (!user) user = await prisma.user.create({ data: { uid, walletBalance: 0 }});

        let cartItem = await prisma.cartItem.findFirst({
            where: { userId: uid, productId: parseInt(productId) }
        });

        if (cartItem) {
            cartItem = await prisma.cartItem.update({
                where: { id: cartItem.id },
                data: { quantity: cartItem.quantity + (quantity || 1) },
                include: { product: true }
            });
        } else {
            cartItem = await prisma.cartItem.create({
                data: { userId: uid, productId: parseInt(productId), quantity: quantity || 1 },
                include: { product: true }
            });
        }
        res.json(cartItem);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/cart/update
router.put('/update', async (req, res) => {
    try {
        const { uid, productId, quantity } = req.body;
        const cartItem = await prisma.cartItem.findFirst({
            where: { userId: uid, productId: parseInt(productId) }
        });

        if (!cartItem) return res.status(404).json({ error: "Item not found in cart" });

        const updated = await prisma.cartItem.update({
            where: { id: cartItem.id },
            data: { quantity },
            include: { product: true }
        });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE /api/cart/:uid/:productId
router.delete('/:uid/:productId', async (req, res) => {
    try {
        const cartItem = await prisma.cartItem.findFirst({
            where: { userId: req.params.uid, productId: parseInt(req.params.productId) }
        });

        if (cartItem) {
            await prisma.cartItem.delete({ where: { id: cartItem.id } });
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
