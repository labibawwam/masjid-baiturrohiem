import Navbar from "@/components/layout/Navbar";

export default function GaleriPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-950 mb-20">Lensa <span className="text-primary">Masjid.</span></h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="aspect-square bg-zinc-50 rounded-[3rem] border border-zinc-100 overflow-hidden hover:scale-[1.03] hover:border-primary/20 transition-all duration-500 flex items-center justify-center text-zinc-300 font-black text-[10px] tracking-widest uppercase">
               Foto {i}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}