const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');
const connectDB = require('./config/db');

const seedAdmin = async () => {
    try {
        await connectDB();

        const exists = await Admin.findOne({ email: 'admin@portfolio.com' });
        if (exists) {
            console.log('Admin already exists');
            process.exit(0);
        }

        await Admin.create({
            name: 'Admin',
            email: 'admin@portfolio.com',
            password: 'admin123456',
            role: 'superadmin',
        });

        console.log('Admin seeded successfully');
        console.log('Email: admin@portfolio.com');
        console.log('Password: admin123456');
        process.exit(0);
    } catch (error) {
        console.error('Seed failed:', error.message);
        process.exit(1);
    }
};

seedAdmin();
