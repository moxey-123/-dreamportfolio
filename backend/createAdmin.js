
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');

const createAdmin = async () => {
    try {
        // Check required environment variables
        const mongoURI = process.env.MONGO_URI;
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!mongoURI || !adminEmail || !adminPassword) {
            throw new Error(
                'Missing MONGO_URI, ADMIN_EMAIL, or ADMIN_PASSWORD in environment variables'
            );
        }

        // Connect to MongoDB
        await mongoose.connect(mongoURI);

        console.log('MongoDB connected successfully');

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({
            email: adminEmail
        });

        if (existingAdmin) {
            console.log('Admin already exists');
            return;
        }

        // Hash admin password
        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        // Create admin account
        await Admin.create({
            name: 'Portfolio Admin',
            email: adminEmail,
            password: hashedPassword
        });

        console.log('Admin created successfully');

    } catch (error) {
        console.error('Admin creation failed:', error.message);
        process.exitCode = 1;

    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log('MongoDB disconnected');
        }
    }
};

createAdmin();
