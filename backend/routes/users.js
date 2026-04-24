const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/users/:uid
router.get('/:uid', async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { uid: req.params.uid }
        });
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/users/sync
router.post('/sync', async (req, res) => {
    try {
        const { uid, email, displayName } = req.body;
        
        let user = await prisma.user.findUnique({
            where: { uid }
        });
        
        if (!user) {
            user = await prisma.user.create({
                data: { uid, walletBalance: 0 }
            });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/users/:uid/wallet
router.put('/:uid/wallet', async (req, res) => {
    try {
        const { amount } = req.body; // Can be positive (add) or negative (deduct)
        
        const user = await prisma.user.update({
            where: { uid: req.params.uid },
            data: {
                walletBalance: { increment: amount }
            }
        });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
