const Order = require('../models/Order');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// @desc    Get Seller Analytics (Sales, Earnings, Top Products)
// @route   GET /api/analytics/seller
// @access  Private (Seller)
const getSellerAnalytics = async (req, res) => {
    try {
        const sellerId = req.user._id;

        // 1. Get all products by this seller
        const products = await Product.find({ sellerId }).select('_id title price');
        const productIds = products.map(p => p._id);

        if (productIds.length === 0) {
            return res.json({
                totalEarnings: 0,
                totalOrders: 0,
                productsSold: 0,
                recentOrders: [],
                salesData: { labels: [], datasets: [] }
            });
        }

        // 2. Aggregate Orders containing these products
        const orders = await Order.find({
            'items.productId': { $in: productIds }
        }).populate('userId', 'name email').sort({ createdAt: -1 });

        let totalEarnings = 0;
        let totalItemsSold = 0;
        const salesByDate = {};

        const relevantOrders = orders.map(order => {
            let orderEarnings = 0;
            const sellerItems = [];

            order.items.forEach(item => {
                if (productIds.some(id => id.equals(item.productId))) {
                    orderEarnings += item.price * item.quantity;
                    totalItemsSold += item.quantity;
                    sellerItems.push({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price
                    });
                }
            });

            totalEarnings += orderEarnings;

            const dateStr = order.createdAt.toISOString().split('T')[0];
            salesByDate[dateStr] = (salesByDate[dateStr] || 0) + orderEarnings;

            return {
                _id: order._id,
                customer: order.userId,
                items: sellerItems,
                earnings: orderEarnings,
                createdAt: order.createdAt,
                status: order.status
            };
        });

        // 3. Prepare Chart Data (Last 7 Days)
        const labels = [];
        const dataPoints = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            labels.push(new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' }));
            dataPoints.push(salesByDate[dateStr] || 0);
        }

        res.json({
            totalEarnings,
            totalOrders: relevantOrders.length,
            productsSold: totalItemsSold,
            recentOrders: relevantOrders.slice(0, 5),
            salesData: {
                labels,
                datasets: [
                    {
                        label: 'Sales ($)',
                        data: dataPoints,
                        backgroundColor: 'rgba(75, 192, 192, 0.6)',
                        borderColor: 'rgba(75, 192, 192, 1)',
                        borderWidth: 1,
                    },
                ],
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get Admin Analytics (Global Stats)
// @route   GET /api/analytics/admin
// @access  Private (Admin)
const getAdminAnalytics = async (req, res) => {
    try {
        // 1. Overview Counts
        const User = require('../models/User'); // Import here to avoid circular dep issues if any
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        // 2. Financials
        const allOrders = await Order.find({ paymentStatus: { $ne: 'Failed' } });
        const totalRevenue = allOrders.reduce((acc, order) => acc + order.totalAmount, 0);

        // 3. Sustainability Impact
        const RecycleRequest = require('../models/RecycleRequest');
        const recycledItems = await RecycleRequest.find({ status: 'Approved' });
        const totalWeightRecycled = recycledItems.reduce((acc, item) => acc + (item.weight || 0), 0);
        const totalEcoPointsAwarded = recycledItems.reduce((acc, item) => acc + (item.pointsAwarded || 0), 0);

        // 4. Recent Activity (Orders) - Global
        const recentOrders = await Order.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 })
            .limit(5);

        // 5. Sales Chart Data (Last 7 Days) - Global
        const salesByDate = {};
        allOrders.forEach(order => {
            const dateStr = order.createdAt.toISOString().split('T')[0];
            salesByDate[dateStr] = (salesByDate[dateStr] || 0) + order.totalAmount;
        });

        const labels = [];
        const dataPoints = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            labels.push(new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' }));
            dataPoints.push(salesByDate[dateStr] || 0);
        }

        res.json({
            stats: {
                totalUsers,
                totalProducts,
                totalOrders,
                totalRevenue,
                totalWeightRecycled,
                totalEcoPointsAwarded
            },
            recentOrders,
            salesData: {
                labels,
                datasets: [
                    {
                        label: 'Global Revenue ($)',
                        data: dataPoints,
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        borderColor: 'rgba(54, 162, 235, 1)',
                        borderWidth: 1,
                    },
                ],
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getSellerAnalytics,
    getAdminAnalytics
};
