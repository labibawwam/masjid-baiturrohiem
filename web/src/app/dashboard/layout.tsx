'use client'

import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'
import { ReactNode } from 'react'

// Nama fungsi HARUS DashboardLayout (Huruf Kapital) dan harus export default
export default function DashboardLayout({ children }: { children: ReactNode }) {
    // Ambil data user dan fungsi logout dari hook
    const { user, logout } = useAuth({ middleware: 'auth' })

    // Jika user belum ada (sedang loading), tampilkan layar tunggu
    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-emerald-50 text-emerald-900 font-medium">
                <div className="animate-pulse">Menghubungkan ke Server Masjid...</div>
            </div>
        )
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar Desktop */}
            <aside className="w-64 bg-emerald-900 text-white hidden md:flex flex-col">
                <div className="p-6 text-xl font-bold border-b border-emerald-800 text-emerald-400">
                    Masjid API
                </div>
                
                <nav className="p-4 space-y-2 flex-1">
                    <Link href="/dashboard" className="block p-3 rounded hover:bg-emerald-800 transition">
                        Beranda
                    </Link>
                    <Link href="/dashboard/kas" className="block p-3 rounded hover:bg-emerald-800 transition">
                        Kas Masjid
                    </Link>
                    <Link href="/dashboard/jadwal" className="block p-3 rounded hover:bg-emerald-800 transition">
                        Jadwal Salat
                    </Link>
                </nav>

                <div className="p-4 border-t border-emerald-800">
                    <button 
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 p-3 text-red-300 hover:text-white hover:bg-red-900/50 rounded transition duration-200"
                    >
                        <span>Keluar Sistem</span>
                    </button>
                </div>
            </aside>

            {/* Area Konten Utama */}
            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm">
                    <h1 className="font-semibold text-gray-700">Panel Pengurus</h1>
                    
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-gray-800 leading-none">{user?.name}</p>
                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Admin</p>
                        </div>
                        
                        <button 
                            onClick={logout}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        >
                            {/* Icon Logout */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                        </button>
                    </div>
                </header>

                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}