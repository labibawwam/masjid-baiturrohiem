'use client'

import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-zinc-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        
        {/* --- MAIN GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex flex-col">
              <span className="font-montserrat text-2xl font-black tracking-tighter text-zinc-950 uppercase">
                Baiturrohiem
              </span>
              <span className="font-poppins text-[10px] text-zinc-400 font-bold uppercase tracking-[0.4em] mt-2">
                Sribit • Delanggu
              </span>
            </div>
            <p className="font-poppins text-sm text-zinc-500 leading-relaxed max-w-sm">
              Pusat ibadah dan dakwah yang melayani ummat dengan ketulusan. Menghadirkan ketenangan di jantung Desa Sribit.
            </p>

            {/* SOCIAL ICONS (SVG Murni) */}
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <a href="#" className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-zinc-950 hover:text-white transition-all shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              {/* Youtube */}
              <a href="#" className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-zinc-950 hover:text-white transition-all shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2h15a2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
              {/* Phone */}
              <a href="#" className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-zinc-950 hover:text-white transition-all shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 bg-zinc-50/50 p-8 md:p-12 rounded-[3rem] border border-zinc-100">
            <div className="space-y-6">
              <h4 className="font-montserrat text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950">Navigasi</h4>
              <ul className="space-y-4 font-poppins text-xs font-bold text-zinc-400 uppercase tracking-widest">
                <li><Link href="/jadwal-salat" className="hover:text-emerald-600 transition-colors">Jadwal Salat</Link></li>
                <li><Link href="/agenda" className="hover:text-emerald-600 transition-colors">Agenda</Link></li>
                <li><Link href="/berita" className="hover:text-emerald-600 transition-colors">Warta</Link></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-montserrat text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950">Program</h4>
              <ul className="space-y-4 font-poppins text-xs font-bold text-zinc-400 uppercase tracking-widest">
                <li><Link href="/infaq" className="hover:text-emerald-600 transition-colors">Infaq QRIS</Link></li>
                <li><Link href="/pengurus" className="hover:text-emerald-600 transition-colors">Struktur Takmir</Link></li>
              </ul>
            </div>

            <div className="hidden md:block space-y-6">
              <h4 className="font-montserrat text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950">Lokasi</h4>
              <p className="font-poppins text-[10px] text-zinc-400 font-bold uppercase tracking-widest leading-loose">
                Sribit Lor RT 1 / RW 2, Sribit, Delanggu, Klaten.
              </p>
            </div>
          </div>
        </div>

        {/* --- BOTTOM SECTION --- */}
        <div className="pt-12 border-t border-zinc-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-black text-zinc-300 uppercase tracking-[0.5em]">
          <span>© {currentYear} Baiturrohiem Sribit</span>
          <div className="flex items-center gap-1.5">
            <span>by Labib Awwam</span>
            {/* Heart SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-red-400 animate-pulse"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </div>
        </div>

      </div>
    </footer>
  )
}