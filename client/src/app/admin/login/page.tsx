'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiLockClosed } from 'react-icons/hi';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function AdminLogin() {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginForm) => {
        setError('');
        setLoading(true);
        try {
            const res = await api.post('/auth/login', data);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('admin', JSON.stringify(res.data));
            router.push('/admin/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#282c20]">
            <div className="bg-[#dde1d1]/5 border border-[#dde1d1]/10 p-8 rounded-lg shadow-xl w-full max-w-md backdrop-blur-sm">
                <div className="flex flex-col items-center mb-6">
                    <div className="p-3 bg-[#b1c73a]/20 rounded-full text-[#b1c73a] mb-2">
                        <HiLockClosed size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-[#dde1d1]">Admin Login</h1>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded mb-4 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Email</label>
                        <input
                            {...register('email')}
                            type="email"
                            className="w-full bg-[#282c20]/50 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label className="block text-[#dde1d1]/80 text-sm mb-1">Password</label>
                        <input
                            {...register('password')}
                            type="password"
                            className="w-full bg-[#282c20]/50 border border-[#dde1d1]/20 rounded px-4 py-2 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a]"
                        />
                        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#b1c73a] text-[#282c20] font-bold py-2 rounded hover:bg-[#9aa835] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
}
