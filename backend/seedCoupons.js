const seedCoupons = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Coupon.deleteMany({});

        const coupons = [
            {
                code: 'WELCOME10',
                description: 'Flat 10% off for new users',
                discountType: 'PERCENTAGE',
                value: 10,
                expiryDate: new Date('2025-12-31'),
                minOrderAmount: 0
            },
            {
                code: 'SAVE20',
                description: 'Flat $20 off on orders above $100',
                discountType: 'FLAT',
                value: 20,
                expiryDate: new Date('2025-12-31'),
                minOrderAmount: 100
            },
            {
                code: 'ECO50',
                description: '50% off for Eco-Warriors (Max $50)',
                discountType: 'PERCENTAGE',
                value: 50,
                maxDiscountAmount: 50,
                expiryDate: new Date('2025-12-31'),
                minOrderAmount: 50
            }
        ];

        await Coupon.insertMany(coupons);
        console.log('Coupons seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding coupons:', error);
        process.exit(1);
    }
};

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Coupon = require('./src/models/Coupon');

dotenv.config();
seedCoupons();
