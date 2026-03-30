import Navbar from "@/components/layout/Navbar";

export default function PengurusPage() {
  const teams = [
    { n: "H. Sulaiman Affandi", j: "Ketua Takmir" },
    { n: "Drs. M. Wahyudi", j: "Sekretaris" },
    { n: "Ir. Bambang S.", j: "Bendahara" },
    { n: "Ust. Ahmad Fauzi", j: "Bidang Dakwah" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-950 mb-20">Khidmat <span className="text-primary">Ummat.</span></h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {teams.map((t, i) => (
            <div key={i} className="group">
              <div className="aspect-[4/5] bg-zinc-100 rounded-[3.5rem] mb-6 overflow-hidden relative border-8 border-white shadow-xl group-hover:border-primary-subtle transition-all duration-500">
                 <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
                 <div className="w-full h-full bg-zinc-200"></div>
              </div>
              <h3 className="text-xl font-black text-zinc-950 tracking-tight">{t.n}</h3>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-2">{t.j}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}