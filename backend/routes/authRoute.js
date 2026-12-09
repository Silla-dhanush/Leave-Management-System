const express = require('express')
const router = express.Router()

const {register, login} = require('../controllers/authControllers')
const {validateUser, protect} = require('../middleware/authMiddleware')

router.post('/register', validateUser, register)
router.post('/login', login)
router.post('/apply', protect)

module.exports = router