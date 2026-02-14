'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import Modal from '@/components/admin/Modal';
import { useForm } from 'react-hook-form';
import { HiPlus } from 'react-icons/hi';

interface Blog {
    _id: string;
    title: string;
    slug: string;
    content: string;
    tags: string[];
    coverImage: string;
    createdAt: string;
}

export default function AdminBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBlog, setEditingBlog] = useState<Blog | null>(null);

    const { register, handleSubmit, reset, setValue } = useForm();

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

    useEffect(() => {
        fetchBlogs();
    }, []);

    const openModal = (blog?: Blog) => {
        if (blog) {
            setEditingBlog(blog);
            setValue('title', blog.title);
            setValue('content', blog.content);
            setValue('tags', blog.tags.join(', '));
        } else {
            setEditingBlog(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingBlog(null);
        reset();
    };

    const onSubmit = async (data: any) => {
        try {
            const formData = new FormData();
            formData.append('title', data.title);
            formData.append('content', data.content);
            formData.append('tags', data.tags);

            if (data.coverImage && data.coverImage[0]) {
                formData.append('coverImage', data.coverImage[0]);
            }

            if (editingBlog) {
                await api.put(`/blogs/${editingBlog._id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                await api.post('/blogs', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }
            fetchBlogs();
            closeModal();
        } catch (error) {
            console.error('Failed to save blog', error);
        }
    };

    const handleDelete = async (blog: Blog) => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            try {
                await api.delete(`/blogs/${blog._id}`);
                fetchBlogs();
            } catch (error) {
                console.error('Failed to delete blog', error);
            }
        }
    };

    const columns = [
        { header: 'Title', accessor: 'title' as keyof Blog },
        {
            header: 'Tags',
            accessor: (item: Blog) => (
                <div className="flex flex-wrap gap-1">
                    {item.tags.map((t, i) => (
                        <span key={i} className="text-xs bg-[#b1c73a]/10 text-[#b1c73a] px-1 rounded">{t}</span>
                    ))}
                </div>
            )
        },
        {
            header: 'Date',
            accessor: (item: Blog) => (
                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            )
        },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-[#dde1d1]">Blogs</h1>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-[#b1c73a] text-[#282c20] font-bold rounded hover:bg-[#9aa835] transition-colors"
                >
                    <HiPlus /> Write Blog
                </button>
            </div>

            {loading ? (
                <div className="text-[#dde1d1]">Loading...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={blogs}
                    onEdit={openModal}
                    onDelete={handleDelete}
                />
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingBlog ? 'Edit Blog' : 'Write New Blog'}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Title</label>
                        <input
                            {...register('title', { required: true })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Tags (comma separated)</label>
                        <input
                            {...register('tags')}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                            placeholder="Next.js, React, Web Development"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Cover Image</label>
                        <input
                            type="file"
                            {...register('coverImage')}
                            className="w-full text-[#dde1d1]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Content (Markdown supported)</label>
                        <textarea
                            {...register('content', { required: true })}
                            rows={12}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a] font-mono text-sm"
                            placeholder="# Hello World"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#b1c73a] text-[#282c20] font-bold py-3 rounded hover:bg-[#9aa835] transition-colors mt-4"
                    >
                        {editingBlog ? 'Update Blog' : 'Publish Blog'}
                    </button>
                </form>
            </Modal>
        </div>
    );
}
