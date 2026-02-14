'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useParams } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { HiCalendar, HiTag, HiArrowLeft } from 'react-icons/hi';
import Link from 'next/link';

interface Blog {
    _id: string;
    title: string;
    slug: string;
    content: string;
    tags: string[];
    coverImage: string;
    createdAt: string;
}

export default function BlogPost() {
    const { slug } = useParams();
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;

        const fetchBlog = async () => {
            try {
                const res = await api.get(`/blogs/${slug}`);
                setBlog(res.data);
            } catch (error) {
                console.error('Failed to fetch blog', error);
            } finally {
                setLoading(false);
            }
        };
        fetchBlog();
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#b1c73a]"></div>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-[#dde1d1]">
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="mb-8">Blog post not found.</p>
                <Link href="/blog" className="px-6 py-2 bg-[#b1c73a] text-[#282c20] rounded-full font-bold">
                    Back to Blogs
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#dde1d1]/60 hover:text-[#b1c73a] mb-8 transition-colors">
                <HiArrowLeft /> Back to Blogs
            </Link>

            <article>
                {blog.coverImage && (
                    <div className="rounded-2xl overflow-hidden mb-8 aspect-video">
                        <img
                            src={`http://localhost:5000${blog.coverImage}`}
                            alt={blog.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <h1 className="text-3xl md:text-5xl font-bold text-[#dde1d1] mb-6 leading-tight">
                    {blog.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-[#dde1d1]/60 mb-12 pb-8 border-b border-[#dde1d1]/10">
                    <span className="flex items-center gap-2">
                        <HiCalendar className="text-[#b1c73a]" />
                        {new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                    <div className="flex gap-2">
                        {blog.tags.map((tag, i) => (
                            <span key={i} className="text-sm bg-[#b1c73a]/10 text-[#b1c73a] px-3 py-1 rounded-full flex items-center gap-1">
                                <HiTag size={12} /> {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="prose prose-invert prose-lg max-w-none prose-headings:text-[#dde1d1] prose-a:text-[#b1c73a] prose-strong:text-[#dde1d1] text-[#dde1d1]/80">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {blog.content}
                    </ReactMarkdown>
                </div>
            </article>
        </div>
    );
}
