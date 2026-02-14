'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useForm } from 'react-hook-form';
import { HiUpload, HiTrash, HiDocumentText } from 'react-icons/hi';

interface Resume {
    _id: string;
    fileUrl: string;
    createdAt: string;
}

export default function AdminResume() {
    const [resume, setResume] = useState<Resume | null>(null);
    const [loading, setLoading] = useState(true);
    const { register, handleSubmit, reset } = useForm();

    const fetchResume = async () => {
        try {
            const res = await api.get('/resume');
            // Assuming API returns an array or single object, adjust based on controller
            // The controller returns the latest resume or null
            setResume(res.data ? res.data : null);
        } catch (error) {
            console.error('Failed to fetch resume', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResume();
    }, []);

    const onSubmit = async (data: any) => {
        if (!data.resume || !data.resume[0]) return;

        try {
            const formData = new FormData();
            formData.append('resume', data.resume[0]);

            await api.post('/resume', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            reset();
            fetchResume();
            alert('Resume uploaded successfully!');
        } catch (error) {
            console.error('Failed to upload resume', error);
            alert('Failed to upload resume');
        }
    };

    const handleDelete = async () => {
        if (!resume) return;

        // Check if API supports delete, or just overwrite with new upload
        // Based on controller, usually POST replaces old one, but let's check
        // If not supported, we just guide user to upload new one.
        // For now assuming we just upload new one to replace.
        if (window.confirm('Are you sure you want to delete the current resume?')) {
            // Implement delete if endpoint exists, otherwise just warn
            alert('To replace, simply upload a new resume.');
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-[#dde1d1] mb-8">Resume Management</h1>

            <div className="bg-[#dde1d1]/5 backdrop-blur-md rounded-xl p-8 border border-[#dde1d1]/10">

                {loading ? (
                    <p className="text-[#dde1d1]">Loading...</p>
                ) : resume ? (
                    <div className="mb-8 p-4 bg-[#dde1d1]/10 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <HiDocumentText className="text-3xl text-[#b1c73a]" />
                            <div>
                                <p className="text-[#dde1d1] font-medium">Current Resume</p>
                                <p className="text-[#dde1d1]/60 text-xs">Uploaded on {new Date(resume.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <a
                                href={`http://localhost:5000${resume.fileUrl}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1 bg-[#dde1d1]/20 text-[#dde1d1] text-sm rounded hover:bg-[#dde1d1]/30 transition"
                            >
                                View
                            </a>
                        </div>
                    </div>
                ) : (
                    <div className="mb-8 text-center py-8 border-2 border-dashed border-[#dde1d1]/20 rounded-lg">
                        <p className="text-[#dde1d1]/60">No resume uploaded yet.</p>
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-2">Upload New Resume (PDF)</label>
                        <div className="flex items-center gap-4">
                            <input
                                type="file"
                                accept=".pdf"
                                {...register('resume', { required: true })}
                                className="block w-full text-sm text-[#dde1d1]
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-[#b1c73a] file:text-[#282c20]
                    hover:file:bg-[#9aa835]
                    cursor-pointer"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-[#b1c73a] text-[#282c20] font-bold py-3 rounded hover:bg-[#9aa835] transition-colors mt-6"
                    >
                        <HiUpload /> Upload Resume
                    </button>
                </form>
            </div>
        </div>
    );
}
