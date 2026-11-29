const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// Import contact controller functions
const {
    createContact,
    getContacts,
    updateContact,
    deleteContact
} = require('../controllers/contactController');
// CREATE a contact message (Public)
router.post('/', createContact);

// READ all contact messages (Admin only)
router.get('/', protect, getContacts);

// UPDATE contact message status (Admin only)
router.put('/:id', protect, updateContact);

// DELETE a contact message (Admin only)
router.delete('/:id', protect, deleteContact);
// DELETE a contact message

module.exports = router;