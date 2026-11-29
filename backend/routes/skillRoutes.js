
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
    createSkill,
    getSkills,
    updateSkill,
    deleteSkill
} = require('../controllers/skillController');

// PUBLIC: Get all skills
router.get('/', getSkills);

// ADMIN ONLY: Create skill
router.post('/', protect, createSkill);

// ADMIN ONLY: Update skill
router.put('/:id', protect, updateSkill);

// ADMIN ONLY: Delete skill
router.delete('/:id', protect, deleteSkill);

module.exports = router;
