const express = require('express');
const router = express.Router();

// Import authentication middleware
const { protect } = require('../middleware/authMiddleware');

// Protected admin dashboard route
router.get('/dashboard', protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the Admin Dashboard!',
        adminId: req.adminId
    });
});

module.exports = router;