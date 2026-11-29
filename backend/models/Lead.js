
const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    phone: {
        type: String,
        default: ''
    },

    company: {
        type: String,
        default: ''
    },

    service: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ['New', 'Contacted', 'Negotiating', 'Won', 'Lost'],
        default: 'New'
    },

    followUpDate: {
        type: Date,
        default: null
    },

    notes: {
        type: String,
        default: ''
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Lead', leadSchema);
