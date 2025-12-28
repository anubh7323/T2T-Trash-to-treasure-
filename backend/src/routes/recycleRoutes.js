const express = require('express');
const router = express.Router();
const {
    submitRecycleRequest,
    getMyRecycleRequests,
    getAllRecycleRequests,
    updateRecycleStatus
} = require('../controllers/recycleController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, submitRecycleRequest);
router.get('/my', protect, getMyRecycleRequests);
router.get('/', protect, authorize('ADMIN'), getAllRecycleRequests);
router.put('/:id/status', protect, authorize('ADMIN'), updateRecycleStatus);

module.exports = router;
