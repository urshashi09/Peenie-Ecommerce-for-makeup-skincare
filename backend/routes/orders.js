const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// POST /api/orders
router.post('/', async (req, res) => {
    try {
        const { uid, items, totalAmount } = req.body;
        
        // Create the order, clear the cart
        const order = await prisma.order.create({
            data: {
                userId: uid,
                totalAmount,
                status: 'COMPLETED', // Or PENDING for payment integration
                items: {
                    create: items.map(item => ({
                        productId: parseInt(item.productId || item.id), // Depends on frontend model
                        quantity: item.quantity,
                        price: item.price
                    }))
                }
            },
            include: { items: { include: { product: true } } }
        });

        // Clear cart for user
        await prisma.cartItem.deleteMany({
            where: { userId: uid }
        });

        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/orders/:uid
router.get('/:uid', async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            where: { userId: req.params.uid },
            include: { items: { include: { product: true } } },
            orderBy: { createdAt: 'desc' }
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
