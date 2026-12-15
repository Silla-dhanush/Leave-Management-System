
const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authControllers');

const { validateUser, protect } = require('../middleware/authMiddleware');

const managerMiddleware = require('../middleware/managerMiddleware');

const {
    updateLeaveStatus,
    getPendingLeaves
} = require('../controllers/managerController');

router.get('/pending-leaves', protect, managerMiddleware, getPendingLeaves);

router.post('/register', validateUser, register);

router.post('/login', login);

router.get('/apply', protect, (req, res) => {
    res.send('Welcome to dashboard');
});

router.patch(
    '/:id/status',
    protect,
    managerMiddleware,
    updateLeaveStatus
);

module.exports = router;
