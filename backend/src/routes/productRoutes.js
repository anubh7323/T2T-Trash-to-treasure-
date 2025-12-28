const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct, updateProduct } = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, authorize('SELLER', 'ADMIN'), createProduct);
router.put('/:id', protect, authorize('SELLER', 'ADMIN'), updateProduct);

module.exports = router;
