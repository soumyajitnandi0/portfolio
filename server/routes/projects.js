const express = require('express');
const { getProjects, getProject, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { protect } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');

const router = express.Router();

router.route('/')
    .get(getProjects)
    .post(protect, uploadImage.single('image'), createProject);

router.route('/:id')
    .get(getProject)
    .put(protect, uploadImage.single('image'), updateProject)
    .delete(protect, deleteProject);

module.exports = router;
