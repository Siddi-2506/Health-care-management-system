const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

// @route   POST api/v1/auth/google
// @desc    Authenticate user using Google OAuth
// @access  Public
router.post('/google', authController.googleAuth);

// @route   POST api/v1/auth/otp/send
// @desc    Send OTP to user's phone
// @access  Public
router.post('/otp/send', authController.sendOtp);

// @route   POST api/v1/auth/otp/verify
// @desc    Verify OTP and log in user
// @access  Public
router.post('/otp/verify', authController.verifyOtp);

module.exports = router;