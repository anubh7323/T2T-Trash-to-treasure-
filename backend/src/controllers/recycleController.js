const RecycleRequest = require('../models/RecycleRequest');
const User = require('../models/User');

// @desc    Submit a recycling request
// @route   POST /api/recycle
// @access  Private (Customer)
const submitRecycleRequest = async (req, res) => {
    try {
        const { itemName, description, category, weight, images } = req.body;

        const request = await RecycleRequest.create({
            userId: req.user._id,
            itemName,
            description,
            category,
            weight,
            images
        });

        // Add to user history
        req.user.recyclingHistory.push(request._id);
        await req.user.save();

        res.status(201).json(request);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my recycling requests
// @route   GET /api/recycle/my
// @access  Private
const getMyRecycleRequests = async (req, res) => {
    try {
        const requests = await RecycleRequest.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all recycling requests (Admin)
// @route   GET /api/recycle
// @access  Private (Admin)
const getAllRecycleRequests = async (req, res) => {
    try {
        const requests = await RecycleRequest.find({}).populate('userId', 'name email');
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update request status (Approve/Reject)
// @route   PUT /api/recycle/:id/status
// @access  Private (Admin)
const updateRecycleStatus = async (req, res) => {
    try {
        const { status, points, notes } = req.body;
        const request = await RecycleRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({ message: 'Request not found' });
        }

        request.status = status;
        request.adminNotes = notes || request.adminNotes;

        if (status === 'Approved') {
            const pointsToAward = points || (request.weight * 10); // Default: 10 points per kg

            // Only award points if not already awarded
            if (request.pointsAwarded === 0) {
                request.pointsAwarded = pointsToAward;

                // Update User Wallet
                const user = await User.findById(request.userId);
                user.ecoPoints += pointsToAward;
                await user.save();
            }
        }

        await request.save();
        res.json(request);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    submitRecycleRequest,
    getMyRecycleRequests,
    getAllRecycleRequests,
    updateRecycleStatus
};
