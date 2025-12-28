const express = require('express');
const router = express.Router();
const { validateCoupon, createCoupon, getCoupons } = require('../controllers/couponController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/validate', protect, validateCoupon);
router.post('/', protect, authorize('ADMIN'), createCoupon);
router.get('/', protect, getCoupons);

module.exports = router;
