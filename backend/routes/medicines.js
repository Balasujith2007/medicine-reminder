const router = require('express').Router();
const Medicine = require('../models/Medicine');
const verify = require('../middleware/auth');

// Get all medicines for logic user
router.get('/', verify, async (req, res) => {
    try {
        const medicines = await Medicine.find({ userId: req.user._id });
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add new medicine
router.post('/', verify, async (req, res) => {
    const { name, dosage, frequency, startDate, endDate, type } = req.body;
    const medicine = new Medicine({
        userId: req.user._id,
        name,
        dosage,
        frequency,
        startDate,
        endDate,
        type
    });

    try {
        const savedMedicine = await medicine.save();
        res.status(201).json(savedMedicine);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete medicine
router.delete('/:id', verify, async (req, res) => {
    try {
        const removedMedicine = await Medicine.deleteOne({ _id: req.params.id, userId: req.user._id });
        res.json(removedMedicine);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
