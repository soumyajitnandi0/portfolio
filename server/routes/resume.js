const express = require('express');
const { getResume, uploadResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const { uploadResume: uploadResumeMiddleware } = require('../middleware/upload');

const router = express.Router();

router.route('/')
    .get(getResume)
    .post(protect, uploadResumeMiddleware.single('resume'), uploadResume);

module.exports = router;
