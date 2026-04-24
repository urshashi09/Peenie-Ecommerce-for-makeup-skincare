const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/routine/:uid
router.get('/:uid', async (req, res) => {
    try {
        let routine = await prisma.routine.findFirst({
            where: { userId: req.params.uid }
        });
        
        if (!routine) {
            // Return empty logic rather than error
            return res.json({ steps: [] });
        }
        res.json(JSON.parse(routine.data));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/routine/:uid
router.put('/:uid', async (req, res) => {
    try {
        const uid = req.params.uid;
        const routineData = req.body; // Expect JSON object
        
        let routine = await prisma.routine.findFirst({
            where: { userId: uid }
        });

        if (routine) {
            routine = await prisma.routine.update({
                where: { id: routine.id },
                data: { data: JSON.stringify(routineData) }
            });
        } else {
            // Need user verification
            let user = await prisma.user.findUnique({ where: { uid }});
            if (!user) await prisma.user.create({ data: { uid, walletBalance: 0 }});

            routine = await prisma.routine.create({
                data: { userId: uid, data: JSON.stringify(routineData) }
            });
        }
        res.json(JSON.parse(routine.data));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/routine/:uid/complete
router.post('/:uid/complete', async (req, res) => {
    try {
        const { stepId, stepName } = req.body; // Can be used for analytics/streaks
        // Placeholder for step completion backend logic
        res.json({ success: true, stepId, stepName, message: "Step completed" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
