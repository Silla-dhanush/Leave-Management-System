
const express = require('express');
const router = express.Router();

const {
    applyLeave,
    getMyLeaves,
    getLeaveById,
    cancelLeave
} = require('../controllers/leaveControllers');

const { protect } = require('../middleware/authMiddleware');

// Apply for leave
router.post('/', protect, applyLeave);

// Get employee leaves
router.get('/my-leaves', protect, getMyLeaves);

// Get single leave
router.get('/:id', protect, getLeaveById);

// Cancel leave
router.patch('/:id/cancel', protect, cancelLeave);

module.exports = router;
