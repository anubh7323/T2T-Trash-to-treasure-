const Coupon = require('../models/Coupon');

// @desc    Validate a coupon code
// @route   POST /api/coupons/validate
// @access  Private
const validateCoupon = async (req, res) => {
    try {
        const { code, cartTotal } = req.body;

        const coupon = await Coupon.findOne({ code, isActive: true });

        if (!coupon) {
            return res.status(404).json({ message: 'Invalid coupon code' });
        }

        // Check if expired
        if (new Date() > new Date(coupon.expiryDate)) {
            return res.status(400).json({ message: 'Coupon has expired' });
        }

        // Check min order amount
        if (cartTotal < coupon.minOrderAmount) {
            return res.status(400).json({ message: `Minimum order amount of $${coupon.minOrderAmount} required` });
        }

        // Check usage limit
        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            return res.status(400).json({ message: 'Coupon usage limit reached' });
        }

        // Calculate discount
        let discount = 0;
        if (coupon.discountType === 'FLAT') {
            discount = coupon.value;
        } else if (coupon.discountType === 'PERCENTAGE') {
            discount = (cartTotal * coupon.value) / 100;
            if (coupon.maxDiscountAmount) {
                discount = Math.min(discount, coupon.maxDiscountAmount);
            }
        }

        res.json({
            success: true,
            code: coupon.code,
            discountType: coupon.discountType,
            discountAmount: discount,
            message: 'Coupon applied successfully!'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new coupon (Admin)
// @route   POST /api/coupons
// @access  Private (Admin)
const createCoupon = async (req, res) => {
    try {
        const { code, discountType, value, expiryDate, minOrderAmount } = req.body;

        const coupon = await Coupon.create({
            code,
            discountType,
            value,
            expiryDate,
            minOrderAmount
        });

        res.status(201).json(coupon);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all coupons (Admin/Public)
// @route   GET /api/coupons
// @access  Private
const getCoupons = async (req, res) => {
    try {
        // Only return active coupons that haven't expired
        const coupons = await Coupon.find({
            isActive: true,
            expiryDate: { $gt: new Date() }
        }).select('-usedCount -usageLimit'); // Hide internal stats

        res.json(coupons);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    validateCoupon,
    createCoupon,
    getCoupons
};
