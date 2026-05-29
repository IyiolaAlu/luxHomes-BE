const express = require('express')
const { signUp, login, getMe } = require('../controller/userController')
const { requireAuth } = require('../middleware/validation')
const router = express.Router()

router.post('/signup', signUp)
router.post('/login', login)
router.get('/me', requireAuth, getMe)

module.exports = router