
const Project = require('../models/Project');
const cloudinary = require('../config/cloudinary');
const uploadToCloudinary = require('../config/uploadToCloudinary');

// CREATE a new project
const createProject = async (req, res) => {
    let uploadedImagePublicId = null;

    try {
        const projectData = { ...req.body };

        // Upload image to Cloudinary
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            uploadedImagePublicId = result.public_id;
            projectData.image = result.secure_url;
            projectData.imagePublicId = result.public_id;
        }

        const project = await Project.create(projectData);

        res.status(201).json({
            success: true,
            message: 'Project created successfully',
            project
        });

    } catch (error) {
        // Remove uploaded image if database creation fails
        if (uploadedImagePublicId) {
            await cloudinary.uploader.destroy(uploadedImagePublicId)
                .catch(() => {});
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// READ all projects
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE an existing project
const updateProject = async (req, res) => {
    let uploadedImagePublicId = null;

    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        // Save the old image ID before replacing it
        const oldImagePublicId = project.imagePublicId;

        const updateData = { ...req.body };

        // Upload replacement image if provided
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            uploadedImagePublicId = result.public_id;

            updateData.image = result.secure_url;
            updateData.imagePublicId = result.public_id;
        }

        Object.assign(project, updateData);

        // Save changes to MongoDB first
        await project.save();

        // Delete old image only after successful database update
        let imageCleanupWarning = false;

        if (
            uploadedImagePublicId &&
            oldImagePublicId &&
            oldImagePublicId !== uploadedImagePublicId
        ) {
            try {
                await cloudinary.uploader.destroy(oldImagePublicId);
            } catch (cleanupError) {
                imageCleanupWarning = true;
            }
        }

        res.status(200).json({
            success: true,
            message: 'Project updated successfully',
            imageCleanupWarning,
            project
        });

    } catch (error) {
        // Remove new image if database update fails
        if (uploadedImagePublicId) {
            await cloudinary.uploader.destroy(uploadedImagePublicId)
                .catch(() => {});
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE an existing project
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        const imagePublicId = project.imagePublicId;

        // Delete project from MongoDB first
        await project.deleteOne();

        // Then remove its image from Cloudinary
        let imageCleanupWarning = false;

        if (imagePublicId) {
            try {
                await cloudinary.uploader.destroy(imagePublicId);
            } catch (cleanupError) {
                imageCleanupWarning = true;
            }
        }

        res.status(200).json({
            success: true,
            message: 'Project deleted successfully',
            imageCleanupWarning
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Export controller functions
module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};
