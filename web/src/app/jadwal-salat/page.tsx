"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Loader2, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export default function JadwalSalatPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeSalat, setActiveSalat] = useState<string>("Subuh");
  const [countdown, setCountdown] = useState<string>("00:00:00");

  const ambilDataDariLaravel = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8000/api/jadwal-salat");
      if (res.data) {
        const rawData = res.data;
        const tanggalKey = Object.keys(rawData.jadwal)[0];
        const jadwalFull = rawData.jadwal[tanggalKey];
        setData({ info: rawData, waktu: jadwalFull });
        tentukanSalatAktif(jadwalFull);
      }
    } catch (err) {
      console.error("Gagal sinkronisasi:", err);
    } finally {
      setLoading(false);
    }
  };

  const tentukanSalatAktif = (waktu: any) => {
    const sekarang = new Date();
    const jamSekarang = sekarang.getHours() * 60 + sekarang.getMinutes();
    const listWaktu = [
      { nama: "Imsak", jam: waktu.imsak },
      { nama: "Subuh", jam: waktu.subuh },
      { nama: "Dzuhur", jam: waktu.dzuhur },
      { nama: "Ashar", jam: waktu.ashar },
      { nama: "Maghrib", jam: waktu.maghrib },
      { nama: "Isya", jam: waktu.isya },
    ];
    const upcoming = listWaktu.find(s => {
      const [h, m] = s.jam.split(":").map(Number);
      return (h * 60 + m) > jamSekarang;
    });
    setActiveSalat(upcoming ? upcoming.nama : "Imsak");
  };

  useEffect(() => {
    ambilDataDariLaravel();
    const intervalData = setInterval(ambilDataDariLaravel, 3600000);
    return () => clearInterval(intervalData);
  }, []);

  useEffect(() => {
    if (!data?.waktu) return;
    const timer = setInterval(() => {
      const sekarang = new Date();
      const jamWaktuSalat = data.waktu[activeSalat.toLowerCase()];
      if (!jamWaktuSalat) return;
      const [targetH, targetM] = jamWaktuSalat.split(":").map(Number);
      const targetDate = new Date();
      targetDate.setHours(targetH, targetM, 0);
      if (targetDate.getTime() < sekarang.getTime()) targetDate.setDate(targetDate.getDate() + 1);
      const diff = targetDate.getTime() - sekarang.getTime();
      const h = Math.floor(diff / (1000 * 60 * 60)).toString().padStart(2, '0');
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const s = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
      setCountdown(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(timer);
  }, [data, activeSalat]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="animate-spin text-zinc-300 w-8 h-8" />
    </div>
  );

  const jadwalList = [
    { label: "Imsak", jam: data?.waktu?.imsak },
    { label: "Subuh", jam: data?.waktu?.subuh },
    { label: "Terbit", jam: data?.waktu?.terbit },
    { label: "Dzuhur", jam: data?.waktu?.dzuhur },
    { label: "Ashar", jam: data?.waktu?.ashar },
    { label: "Maghrib", jam: data?.waktu?.maghrib },
    { label: "Isya", jam: data?.waktu?.isya },
  ];

  return (
    <main className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-emerald-50">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-6 pt-40 pb-20">
        
        {/* --- HEADER RINGKAS --- */}
        <header className="flex flex-col md:flex-row justify-between items-baseline mb-20 border-b border-zinc-100 pb-12">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4">
              <MapPin size={12} strokeWidth={3} /> {data?.info?.kabko || "KLATEN"}
            </div>
            <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-none">
              Jadwal <span className="font-light italic text-zinc-400">Salat</span>
            </h1>
          </div>

          <div className="mt-8 md:mt-0 text-right">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">
               {activeSalat} Berikutnya
            </p>
            <div className="text-4xl md:text-5xl font-light tabular-nums tracking-tighter text-primary flex items-center gap-3 justify-end">
               <Clock size={24} className="opacity-20" />
               {countdown}
            </div>
          </div>
        </header>

        {/* --- GRID BERSIH --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-y-12 md:gap-x-4 mb-24">
          {jadwalList.map((item) => {
            const isNext = item.label === activeSalat;
            return (
              <div 
                key={item.label} 
                className={`flex lg:flex-col justify-between items-center py-4 lg:py-8 px-6 lg:px-4 rounded-3xl transition-all duration-500 ${
                  isNext 
                  ? "bg-zinc-950 text-white shadow-xl shadow-zinc-200" 
                  : "bg-transparent border border-transparent"
                }`}
              >
                <span className={`text-[10px] font-black uppercase tracking-widest lg:mb-4 ${
                  isNext ? 'text-accent' : 'text-zinc-400'
                }`}>
                    {item.label}
                </span>
                <span className={`text-2xl md:text-3xl font-light tracking-tight tabular-nums ${isNext ? 'italic' : ''}`}>
                    {item.jam}
                </span>
              </div>
            );
          })}
        </div>

        {/* --- FOOTER SIMPEL --- */}
        <footer className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-zinc-100 opacity-60">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                Data oleh Bimas Islam Kemenag RI
            </div>
            <div className="flex gap-6 items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900 border-b border-zinc-950 pb-1">Baiturrohiem Sribit</span>
                <span className="text-[10px] font-medium text-zinc-400">{data?.waktu?.tanggal}</span>
            </div>
        </footer>

      </div>
    </main>
  );
}