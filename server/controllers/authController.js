const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// @desc    Register admin (first-time only)
// @route   POST /api/auth/register
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if admin already exists
        const exists = await Admin.countDocuments();
        if (exists > 0) {
            // Allow registration only if authenticated admin is superadmin
            // For first admin, allow without auth
            const token = req.headers.authorization?.split(' ')[1];
            if (token) {
                try {
                    const decoded = jwt.verify(token, process.env.JWT_SECRET);
                    const admin = await Admin.findById(decoded.id);
                    if (!admin || admin.role !== 'superadmin') {
                        return res.status(403).json({ message: 'Only superadmin can create new admins' });
                    }
                } catch {
                    return res.status(403).json({ message: 'Registration is closed' });
                }
            } else {
                return res.status(403).json({ message: 'Registration is closed. Admin already exists.' });
            }
        }

        const admin = await Admin.create({
            name,
            email,
            password,
            role: (await Admin.countDocuments()) === 0 ? 'superadmin' : 'admin',
        });

        res.status(201).json({
            _id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
            token: generateToken(admin._id),
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(500).json({ message: error.message });
    }
};

// @desc    Login admin
// @route   POST /api/auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        const admin = await Admin.findOne({ email }).select('+password');
        if (!admin) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await admin.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json({
            _id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
            token: generateToken(admin._id),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get current admin profile
// @route   GET /api/auth/me
const getMe = async (req, res) => {
    res.json(req.admin);
};

module.exports = { register, login, getMe };
