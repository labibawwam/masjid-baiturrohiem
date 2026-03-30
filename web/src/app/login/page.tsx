'use client'

import LoginForm from '@/components/forms/LoginForm'
import Link from 'next/link'

export default function LoginPage() {
    return (
        <main className="min-h-screen w-full flex flex-col items-center justify-center bg-[#F9FAFB] antialiased px-6">
            {/* Background Decoration (Ciri Khas SaaS) */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-50/50 rounded-full blur-[120px]" />
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-emerald-50/50 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-[440px]">
                {/* Branding SaaS */}
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="w-12 h-12 bg-white border border-zinc-200 rounded-xl flex items-center justify-center shadow-sm mb-4">
                        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
                    </div>
                    <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Selamat Datang Kembali</h1>
                    <p className="text-sm text-zinc-500 mt-1">Sistem Manajemen Masjid Baiturrohiem</p>
                </div>

                {/* Login Card */}
                <div className="bg-white border border-zinc-200/60 rounded-[1.5rem] shadow-[0_1px_3px_rgba(0,0,0,0.02),0_12px_24px_-4px_rgba(0,0,0,0.03)] p-8 md:p-10">
                    <LoginForm />
                </div>

                {/* Footer SaaS */}
                <p className="mt-8 text-center text-xs text-zinc-400">
                    &copy; 2026 Baiturrohiem SaaS. Built with ❤️ for Sribit.
                </p>
            </div>
        </main>
    )
}