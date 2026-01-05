const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    type: { type: String, default: 'Tablet' }, // Tablet, Syrup, Injection, etc.
    frequency: { type: [String], required: true }, // e.g., ["08:00", "14:00", "20:00"]
    startDate: { type: Date, required: true },
    endDate: { type: Date },
});

module.exports = mongoose.model('Medicine', medicineSchema);
