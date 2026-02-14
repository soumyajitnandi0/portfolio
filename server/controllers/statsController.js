const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Blog = require('../models/Blog');
const Contact = require('../models/Contact');

const getStats = async (req, res) => {
    try {
        const [projects, skills, blogs, messages] = await Promise.all([
            Project.countDocuments(),
            Skill.countDocuments(),
            Blog.countDocuments(),
            Contact.countDocuments({ isRead: false }) // Count unread messages
        ]);

        res.json({
            projects,
            skills,
            blogs,
            messages
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getStats };
