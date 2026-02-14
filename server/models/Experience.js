const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
    company: {
        type: String,
        required: [true, 'Company name is required'],
        trim: true,
    },
    role: {
        type: String,
        required: [true, 'Role is required'],
        trim: true,
    },
    duration: {
        type: String,
        required: [true, 'Duration is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
    },
    logo: {
        type: String,
        default: '',
    },
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);
