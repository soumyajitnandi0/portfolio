const express = require('express');
const { getBlogs, getBlogBySlug, getBlog, createBlog, updateBlog, deleteBlog } = require('../controllers/blogController');
const { protect } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');

const router = express.Router();

router.route('/')
    .get(getBlogs)
    .post(protect, uploadImage.single('coverImage'), createBlog);

router.get('/slug/:slug', getBlogBySlug);

router.route('/:id')
    .get(getBlog)
    .put(protect, uploadImage.single('coverImage'), updateBlog)
    .delete(protect, deleteBlog);

module.exports = router;
