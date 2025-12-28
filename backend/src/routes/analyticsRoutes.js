const express = require('express');
const router = express.Router();
const { getSellerAnalytics, getAdminAnalytics } = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/seller', protect, authorize('SELLER'), getSellerAnalytics);
router.get('/admin', protect, authorize('ADMIN'), getAdminAnalytics);

module.exports = router;
