'use client';

import { useForm } from 'react-hook-form';
import api from '@/lib/api';
import { motion } from 'framer-motion';
import { HiMail, HiPaperAirplane } from 'react-icons/hi';
import { useState } from 'react';

export default function ContactPage() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const onSubmit = async (data: any) => {
        setStatus('submitting');
        try {
            await api.post('/contact', data);
            setStatus('success');
            reset();
        } catch (error) {
            console.error('Failed to send message', error);
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 w-full"
            >
                <h1 className="text-4xl md:text-6xl font-bold text-[#dde1d1] mb-6">
                    Let's work <br /> <span className="text-[#b1c73a]">together.</span>
                </h1>
                <p className="text-[#dde1d1]/60 text-lg mb-8 max-w-md">
                    I'm always open to discussing product design work or partnership opportunities.
                </p>

                <div className="flex items-center gap-4 text-[#dde1d1]/80 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#b1c73a]/10 flex items-center justify-center text-[#b1c73a] text-xl">
                        <HiMail />
                    </div>
                    <div>
                        <p className="text-sm text-[#dde1d1]/50">Email me at</p>
                        <a href="mailto:hello@example.com" className="text-lg font-medium hover:text-[#b1c73a] transition-colors">
                            soumyajitnandi7384@gmail.com
                        </a>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex-1 w-full bg-[#dde1d1]/5 backdrop-blur-sm p-8 rounded-2xl border border-[#dde1d1]/10"
            >
                {status === 'success' ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-[#b1c73a]/20 text-[#b1c73a] rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                            <HiPaperAirplane />
                        </div>
                        <h3 className="text-2xl font-bold text-[#dde1d1] mb-2">Message Sent!</h3>
                        <p className="text-[#dde1d1]/60">Thanks for reaching out. I'll get back to you soon.</p>
                        <button
                            onClick={() => setStatus('idle')}
                            className="mt-6 text-[#b1c73a] underline hover:text-[#9aa835]"
                        >
                            Send another message
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div>
                            <label className="block text-[#dde1d1]/80 text-sm mb-2">Name</label>
                            <input
                                {...register('name', { required: true })}
                                className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded-lg px-4 py-3 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a] transition-colors"
                                placeholder="John Doe"
                            />
                            {errors.name && <span className="text-red-400 text-xs mt-1">Name is required</span>}
                        </div>

                        <div>
                            <label className="block text-[#dde1d1]/80 text-sm mb-2">Email</label>
                            <input
                                {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                                className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded-lg px-4 py-3 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a] transition-colors"
                                placeholder="john@example.com"
                            />
                            {errors.email && <span className="text-red-400 text-xs mt-1">Valid email is required</span>}
                        </div>

                        <div>
                            <label className="block text-[#dde1d1]/80 text-sm mb-2">Message</label>
                            <textarea
                                {...register('message', { required: true })}
                                rows={5}
                                className="w-full bg-[#dde1d1]/5 border border-[#dde1d1]/20 rounded-lg px-4 py-3 text-[#dde1d1] focus:outline-none focus:border-[#b1c73a] transition-colors"
                                placeholder="Tell me about your project..."
                            />
                            {errors.message && <span className="text-red-400 text-xs mt-1">Message is required</span>}
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full bg-[#b1c73a] text-[#282c20] font-bold py-4 rounded-lg hover:bg-[#9aa835] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {status === 'submitting' ? 'Sending...' : 'Send Message'} <HiPaperAirplane className="rotate-90" />
                        </button>

                        {status === 'error' && (
                            <p className="text-red-400 text-sm text-center">Failed to send message. Please try again.</p>
                        )}
                    </form>
                )}
            </motion.div>
        </div>
    );
}
