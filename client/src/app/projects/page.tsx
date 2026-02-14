'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import ProjectCard from '@/components/ProjectCard';
import { motion } from 'framer-motion';
import { HiSearch, HiFilter } from 'react-icons/hi';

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

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedTech, setSelectedTech] = useState<string>('');
    const [allTechs, setAllTechs] = useState<string[]>([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await api.get('/projects?limit=100');
                setProjects(res.data.projects);
                setFilteredProjects(res.data.projects);

                // Extract unique tech stacks
                const techs = new Set<string>();
                res.data.projects.forEach((p: Project) => {
                    p.techStack.forEach((t) => techs.add(t.trim()));
                });
                setAllTechs(Array.from(techs).sort());
            } catch (error) {
                console.error('Failed to fetch projects', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    useEffect(() => {
        let result = projects;

        if (search) {
            result = result.filter(p =>
                p.title.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (selectedTech) {
            result = result.filter(p => p.techStack.includes(selectedTech));
        }

        setFilteredProjects(result);
    }, [search, selectedTech, projects]);

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-[#dde1d1] mb-4">
                    All <span className="text-[#b1c73a]">Projects</span>
                </h1>
                <p className="text-[#dde1d1]/60 max-w-2xl mx-auto">
                    Explore my complete portfolio of work, ranging from web applications to experiments.
                </p>
            </motion.div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-12 justify-center items-center">
                <div className="relative w-full max-w-md">
                    <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#dde1d1]/40" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/10 rounded-full py-3 pl-10 pr-6 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]/50 transition-colors"
                    />
                </div>

                <div className="relative w-full max-w-xs">
                    <HiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-[#dde1d1]/40" />
                    <select
                        value={selectedTech}
                        onChange={(e) => setSelectedTech(e.target.value)}
                        className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/10 rounded-full py-3 pl-10 pr-6 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]/50 appearance-none cursor-pointer"
                    >
                        <option value="">All Technologies</option>
                        {allTechs.map(tech => (
                            <option key={tech} value={tech}>{tech}</option>
                        ))}
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#b1c73a]"></div>
                </div>
            ) : (
                <>
                    {filteredProjects.length === 0 ? (
                        <div className="text-center py-12 text-[#dde1d1]/40">
                            No projects found matching your criteria.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProjects.map((project, index) => (
                                <ProjectCard key={project._id} project={project} index={index} />
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
