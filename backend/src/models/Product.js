const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    condition: { type: String, enum: ['New', 'Used', 'Recyclable'], required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    images: [{ type: String }],
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['Active', 'Sold', 'Inactive'], default: 'Active' },
    ecoScore: { type: Number, min: 1, max: 10, default: 5 },
    materials: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
