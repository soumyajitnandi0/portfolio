'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX, HiArrowRight } from 'react-icons/hi';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Skills', path: '/skills' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    if (pathname.startsWith('/admin')) return null;

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center pointer-events-none">
                {/* Logo - Floating */}
                <div className="pointer-events-auto">
                    <Link
                        href="/"
                        className="flex items-center gap-2 bg-[#282c20]/80 backdrop-blur-md border border-[#dde1d1]/10 px-4 py-2 rounded-full font-[family-name:var(--font-poppins)] text-[#dde1d1] font-bold hover:border-[#b1c73a]/50 transition-colors"
                    >
                        Soumyajit<span className="text-[#b1c73a]">.</span>
                    </Link>
                </div>

                {/* Desktop Menu - Floating Pill */}
                <div className="hidden md:flex pointer-events-auto">
                    <div className="flex items-center gap-1 bg-[#282c20]/80 backdrop-blur-md border border-[#dde1d1]/10 rounded-full p-2 shadow-lg shadow-black/10">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    href={link.path}
                                    className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive ? 'text-[#282c20]' : 'text-[#dde1d1] hover:text-[#b1c73a]'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-pill"
                                            className="absolute inset-0 bg-[#b1c73a] rounded-full"
                                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Right Side / Mobile Toggle */}
                <div className="pointer-events-auto flex items-center gap-4">
                    <Link
                        href="/contact"
                        className="hidden md:flex items-center gap-2 bg-[#dde1d1] text-[#282c20] px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#b1c73a] transition-colors"
                    >
                        Let's Talk <HiArrowRight />
                    </Link>

                    <button
                        className="md:hidden flex items-center justify-center w-12 h-12 bg-[#282c20]/80 backdrop-blur-md border border-[#dde1d1]/10 rounded-full text-[#dde1d1] text-2xl hover:bg-[#b1c73a] hover:text-[#282c20] transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <HiX /> : <HiMenuAlt3 />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-[#1a1c16]/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center space-y-8"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`text-2xl font-bold ${pathname === link.path ? 'text-[#b1c73a]' : 'text-[#dde1d1]'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="bg-[#b1c73a] text-[#282c20] px-8 py-3 rounded-full font-bold text-lg mt-8"
                        >
                            Let's Talk
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
