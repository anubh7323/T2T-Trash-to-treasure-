const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({ status: 'Active' });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('sellerId', 'name email');
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Seller/Admin
const createProduct = async (req, res) => {
    const { title, description, category, condition, price, quantity, images } = req.body;

    try {
        const product = new Product({
            title,
            description,
            category,
            condition,
            price,
            quantity,
            images,
            sellerId: req.user._id,
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Seller/Admin
const updateProduct = async (req, res) => {
    const { title, description, category, condition, price, quantity, images, status } = req.body;

    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            // Check ownership or admin
            if (product.sellerId.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
                return res.status(403).json({ message: 'Not authorized to update this product' });
            }

            product.title = title || product.title;
            product.description = description || product.description;
            product.category = category || product.category;
            product.condition = condition || product.condition;
            product.price = price || product.price;
            product.quantity = quantity || product.quantity;
            product.images = images || product.images;
            product.status = status || product.status;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct };
