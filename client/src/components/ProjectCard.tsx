'use client';

import { motion } from 'framer-motion';
import { HiOutlineExternalLink } from 'react-icons/hi';
import { FiGithub } from 'react-icons/fi';
import Image from 'next/image';

interface Project {
    _id: string;
    title: string;
    description: string;
    techStack: string[];
    image: string;
    githubLink: string;
    liveLink: string;
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-[#dde1d1]/5 backdrop-blur-sm border border-[#dde1d1]/10 rounded-lg overflow-hidden hover:border-[#b1c73a]/50 transition-colors"
        >
            <div className="relative h-48 w-full overflow-hidden">
                {project.image ? (
                    // Note: In production you would use Next/Image with a proper backend URL
                    // using a standard img tag for now to avoid domain config issues with localhost
                    <img
                        src={project.image.startsWith('http') ? project.image : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}${project.image}`}
                        alt={project.title}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full bg-[#282c20] flex items-center justify-center text-[#dde1d1]/20">
                        No Image
                    </div>
                )}
                <div className="absolute inset-0 bg-[#282c20]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.githubLink && (
                        <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-[#282c20] text-[#dde1d1] rounded-full hover:text-[#b1c73a] hover:scale-110 transition-all"
                            title="View Code"
                        >
                            <FiGithub size={20} />
                        </a>
                    )}
                    {project.liveLink && (
                        <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 bg-[#282c20] text-[#dde1d1] rounded-full hover:text-[#b1c73a] hover:scale-110 transition-all"
                            title="Live Demo"
                        >
                            <HiOutlineExternalLink size={20} />
                        </a>
                    )}
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-[#dde1d1] mb-2 group-hover:text-[#b1c73a] transition-colors">
                    {project.title}
                </h3>
                <p className="text-[#dde1d1]/70 text-sm mb-4 line-clamp-3">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#b1c73a]">
                    {project.techStack.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-[#b1c73a]/10 rounded">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
