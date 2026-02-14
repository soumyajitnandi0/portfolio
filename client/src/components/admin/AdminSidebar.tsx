'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    HiHome,
    HiBriefcase,
    HiCode,
    HiDocumentText,
    HiMail,
    HiLogout,
    HiUser
} from 'react-icons/hi';

const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: HiHome },
    { name: 'Projects', path: '/admin/projects', icon: HiBriefcase },
    { name: 'Experience', path: '/admin/experience', icon: HiUser },
    { name: 'Skills', path: '/admin/skills', icon: HiCode },
    { name: 'Blogs', path: '/admin/blogs', icon: HiDocumentText },
    { name: 'Messages', path: '/admin/contact', icon: HiMail },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('admin');
        router.push('/admin/login');
    };

    return (
        <aside className="w-64 bg-[#282c20] border-r border-[#dde1d1]/10 h-screen fixed left-0 top-0 overflow-y-auto flex flex-col">
            <div className="p-6 border-b border-[#dde1d1]/10">
                <h1 className="text-2xl font-bold text-[#dde1d1]">
                    Admin<span className="text-[#b1c73a]">.</span>
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive
                                    ? 'bg-[#b1c73a]/10 text-[#b1c73a]'
                                    : 'text-[#dde1d1]/70 hover:bg-[#dde1d1]/5 hover:text-[#dde1d1]'
                                }`}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-[#dde1d1]/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                >
                    <HiLogout size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
}
