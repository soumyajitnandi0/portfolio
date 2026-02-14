'use client';

import { motion } from 'framer-motion';

interface Skill {
    _id: string;
    name: string;
    category: string;
    level: number;
}

export default function SkillBadge({ skill }: { skill: Skill }) {
    return (
        <div className="group relative">
            <div className="flex justify-between items-center mb-1">
                <span className="text-[#dde1d1] font-medium">{skill.name}</span>
                <span className="text-xs text-[#b1c73a] opacity-0 group-hover:opacity-100 transition-opacity">
                    {skill.level}%
                </span>
            </div>
            <div className="h-2 w-full bg-[#dde1d1]/10 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-[#b1c73a] rounded-full group-hover:shadow-[0_0_10px_#b1c73a] transition-shadow"
                />
            </div>
        </div>
    );
}
