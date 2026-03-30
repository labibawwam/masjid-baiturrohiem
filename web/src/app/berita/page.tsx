import Navbar from "@/components/layout/Navbar";

export default function BeritaPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black text-zinc-950 tracking-tighter mb-16">Warta <span className="text-primary">Sribit.</span></h1>
        <div className="p-10 md:p-16 bg-zinc-950 rounded-[4rem] text-white group cursor-pointer hover:bg-zinc-900 transition-all shadow-2xl">
          <span className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-6 block">Terbaru</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none group-hover:text-accent transition-colors">Laporan Dana Renovasi Atap Masjid Maret 2026</h2>
          <p className="mt-8 text-lg text-zinc-400 font-medium leading-relaxed italic border-l-4 border-primary pl-8">"Alhamdulillah, pengerjaan baja ringan telah tuntas 100%..."</p>
          <button className="mt-12 text-[10px] font-black uppercase tracking-[0.3em] text-white border-b-2 border-accent pb-1">Baca Detail →</button>
        </div>
      </div>
    </main>
  );
}