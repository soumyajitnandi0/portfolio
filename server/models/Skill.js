const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Skill name is required'],
        trim: true,
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true,
    },
    level: {
        type: Number,
        required: [true, 'Level is required'],
        min: 0,
        max: 100,
    },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
