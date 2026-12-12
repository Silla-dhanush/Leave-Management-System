const express = require('express')
const router = express.Router()

const {register, login} = require('../controllers/authControllers')
const {validateUser, protect} = require('../middleware/authMiddleware')
const updateLeaveStatus = require('../controllers/managerController')

router.post('/register', validateUser, register)
router.post('/login', login)
router.get('/apply', protect,(req, res)=>{res.send('Welcome to dashboard')})
router.patch('/:id/status', authMiddleware, managerMiddleware, updateLeaveStatus);

module.exports = router