
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

// Import project controller functions
const {
    createProject,
    getProjects,
    updateProject,
    deleteProject
} = require('../controllers/projectController');

// GET all projects (Public)
router.get('/', getProjects);

// POST create a project with image (Admin only)
router.post('/', protect, upload.single('image'), createProject);

// PUT update a project with optional new image (Admin only)
router.put('/:id', protect, upload.single('image'), updateProject);

// DELETE a project (Admin only)
router.delete('/:id', protect, deleteProject);

module.exports = router;
