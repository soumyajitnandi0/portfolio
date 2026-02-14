const Resume = require('../models/Resume');

const getResume = async (req, res) => {
    try {
        const resume = await Resume.findOne().sort({ createdAt: -1 });
        if (!resume) return res.status(404).json({ message: 'No resume uploaded' });
        res.json(resume);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'File is required' });
        }

        const fileUrl = `/uploads/resumes/${req.file.filename}`;

        // Remove old resume entries
        await Resume.deleteMany({});

        const resume = await Resume.create({ fileUrl });
        res.status(201).json(resume);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getResume, uploadResume };
