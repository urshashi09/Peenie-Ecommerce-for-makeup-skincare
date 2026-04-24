const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
    try {
        const items = await prisma.product.findMany({ select: { brand: true }, distinct: ['brand'] });
        res.json(items.map(i => i.brand));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
