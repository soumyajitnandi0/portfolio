const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    fileUrl: {
        type: String,
        required: [true, 'File URL is required'],
    },
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
