const express = require('express');
const router = express.Router();
const { verifyToken, getRateLimits, getDemoUser } = require('../controllers/authController');

router.post('/verify-token', verifyToken);
router.get('/rate-limits', getRateLimits);
router.get('/demo-user', getDemoUser);

module.exports = router;
