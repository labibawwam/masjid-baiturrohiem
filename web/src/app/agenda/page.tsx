import Navbar from "@/components/layout/Navbar";

export default function AgendaPage() {
  const agendas = [
    { tgl: "30", bln: "MAR", title: "Kajian Riyadhus Shalihin", desc: "Kajian rutin ba'da Maghrib di ruang utama.", type: "Rutin" },
    { tgl: "02", bln: "APR", title: "Iftikaf & Buka Bersama", desc: "Persiapan akhir Ramadhan di Sribit Lor.", type: "Event" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-zinc-950 mb-16">Agenda <span className="text-primary">Dakwah.</span></h1>
        <div className="space-y-6">
          {agendas.map((a, i) => (
            <div key={i} className="group flex gap-8 p-8 bg-zinc-50 rounded-[3rem] border border-transparent hover:border-primary/20 hover:bg-white transition-all shadow-sm">
              <div className="w-20 h-20 bg-zinc-950 text-accent rounded-[2rem] flex flex-col items-center justify-center shadow-lg group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                <span className="text-2xl font-black leading-none">{a.tgl}</span>
                <span className="text-[10px] font-black uppercase tracking-widest mt-1">{a.bln}</span>
              </div>
              <div>
                <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] bg-primary-subtle px-3 py-1 rounded-full">{a.type}</span>
                <h3 className="text-2xl font-black text-zinc-900 mt-3 tracking-tight group-hover:text-primary transition-colors">{a.title}</h3>
                <p className="text-zinc-500 font-medium mt-1">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}