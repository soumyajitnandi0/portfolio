'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import Modal from '@/components/admin/Modal';
import { useForm } from 'react-hook-form';
import { HiPlus } from 'react-icons/hi';

interface Skill {
    _id: string;
    name: string;
    category: string;
    level: number;
}

export default function AdminSkills() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

    const { register, handleSubmit, reset, setValue } = useForm();

    const fetchSkills = async () => {
        try {
            const res = await api.get('/skills');
            setSkills(res.data);
        } catch (error) {
            console.error('Failed to fetch skills', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSkills();
    }, []);

    const openModal = (skill?: Skill) => {
        if (skill) {
            setEditingSkill(skill);
            setValue('name', skill.name);
            setValue('category', skill.category);
            setValue('level', skill.level);
        } else {
            setEditingSkill(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingSkill(null);
        reset();
    };

    const onSubmit = async (data: any) => {
        try {
            if (editingSkill) {
                await api.put(`/skills/${editingSkill._id}`, data);
            } else {
                await api.post('/skills', data);
            }
            fetchSkills();
            closeModal();
        } catch (error) {
            console.error('Failed to save skill', error);
        }
    };

    const handleDelete = async (skill: Skill) => {
        if (window.confirm('Are you sure you want to delete this skill?')) {
            try {
                await api.delete(`/skills/${skill._id}`);
                fetchSkills();
            } catch (error) {
                console.error('Failed to delete skill', error);
            }
        }
    };

    const columns = [
        { header: 'Name', accessor: 'name' as keyof Skill },
        { header: 'Category', accessor: 'category' as keyof Skill },
        {
            header: 'Level',
            accessor: (item: Skill) => (
                <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-[#dde1d1]/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#b1c73a]" style={{ width: `${item.level}%` }} />
                    </div>
                    <span className="text-xs text-[#dde1d1]">{item.level}%</span>
                </div>
            )
        },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-[#dde1d1]">Skills</h1>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-[#b1c73a] text-[#282c20] font-bold rounded hover:bg-[#9aa835] transition-colors"
                >
                    <HiPlus /> Add Skill
                </button>
            </div>

            {loading ? (
                <div className="text-[#dde1d1]">Loading...</div>
            ) : (
                <DataTable
                    columns={columns}
                    data={skills}
                    onEdit={openModal}
                    onDelete={handleDelete}
                />
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingSkill ? 'Edit Skill' : 'Add New Skill'}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Skill Name</label>
                        <input
                            {...register('name', { required: true })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Category</label>
                        <select
                            {...register('category', { required: true })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        >
                            <option value="Frontend">Frontend</option>
                            <option value="Backend">Backend</option>
                            <option value="Database">Database</option>
                            <option value="Tools">Tools</option>
                            <option value="Languages">Languages</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Proficiency Level (0-100)</label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            {...register('level', { required: true, min: 0, max: 100 })}
                            className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#b1c73a] text-[#282c20] font-bold py-3 rounded hover:bg-[#9aa835] transition-colors mt-4"
                    >
                        {editingSkill ? 'Update Skill' : 'Add Skill'}
                    </button>
                </form>
            </Modal>
        </div>
    );
}
