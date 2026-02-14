'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { HiArrowNarrowRight } from 'react-icons/hi';
import RotatingText from './RotatingText';

import Antigravity from './Antigravity';

export default function Hero() {
    return (
        <section className="h-screen flex flex-col justify-center px-6 relative overflow-hidden bg-[#1a1c16]">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Antigravity
                    count={300}
                    magnetRadius={6}
                    ringRadius={8}
                    waveSpeed={1.1}
                    waveAmplitude={1}
                    particleSize={1.1}
                    lerpSpeed={0.05}
                    color="#b1c73a"
                    autoAnimate
                    particleVariance={1}
                    rotationSpeed={0}
                    depthFactor={1}
                    pulseSpeed={3}
                    particleShape="sphere"
                    fieldStrength={10}
                />
            </div>

            {/* Gradient Overlay for better text visibility */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#1a1c16]/30 via-transparent to-[#1a1c16] pointer-events-none" />

            <div className="max-w-7xl mx-auto w-full relative z-10 pointer-events-none">
                <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-12 items-center">
                    {/* Left Column: Text */}
                    <div className="pointer-events-auto">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-[#b1c73a] font-mono mb-4 text-lg"
                        >
                            Hi, my name is
                        </motion.p>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-poppins)] text-[#dde1d1]"
                        >
                            Soumyajit Nandi.
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-4xl md:text-6xl font-bold text-[#dde1d1]/60 mt-2 min-h-[1.2em] flex items-center"
                        >
                            <RotatingText
                                texts={['Mobile App Developer', 'Full Stack Developer', 'AI Engineer']}
                                mainClassName="px-2 sm:px-2 md:px-3 bg-[#b1c73a] text-[#1a1c16] overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg flex-nowrap"
                                staggerFrom="last"
                                initial={{ y: "100%", opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: "-120%", opacity: 0 }}
                                staggerDuration={0.025}
                                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                                rotationInterval={2000}
                            />
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="max-w-xl mt-6 text-[#dde1d1]/80 text-lg leading-relaxed"
                        >
                            I bridge the gap between complex algorithms and intuitive user experiences. Passionate about building robust mobile & web applications and exploring the frontiers of Artificial Intelligence.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mt-10 flex flex-wrap gap-4"
                        >
                            <Link
                                href="/projects"
                                className="group px-8 py-3 bg-transparent border border-[#b1c73a] text-[#b1c73a] rounded-md font-mono hover:bg-[#b1c73a]/10 transition-colors flex items-center gap-2"
                            >
                                Check out my work
                                <HiArrowNarrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/contact"
                                className="px-8 py-3 bg-[#b1c73a] text-[#282c20] rounded-md font-mono font-bold hover:bg-[#9aa835] transition-colors"
                            >
                                Contact Me
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right Column: Image */}
                    <div className="pointer-events-auto hidden lg:flex justify-center lg:justify-end">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative w-[400px] h-[400px] xl:w-[500px] xl:h-[500px]"
                        >
                            <div className="absolute inset-0 bg-[#b1c73a] rounded-full blur-[120px] opacity-20 animate-pulse" />
                            <Image
                                src="/profile.png"
                                alt="Soumyajit Nandi"
                                fill
                                className="object-cover rounded-3xl rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl border border-[#dde1d1]/10 bg-[#1a1c16]"
                                priority
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
