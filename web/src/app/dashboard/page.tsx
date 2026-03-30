// Pastikan ada 'use client' jika di dalamnya nanti ada tombol atau state
'use client' 

// Nama fungsi HARUS diawali huruf Kapital (DashboardPage)
export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800">
                    Selamat Datang di Sistem Masjid
                </h2>
                <p className="text-gray-500 mt-1">
                    Kelola data jamaah, kas, dan kegiatan masjid dalam satu tempat.
                </p>
            </div>

            {/* Grid Statistik Ringkas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
                    <p className="text-sm text-emerald-600 font-medium">Total Kas</p>
                    <p className="text-3xl font-bold text-emerald-900">Rp 12.500.000</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                    <p className="text-sm text-blue-600 font-medium">Kegiatan Minggu Ini</p>
                    <p className="text-3xl font-bold text-blue-900">4 Acara</p>
                </div>
                <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                    <p className="text-sm text-orange-600 font-medium">Petugas Jumat</p>
                    <p className="text-lg font-bold text-orange-900">Ust. Abdullah</p>
                </div>
            </div>
        </div>
    )
}