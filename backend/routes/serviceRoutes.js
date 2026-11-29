const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
    createService,
    getServices,
    updateService,
    deleteService
} = require('../controllers/serviceController');

// PUBLIC: Get all services
router.get('/', getServices);

// ADMIN ONLY: Create service
router.post('/', protect, createService);

// ADMIN ONLY: Update service
router.put('/:id', protect, updateService);

// ADMIN ONLY: Delete service
router.delete('/:id', protect, deleteService);

module.exports = router;