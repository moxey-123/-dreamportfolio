
const Lead = require('../models/Lead');

// @desc    Create a new lead
// @route   POST /api/leads
const createLead = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            company,
            service,
            followUpDate,
            notes
        } = req.body;

        if (!name || !email || !service) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and service are required'
            });
        }

        const lead = await Lead.create({
            name,
            email,
            phone,
            company,
            service,
            followUpDate: followUpDate || null,
            notes
        });

        res.status(201).json({
            success: true,
            message: 'Lead created successfully',
            lead
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all leads
// @route   GET /api/leads
const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: leads.length,
            leads
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get one lead
// @route   GET /api/leads/:id
const getLeadById = async (req, res) => {
    try {
        const lead = await Lead.findById(req.params.id);

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: 'Lead not found'
            });
        }

        res.status(200).json({
            success: true,
            lead
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update a lead
// @route   PUT /api/leads/:id
const updateLead = async (req, res) => {
    try {
        const allowedFields = [
            'name',
            'email',
            'phone',
            'company',
            'service',
            'status',
            'followUpDate',
            'notes'
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const lead = await Lead.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: 'Lead not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lead updated successfully',
            lead
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a lead
// @route   DELETE /api/leads/:id
const deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findByIdAndDelete(req.params.id);

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: 'Lead not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lead deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createLead,
    getLeads,
    getLeadById,
    updateLead,
    deleteLead
};
