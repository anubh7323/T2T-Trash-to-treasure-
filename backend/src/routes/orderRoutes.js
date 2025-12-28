const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.get('/', protect, authorize('ADMIN'), getOrders);
router.put('/:id/status', protect, authorize('ADMIN'), updateOrderStatus);

module.exports = router;
