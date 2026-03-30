"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";

export default function InfaqPage() {
  const [copied, setCopied] = useState(false);
  const rekNumber = "7123456789"; 

  const handleCopy = () => {
    navigator.clipboard.writeText(rekNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-white font-poppins text-zinc-900 selection:bg-emerald-50 antialiased overflow-x-hidden">
      <Navbar />

      <div className="max-w-6xl mx-auto px-8 pt-48 pb-32">
        
        {/* --- HEADER: COMPACT & ELEGANT --- */}
        <header className="max-w-2xl mb-24 space-y-6 text-center md:text-left mx-auto md:mx-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-[0.3em]">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-emerald-500"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            Infaq Jariyah
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-montserrat tracking-tight leading-tight uppercase text-zinc-950">
            Langkah <span className="italic font-light text-zinc-400">Kebaikan.</span>
          </h1>
          <p className="text-base text-zinc-500 font-medium leading-relaxed italic">
            "Harta tidak akan berkurang karena sedekah." — <span className="text-zinc-900 not-italic font-bold">HR. Muslim</span>
          </p>
        </header>

        {/* --- MAIN CONTENT: CLEAN BENTO --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: QRIS CARD (Focused) */}
          <div className="lg:col-span-7 bg-zinc-50 rounded-[2.5rem] border border-zinc-100 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 group transition-all hover:bg-white hover:shadow-2xl hover:shadow-zinc-100">
            <div className="relative shrink-0">
              {/* QR Image Placeholder */}
              <div className="w-64 aspect-square bg-white rounded-3xl p-6 shadow-xl flex flex-col items-center justify-center relative overflow-hidden border border-zinc-50">
                <div className="absolute top-0 inset-x-0 h-1 bg-emerald-500" />
                <div className="w-full h-full bg-zinc-50 rounded-xl border border-dashed border-zinc-200 flex items-center justify-center">
                  <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">QRIS IMAGE</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 text-center md:text-left">
              <h2 className="text-2xl font-black text-zinc-950 tracking-tight uppercase">Baiturrohiem Sribit</h2>
              <div className="space-y-4">
                 {['Operasional Masjid', 'Pembangunan Fasilitas', 'Santunan Sosial'].map((item) => (
                   <div key={item} className="flex items-center justify-center md:justify-start gap-3 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                     <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><path d="M20 6 9 17l-5-5"/></svg>
                     {item}
                   </div>
                 ))}
              </div>
              <button className="inline-flex items-center gap-3 px-8 py-4 bg-zinc-950 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-600 transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                Unduh Kode QR
              </button>
            </div>
          </div>

          {/* RIGHT: BANK TRANSFER (Clean & Trusted) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-zinc-950 rounded-[2.5rem] p-10 text-white flex-1 flex flex-col justify-between shadow-xl">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Transfer Bank</p>
                  <p className="text-lg font-bold">A.N Masjid Baiturrohiem</p>
                </div>
                <div className="px-3 py-1 bg-white/10 rounded-lg text-[10px] font-black italic">BSI</div>
              </div>

              <div className="mt-12 space-y-4">
                <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">Nomor Rekening</p>
                <div className="flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-2xl group hover:border-emerald-500/50 transition-all">
                  <span className="text-2xl font-black tracking-tighter tabular-nums">{rekNumber}</span>
                  <button 
                    onClick={handleCopy}
                    className={`p-3 rounded-xl transition-all ${copied ? 'bg-emerald-500 text-zinc-950' : 'bg-white/10 text-white/50 hover:text-white'}`}
                  >
                    {copied ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-zinc-50 border border-zinc-100 rounded-[2rem] p-8 flex items-start gap-5">
               <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12" y1="8" y2="8"/></svg>
               </div>
               <p className="text-[11px] text-zinc-500 font-medium leading-relaxed">
                 <span className="font-bold text-zinc-950">Transparansi:</span> Setiap dana yang masuk akan dilaporkan secara berkala di portal digital & papan fisik masjid.
               </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}