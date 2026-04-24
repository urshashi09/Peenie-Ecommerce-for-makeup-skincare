const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Multer config for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadPath)){
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// POST /api/photos/upload
router.post('/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

        const { uid, milestoneDay } = req.body;
        
        let user = await prisma.user.findUnique({ where: { uid }});
        if (!user) user = await prisma.user.create({ data: { uid, walletBalance: 0 }});
        
        // Save the relative URL to be served by Express static
        const imageUrl = `/uploads/${req.file.filename}`;

        const photo = await prisma.photoMilestone.create({
            data: {
                userId: uid,
                milestoneDay: parseInt(milestoneDay || 0),
                imageUrl: imageUrl
            }
        });
        
        res.json({ success: true, photo });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/photos/:uid
router.get('/:uid', async (req, res) => {
    try {
        const photos = await prisma.photoMilestone.findMany({
            where: { userId: req.params.uid },
            orderBy: { createdAt: 'desc' }
        });
        res.json(photos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
