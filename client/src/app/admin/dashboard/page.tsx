'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { HiBriefcase, HiCode, HiDocumentText, HiMail } from 'react-icons/hi';
import Link from 'next/link';

interface DashboardStats {
    projects: number;
    skills: number;
    blogs: number;
    messages: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats>({
        projects: 0,
        skills: 0,
        blogs: 0,
        messages: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const res = await api.get('/stats', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch stats', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <div className="text-[#dde1d1]">Loading dashboard...</div>;
    }

    const statCards = [
        { title: 'Total Projects', value: stats.projects, icon: HiBriefcase, color: 'text-blue-400', bg: 'bg-blue-400/10', link: '/admin/projects' },
        { title: 'Total Skills', value: stats.skills, icon: HiCode, color: 'text-purple-400', bg: 'bg-purple-400/10', link: '/admin/skills' },
        { title: 'Total Blogs', value: stats.blogs, icon: HiDocumentText, color: 'text-yellow-400', bg: 'bg-yellow-400/10', link: '/admin/blogs' },
        { title: 'Unread Messages', value: stats.messages, icon: HiMail, color: 'text-red-400', bg: 'bg-red-400/10', link: '/admin/contact' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-[#dde1d1] mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, index) => (
                    <Link
                        href={card.link}
                        key={index}
                        className="bg-[#dde1d1]/5 border border-[#dde1d1]/10 p-6 rounded-lg hover:border-[#b1c73a]/50 transition-colors"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-full ${card.bg} ${card.color}`}>
                                <card.icon size={24} />
                            </div>
                            <span className="text-3xl font-bold text-[#dde1d1]">{card.value}</span>
                        </div>
                        <h3 className="text-[#dde1d1]/70 font-medium">{card.title}</h3>
                    </Link>
                ))}
            </div>

            <div className="mt-12">
                <h2 className="text-xl font-bold text-[#dde1d1] mb-4">Quick Actions</h2>
                <div className="flex gap-4">
                    <Link href="/admin/projects" className="px-6 py-3 bg-[#b1c73a]/20 text-[#b1c73a] rounded hover:bg-[#b1c73a]/30 transition-colors">
                        Add New Project
                    </Link>
                    <Link href="/admin/blogs" className="px-6 py-3 bg-[#b1c73a]/20 text-[#b1c73a] rounded hover:bg-[#b1c73a]/30 transition-colors">
                        Write New Blog
                    </Link>
                </div>
            </div>
        </div>
    );
}
