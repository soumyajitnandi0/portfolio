'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import Modal from '@/components/admin/Modal';
import { useForm } from 'react-hook-form';
import { HiPlus } from 'react-icons/hi';

interface Project {
    _id: string;
    title: string;
    description: string;
    techStack: string[];
    image: string;
    githubLink: string;
    liveLink: string;
    featured: boolean;
}

export default function AdminProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const { register, handleSubmit, reset, setValue } = useForm();

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects?limit=100');
            setProjects(res.data.projects);
        } catch (error) {
            console.error('Failed to fetch projects', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const openModal = (project?: Project) => {
        if (project) {
            setEditingProject(project);
            setValue('title', project.title);
            setValue('description', project.description);
            setValue('techStack', project.techStack.join(', '));
            setValue('githubLink', project.githubLink);
            setValue('liveLink', project.liveLink);
            setValue('featured', project.featured);
        } else {
            setEditingProject(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingProject(null);
        reset();
    };

    const onSubmit = async (data: any) => {
        try {
            const formData = new FormData();
            formData.append('title', data.title);
            formData.append('description', data.description);
            formData.append('techStack', data.techStack);
            formData.append('githubLink', data.githubLink);
            formData.append('liveLink', data.liveLink);
            formData.append('featured', data.featured);

            if (data.image && data.image[0]) {
                formData.append('image', data.image[0]);
            }

            if (editingProject) {
                await api.put(`/projects/${editingProject._id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                await api.post('/projects', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }

            fetchProjects();
            closeModal();
        } catch (error) {
            console.error('Failed to save project', error);
        }
    };

    const handleDelete = async (project: Project) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await api.delete(`/projects/${project._id}`);
                fetchProjects();
            } catch (error) {
                console.error('Failed to delete project', error);
            }
        }
    };

    const columns = [
        { header: 'Title', accessor: 'title' as keyof Project },
        {
            header: 'Tech Stack',
            accessor: (item: Project) => (
                <div className="flex flex-wrap gap-1">
                    {item.techStack.map((t, i) => (
                        <span key={i} className="text-xs bg-[#b1c73a]/10 text-[#b1c73a] px-1 rounded">{t}</span>
                    ))}
                </div>
            )
        },
        {
            header: 'Featured',
            accessor: (item: Project) => (
                <span className={item.featured ? 'text-[#b1c73a]' : 'text-[#dde1d1]/50'}>
                    {item.featured ? 'Yes' : 'No'}
                </span>
            )
        },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-[#dde1d1]">Projects</h1>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-[#b1c73a] text-[#282c20] font-bold rounded hover:bg-[#9aa835] transition-colors"
                >
                    <HiPlus /> Add Project
                </button>
            </div>

            {loading ? (
                <div className="text-[#dde1d1]">Loading...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={projects}
                    onEdit={openModal}
                    onDelete={handleDelete}
                />
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingProject ? 'Edit Project' : 'Add New Project'}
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
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Description</label>
                        <textarea
                            {...register('description', { required: true })}
                            rows={4}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Tech Stack (comma separated)</label>
                        <input
                            {...register('techStack')}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                            placeholder="React, Node.js, MongoDB"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[#dde1d1]/80 text-sm mb-1">GitHub Link</label>
                            <input
                                {...register('githubLink')}
                                className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                            />
                        </div>
                        <div>
                            <label className="block text-[#dde1d1]/80 text-sm mb-1">Live Demo Link</label>
                            <input
                                {...register('liveLink')}
                                className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Project Image</label>
                        <input
                            type="file"
                            {...register('image')}
                            className="w-full text-[#dde1d1]"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            {...register('featured')}
                            id="featured"
                            className="w-4 h-4 accent-[#b1c73a]"
                        />
                        <label htmlFor="featured" className="text-[#dde1d1]/80 text-sm">Mark as Featured</label>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#b1c73a] text-[#282c20] font-bold py-3 rounded hover:bg-[#9aa835] transition-colors mt-4"
                    >
                        {editingProject ? 'Update Project' : 'Create Project'}
                    </button>
                </form>
            </Modal>
        </div>
    );
}
