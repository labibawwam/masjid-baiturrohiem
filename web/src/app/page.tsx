"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 font-poppins text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900 antialiased overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/1200x/c4/e8/d4/c4e8d41e4cb5ea38e87421d5807adf11.jpg" 
            alt="Baiturrohiem"
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.05)_0%,_transparent_70%)]" />
        </div>
        
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center">
          
          {/* Responsive Glass Badge */}
          <div className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 rounded-full bg-white/5 backdrop-blur-3xl border border-white/10 text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] text-emerald-400 mb-8 md:mb-12 shadow-2xl">
            <span className="relative flex h-1.5 w-1.5 md:h-2 md:w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 md:h-2 md:w-2 bg-emerald-500"></span>
            </span>
            Sribit • Klaten • Jawa Tengah
          </div>

          {/* FLUID TYPOGRAPHY: Scale based on screen width */}
          <div className="relative mb-10 md:mb-14 w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[5.5vw] xl:text-[6vw] font-black font-montserrat tracking-[-0.05em] leading-tight text-white uppercase mix-blend-lighten break-words">
  Baiturrohiem<span className="text-emerald-500">.</span>
</h1>
            
            {/* Soft Watermark - Hidden on small screens */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.01] -z-10 select-none pointer-events-none hidden lg:block tracking-tighter uppercase">
              Pure
            </div>
          </div>

          {/* Description - Adjusted text size for mobile */}
          <p className="max-w-xs sm:max-w-md md:max-w-2xl text-sm md:text-lg lg:text-xl text-zinc-400 font-medium leading-relaxed tracking-tight px-4 opacity-80">
            Pusat ibadah modern yang menghadirkan ketenangan jiwa <br className="hidden md:block" /> 
            di jantung Desa Sribit melalui <span className="text-white italic">integritas</span> dan <span className="text-emerald-500">ketulusan.</span>
          </p>

          {/* Action Group - Vertical on Mobile, Horizontal on Desktop */}
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-12 md:mt-16 w-full sm:w-auto px-10 sm:px-0">
            <Link href="/jadwal-salat" className="px-10 py-5 md:px-12 md:py-6 bg-white text-zinc-950 text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-emerald-500 hover:text-white transition-all active:scale-95 shadow-xl text-center">
              Jadwal Salat
            </Link>
            <Link href="/infaq" className="px-10 py-5 md:px-12 md:py-6 bg-transparent border border-white/20 text-white text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] rounded-full hover:border-emerald-500 hover:bg-white/5 transition-all text-center">
              Infaq Jariyah
            </Link>
          </div>
        </div>
      </section>
      
    </main>
  );
}