const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
    try {
        const items = await prisma.product.groupBy({
            by: ['category'],
            _count: {
                id: true
            }
        });
        res.json(items.map(i => ({ id: i.category, name: i.category, product_count: i._count.id })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
