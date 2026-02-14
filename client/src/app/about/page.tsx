'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { motion } from 'framer-motion';
import { HiDownload, HiAcademicCap, HiCode } from 'react-icons/hi';

export default function AboutPage() {
    const [resumeUrl, setResumeUrl] = useState<string | null>(null);

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const res = await api.get('/resume');
                if (res.data && res.data.fileUrl) {
                    setResumeUrl(`http://localhost:5000${res.data.fileUrl}`);
                }
            } catch (error) {
                console.error('Failed to fetch resume', error);
            }
        };
        fetchResume();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-[#dde1d1] mb-6">
                    About <span className="text-[#b1c73a]">Me</span>
                </h1>
                <div className="prose prose-lg prose-invert text-[#dde1d1]/80 leading-relaxed">
                    <p>
                        I am a passionate Full Stack Developer with a strong foundation in building scalable, user-centric web applications.
                        My journey in tech is driven by a curiosity to understand how things work and a desire to create impactful digital experiences.
                    </p>
                    <p>
                        With expertise in modern JavaScript frameworks like React and Next.js, backed by robust server-side knowledge in Node.js and Express,
                        I bridge the gap between elegant design and efficient functionality.
                    </p>
                </div>

                {resumeUrl && (
                    <div className="mt-8">
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#b1c73a] text-[#282c20] font-bold rounded-lg hover:bg-[#9aa835] transition-colors"
                        >
                            <HiDownload /> Download Resume
                        </a>
                    </div>
                )}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid md:grid-cols-2 gap-12"
            >
                <div>
                    <h2 className="text-2xl font-bold text-[#dde1d1] mb-6 flex items-center gap-2">
                        <HiAcademicCap className="text-[#b1c73a]" /> Education
                    </h2>

                    <div className="space-y-8 border-l-2 border-[#dde1d1]/10 pl-6 ml-2">
                        {/* Placeholder Education Data */}
                        <div className="relative">
                            <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#b1c73a] border-4 border-[#282c20]"></span>
                            <h3 className="text-lg font-bold text-[#dde1d1]">B.Tech in Computer Science (AI/ML)</h3>
                            <p className="text-[#b1c73a] text-sm mb-2">Polaris School of Technology • 2024 - 2028</p>
                            <p className="text-[#dde1d1]/60 text-sm">Bengaluru, Karnataka, India</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-[#dde1d1] mb-6 flex items-center gap-2">
                        <HiCode className="text-[#b1c73a]" /> What I Do
                    </h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-[#dde1d1]/5 rounded-lg border border-[#dde1d1]/10 hover:border-[#b1c73a]/30 transition-colors">
                            <h3 className="font-bold text-[#dde1d1] mb-1">Frontend Development</h3>
                            <p className="text-sm text-[#dde1d1]/60">Building responsive, accessible, and performant UIs with React and Next.js.</p>
                        </div>
                        <div className="p-4 bg-[#dde1d1]/5 rounded-lg border border-[#dde1d1]/10 hover:border-[#b1c73a]/30 transition-colors">
                            <h3 className="font-bold text-[#dde1d1] mb-1">Backend Development</h3>
                            <p className="text-sm text-[#dde1d1]/60">Designing RESTful APIs and managing databases with Node.js and MongoDB.</p>
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
}
