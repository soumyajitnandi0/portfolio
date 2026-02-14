'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiCalendar, HiTag } from 'react-icons/hi';

interface Blog {
    _id: string;
    title: string;
    slug: string;
    content: string; // We'll just show specific or length
    tags: string[];
    coverImage: string;
    createdAt: string;
}

export default function BlogPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await api.get('/blogs');
                setBlogs(res.data.blogs);
            } catch (error) {
                console.error('Failed to fetch blogs', error);
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-[#dde1d1] mb-4">
                    My <span className="text-[#b1c73a]">Blog</span>
                </h1>
                <p className="text-[#dde1d1]/60 max-w-2xl mx-auto">
                    Thoughts, tutorials, and insights on web development and technology.
                </p>
            </motion.div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#b1c73a]"></div>
                </div>
            ) : blogs.length === 0 ? (
                <div className="text-center py-12 text-[#dde1d1]/40">
                    No blog posts found. Check back later!
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-[#dde1d1]/5 border border-[#dde1d1]/10 rounded-xl overflow-hidden hover:border-[#b1c73a]/50 transition-all group"
                        >
                            <Link href={`/blog/${blog.slug}`}>
                                <div className="aspect-video bg-[#282c20] relative overflow-hidden">
                                    {blog.coverImage ? (
                                        <img
                                            src={`http://localhost:5000${blog.coverImage}`}
                                            alt={blog.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-[#b1c73a]/10 text-[#b1c73a]">
                                            <span className="text-4xl font-bold opacity-20">Blog</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-4 text-xs text-[#dde1d1]/60 mb-3">
                                        <span className="flex items-center gap-1">
                                            <HiCalendar />
                                            {new Date(blog.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <h2 className="text-xl font-bold text-[#dde1d1] mb-3 group-hover:text-[#b1c73a] transition-colors line-clamp-2">
                                        {blog.title}
                                    </h2>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {blog.tags.slice(0, 3).map((tag, i) => (
                                            <span key={i} className="text-xs bg-[#b1c73a]/10 text-[#b1c73a] px-2 py-1 rounded-full flex items-center gap-1">
                                                <HiTag size={10} /> {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
