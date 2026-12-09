const express = require('express')

const router = express.Router()

const { protect } = require('../middleware/authMiddleware')

router.get('/dashboard', protect, (req, res) => {
    return res.status(200).json({
        message: "welcome to the dahboard",
        user: req.user
    })
})

module.exports = router