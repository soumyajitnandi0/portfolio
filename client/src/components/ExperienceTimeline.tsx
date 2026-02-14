'use client';

import { motion } from 'framer-motion';

interface Experience {
    _id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
    logo: string;
}

export default function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
    return (
        <div className="relative border-l border-[#dde1d1]/20 ml-4 md:ml-6 space-y-12">
            {experiences.map((exp, index) => (
                <motion.div
                    key={exp._id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative pl-8 md:pl-12"
                >
                    {/* Timeline Dot */}
                    <span className="absolute -left-1.5 md:-left-2 top-2 h-3 w-3 md:h-4 md:w-4 rounded-full bg-[#b1c73a] border-2 border-[#282c20] shadow-[0_0_10px_#b1c73a]" />

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h3 className="text-xl font-bold text-[#dde1d1]">{exp.role}</h3>
                        <span className="text-sm font-mono text-[#b1c73a] bg-[#b1c73a]/10 px-2 py-1 rounded inline-block w-fit mt-1 sm:mt-0">
                            {exp.duration}
                        </span>
                    </div>

                    <h4 className="text-lg font-semibold text-[#dde1d1]/80 mb-4">{exp.company}</h4>

                    <p className="text-[#dde1d1]/70 leading-relaxed text-sm md:text-base">
                        {exp.description}
                    </p>
                </motion.div>
            ))}
        </div>
    );
}
