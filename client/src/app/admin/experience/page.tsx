'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import Modal from '@/components/admin/Modal';
import { useForm } from 'react-hook-form';
import { HiPlus } from 'react-icons/hi';

interface Experience {
    _id: string;
    company: string;
    role: string;
    duration: string;
    description: string;
    logo: string;
}

export default function AdminExperience() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExperience, setEditingExperience] = useState<Experience | null>(null);

    const { register, handleSubmit, reset, setValue } = useForm();

    const fetchExperiences = async () => {
        try {
            const res = await api.get('/experience');
            setExperiences(res.data);
        } catch (error) {
            console.error('Failed to fetch experiences', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExperiences();
    }, []);

    const openModal = (exp?: Experience) => {
        if (exp) {
            setEditingExperience(exp);
            setValue('company', exp.company);
            setValue('role', exp.role);
            setValue('duration', exp.duration);
            setValue('description', exp.description);
        } else {
            setEditingExperience(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingExperience(null);
        reset();
    };

    const onSubmit = async (data: any) => {
        try {
            const formData = new FormData();
            formData.append('company', data.company);
            formData.append('role', data.role);
            formData.append('duration', data.duration);
            formData.append('description', data.description);

            if (data.logo && data.logo[0]) {
                formData.append('logo', data.logo[0]);
            }

            if (editingExperience) {
                await api.put(`/experience/${editingExperience._id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                await api.post('/experience', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }
            fetchExperiences();
            closeModal();
        } catch (error) {
            console.error('Failed to save experience', error);
        }
    };

    const handleDelete = async (exp: Experience) => {
        if (window.confirm('Are you sure you want to delete this experience?')) {
            try {
                await api.delete(`/experience/${exp._id}`);
                fetchExperiences();
            } catch (error) {
                console.error('Failed to delete experience', error);
            }
        }
    };

    const columns = [
        { header: 'Company', accessor: 'company' as keyof Experience },
        { header: 'Role', accessor: 'role' as keyof Experience },
        { header: 'Duration', accessor: 'duration' as keyof Experience },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-[#dde1d1]">Experience</h1>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-[#b1c73a] text-[#282c20] font-bold rounded hover:bg-[#9aa835] transition-colors"
                >
                    <HiPlus /> Add Experience
                </button>
            </div>

            {loading ? (
                <div className="text-[#dde1d1]">Loading...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={experiences}
                    onEdit={openModal}
                    onDelete={handleDelete}
                />
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingExperience ? 'Edit Experience' : 'Add New Experience'}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Company</label>
                        <input
                            {...register('company', { required: true })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Role</label>
                        <input
                            {...register('role', { required: true })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Duration</label>
                        <input
                            {...register('duration', { required: true })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                            placeholder="e.g. 2021 - Present"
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
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Company Logo</label>
                        <input
                            type="file"
                            {...register('logo')}
                            className="w-full text-[#dde1d1]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#b1c73a] text-[#282c20] font-bold py-3 rounded hover:bg-[#9aa835] transition-colors mt-4"
                    >
                        {editingExperience ? 'Update Experience' : 'Add Experience'}
                    </button>
                </form>
            </Modal>
        </div>
    );
}
