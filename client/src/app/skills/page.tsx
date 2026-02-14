'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import SkillBadge from '@/components/SkillBadge';
import { motion } from 'framer-motion';

interface Skill {
    _id: string;
    name: string;
    category: string;
    level: number;
}

export default function SkillsPage() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchSkills();
    }, []);

    // Group skills by category
    const groupedSkills = skills.reduce((acc, skill) => {
        const category = skill.category || 'Other';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(skill);
        return acc;
    }, {} as Record<string, Skill[]>);

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-[#dde1d1] mb-4">
                    Technical <span className="text-[#b1c73a]">Skills</span>
                </h1>
                <p className="text-[#dde1d1]/60 max-w-2xl mx-auto">
                    A comprehensive list of technologies and tools I've worked with.
                </p>
            </motion.div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#b1c73a]"></div>
                </div>
            ) : (
                <div className="space-y-16">
                    {Object.entries(groupedSkills).map(([category, categorySkills], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl font-bold text-[#b1c73a] mb-8 border-b border-[#dde1d1]/10 pb-2 inline-block">
                                {category}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                                {categorySkills.map((skill) => (
                                    <SkillBadge key={skill._id} skill={skill} />
                                ))}
                            </div>
                        </motion.div>
                    ))}

                    {skills.length === 0 && (
                        <div className="text-center text-[#dde1d1]/40">
                            No skills found.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
