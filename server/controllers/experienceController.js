const Experience = require('../models/Experience');

const getExperiences = async (req, res) => {
    try {
        const experiences = await Experience.find().sort({ createdAt: -1 });
        res.json(experiences);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getExperience = async (req, res) => {
    try {
        const exp = await Experience.findById(req.params.id);
        if (!exp) return res.status(404).json({ message: 'Experience not found' });
        res.json(exp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createExperience = async (req, res) => {
    try {
        const data = { ...req.body };
        if (req.file) data.logo = `/uploads/images/${req.file.filename}`;
        const exp = await Experience.create(data);
        res.status(201).json(exp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateExperience = async (req, res) => {
    try {
        const data = { ...req.body };
        if (req.file) data.logo = `/uploads/images/${req.file.filename}`;
        const exp = await Experience.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
        if (!exp) return res.status(404).json({ message: 'Experience not found' });
        res.json(exp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteExperience = async (req, res) => {
    try {
        const exp = await Experience.findByIdAndDelete(req.params.id);
        if (!exp) return res.status(404).json({ message: 'Experience not found' });
        res.json({ message: 'Experience deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getExperiences, getExperience, createExperience, updateExperience, deleteExperience };
