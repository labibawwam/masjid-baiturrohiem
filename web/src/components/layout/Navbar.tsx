'use client'

import { useState, useEffect } from 'react'
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  // 1. Lock Scroll Body saat menu terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // 2. Auto-close saat pindah halaman
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const menu = [
    { name: "Beranda", href: "/" },
    { name: "Jadwal Salat", href: "/jadwal-salat" },
    { name: "Infaq", href: "/infaq" },
    { name: "Agenda", href: "/agenda" },
    { name: "Pengurus", href: "/pengurus" },
    { name: "Berita", href: "/berita" },
    { name: "Galeri", href: "/galeri" },
  ]

  return (
    <>
      {/* --- MAIN NAVBAR --- */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
          
          {/* Logo Section - Hanya Teks */}
          <Link href="/" className="relative z-[110] flex flex-col group">
            <span className="text-lg font-black leading-none tracking-tighter text-zinc-950">Baiturrohiem</span>
            <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">Sribit • Delanggu</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {menu.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className={`px-4 py-2 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all ${
                    isActive 
                    ? "text-emerald-600 bg-emerald-50" 
                    : "text-zinc-400 hover:text-zinc-950 hover:bg-zinc-50"
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>

        </div>
      </nav>

      {/* --- FIXED HAMBURGER & CLOSE BUTTON (X) --- */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`lg:hidden fixed top-4 right-5 z-[130] w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 active:scale-90 shadow-lg ${
          isOpen 
          ? 'bg-zinc-950 text-white rotate-180' 
          : 'bg-white text-zinc-950 border border-zinc-100'
        }`}
        aria-label="Toggle Menu"
      >
        <div className="w-6 h-5 relative flex flex-col justify-between items-center">
          <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
            isOpen ? 'rotate-45 translate-y-[9px]' : ''
          }`}></span>
          <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
            isOpen ? 'opacity-0 -translate-x-2' : 'opacity-100'
          }`}></span>
          <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
            isOpen ? '-rotate-45 -translate-y-[9px]' : ''
          }`}></span>
        </div>
      </button>

      {/* --- MOBILE OVERLAY --- */}
      <div 
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[110] bg-zinc-950/40 backdrop-blur-sm transition-all duration-500 lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* --- SIDEBAR MOBILE --- */}
      <aside 
        className={`fixed top-0 right-0 w-[85%] max-w-[380px] h-screen z-[120] bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full pt-28 pb-10 px-6">
          {/* Mobile Menu Links - Scrollbar Hidden */}
          <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar pr-1">
            <p className="text-[10px] font-black text-zinc-300 uppercase tracking-[0.4em] mb-6 ml-4">Main Menu</p>
            {menu.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className={`flex items-center justify-between p-5 rounded-[2rem] border-2 transition-all active:scale-[0.97] ${
                    isActive 
                    ? "bg-emerald-50 border-emerald-100 text-emerald-900 shadow-sm" 
                    : "bg-white border-transparent text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950"
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-widest">{item.name}</span>
                  {isActive && <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-200"></div>}
                </Link>
              )
            })}
          </div>
        </div>
      </aside>
    </>
  )
}