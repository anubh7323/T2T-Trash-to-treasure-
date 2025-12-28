const mongoose = require('mongoose');

const recycleRequestSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    itemName: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true }, // e.g., 'Plastic', 'Electronics', 'Paper'
    weight: { type: Number, required: true }, // in kg
    images: [{ type: String }],
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    pointsAwarded: { type: Number, default: 0 },
    adminNotes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('RecycleRequest', recycleRequestSchema);
