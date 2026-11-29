
// Import required packages
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/db');
// Import project routes
const projectRoutes = require('./routes/projectRoutes');
const contactRoutes = require('./routes/contactRoutes');
const authRoutes = require('./routes/authRoutes');
// Import admin routes
const adminRoutes = require('./routes/adminRoutes');
const skillRoutes = require('./routes/skillRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const leadRoutes = require('./routes/leadRoutes');

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/contacts', contactRoutes);
// Project API routes
app.use('/api/projects', projectRoutes);
// Authentication API routes
app.use('/api/auth', authRoutes);
// Admin API routes
app.use('/api/admin', adminRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/leads', leadRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Test route
app.get('/', (req, res) => {
    res.send('Dream Portfolio API is running successfully!');
});

// Start server and connect to MongoDB
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();
