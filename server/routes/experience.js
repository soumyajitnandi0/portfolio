const express = require('express');
const { getExperiences, getExperience, createExperience, updateExperience, deleteExperience } = require('../controllers/experienceController');
const { protect } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');

const router = express.Router();

router.route('/')
    .get(getExperiences)
    .post(protect, uploadImage.single('logo'), createExperience);

router.route('/:id')
    .get(getExperience)
    .put(protect, uploadImage.single('logo'), updateExperience)
    .delete(protect, deleteExperience);

module.exports = router;
