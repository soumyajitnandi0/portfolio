const Blog = require('../models/Blog');

const getBlogs = async (req, res) => {
    try {
        const { tag, page = 1, limit = 6 } = req.query;
        const query = tag ? { tags: { $in: [tag] } } : {};

        const total = await Blog.countDocuments(query);
        const blogs = await Blog.find(query)
            .sort({ createdAt: -1 })
            .skip((parseInt(page) - 1) * parseInt(limit))
            .limit(parseInt(limit));

        res.json({
            blogs,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit)),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBlogBySlug = async (req, res) => {
    try {
        const blog = await Blog.findOne({ slug: req.params.slug });
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createBlog = async (req, res) => {
    try {
        const data = { ...req.body };
        if (req.file) data.coverImage = `/uploads/images/${req.file.filename}`;
        if (typeof data.tags === 'string') {
            data.tags = data.tags.split(',').map(t => t.trim());
        }
        const blog = await Blog.create(data);
        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBlog = async (req, res) => {
    try {
        const data = { ...req.body };
        if (req.file) data.coverImage = `/uploads/images/${req.file.filename}`;
        if (typeof data.tags === 'string') {
            data.tags = data.tags.split(',').map(t => t.trim());
        }

        // Handle slug update if title changes
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });

        Object.assign(blog, data);
        await blog.save();
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        res.json({ message: 'Blog deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getBlogs, getBlogBySlug, getBlog, createBlog, updateBlog, deleteBlog };
