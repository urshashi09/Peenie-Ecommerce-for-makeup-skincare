const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/products
router.get('/', async (req, res) => {
    try {
        const { category, brand } = req.query;
        let filters = {};
        if (category) filters.category = category;
        if (brand) filters.brand = brand;
        
        const products = await prisma.product.findMany({ where: filters });
        const formatted = products.map(p => ({ ...p, image_url: p.image }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: parseInt(req.params.id) }
        });
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/products/category/:category
router.get('/category/:category', async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            where: { category: req.params.category }
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/products/brand/:brand
router.get('/brand/:brand', async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            where: { brand: req.params.brand }
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Categories & Brands
router.get('/meta/categories', async (req, res) => {
    try {
        const items = await prisma.product.findMany({ select: { category: true }, distinct: ['category'] });
        res.json(items.map(i => i.category));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/meta/brands', async (req, res) => {
    try {
        const items = await prisma.product.findMany({ select: { brand: true }, distinct: ['brand'] });
        res.json(items.map(i => i.brand));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
