
const express = require('express');
const router = express.Router();

const {
    createLead,
    getLeads,
    getLeadById,
    updateLead,
    deleteLead
} = require('../controllers/leadController');

const { protect } = require('../middleware/authMiddleware');

// All CRM routes are protected
router.use(protect);

// Create a lead
router.post('/', createLead);

// Get all leads
router.get('/', getLeads);

// Get one lead
router.get('/:id', getLeadById);

// Update a lead
router.put('/:id', updateLead);

// Delete a lead
router.delete('/:id', deleteLead);

module.exports = router;
