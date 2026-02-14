'use client';

import { usePathname } from 'next/navigation';

export default function Footer() {
    const pathname = usePathname();

    if (pathname.startsWith('/admin')) return null;

    return (
        <footer className="w-full bg-[#1a1c16] border-t border-[#dde1d1]/10 mt-auto pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                {/* Brand Column */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold font-[family-name:var(--font-poppins)] text-[#dde1d1]">
                        Soumyajit<span className="text-[#b1c73a]">.</span>
                    </h2>
                    <p className="text-[#dde1d1]/60 text-sm leading-relaxed max-w-xs">
                        Building digital experiences with a focus on accessibility, performance, and human-centered design.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-[#dde1d1] font-bold mb-6">Quick Links</h3>
                    <ul className="space-y-3 text-sm text-[#dde1d1]/60">
                        <li><a href="/" className="hover:text-[#b1c73a] transition-colors">Home</a></li>
                        <li><a href="/about" className="hover:text-[#b1c73a] transition-colors">About</a></li>
                        <li><a href="/projects" className="hover:text-[#b1c73a] transition-colors">Projects</a></li>
                        <li><a href="/blog" className="hover:text-[#b1c73a] transition-colors">Blog</a></li>
                    </ul>
                </div>

                {/* Connect */}
                <div>
                    <h3 className="text-[#dde1d1] font-bold mb-6">Connect</h3>
                    <ul className="space-y-3 text-sm text-[#dde1d1]/60">
                        <li>
                            <a href="https://github.com/soumyajitnandi0" target="_blank" rel="noopener noreferrer" className="hover:text-[#b1c73a] transition-colors flex items-center gap-2">
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a href="https://linkedin.com/in/soumyajit-nandi-5298b4260" target="_blank" rel="noopener noreferrer" className="hover:text-[#b1c73a] transition-colors flex items-center gap-2">
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <a href="mailto:soumyajitnandi7384@gmail.com" className="hover:text-[#b1c73a] transition-colors flex items-center gap-2">
                                Email
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-[#dde1d1]/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#dde1d1]/40">
                <p>&copy; {new Date().getFullYear()} Soumyajit Nandi. All rights reserved.</p>
                <p>Designed & Built with ❤️ in India.</p>
            </div>
        </footer>
    );
}
