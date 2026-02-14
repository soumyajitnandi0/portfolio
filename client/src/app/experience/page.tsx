'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import { motion } from 'framer-motion';

interface Experience {
    _id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
    logo: string;
}

export default function ExperiencePage() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchExperiences();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-[#dde1d1] mb-4">
                    Work <span className="text-[#b1c73a]">Experience</span>
                </h1>
                <p className="text-[#dde1d1]/60">
                    My professional journey and career milestones.
                </p>
            </motion.div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#b1c73a]"></div>
                </div>
            ) : (
                <ExperienceTimeline experiences={experiences} />
            )}
        </div>
    );
}
