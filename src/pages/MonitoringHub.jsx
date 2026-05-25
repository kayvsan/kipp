import React from 'react';
import { Users, Gavel, Vote, ShieldAlert, BarChart3, HelpCircle, CheckSquare } from 'lucide-react';

export default function MonitoringHub() {
  const stats = [
    { label: "Laporan Terverifikasi", value: "320+", color: "bg-blue-500" },
    { label: "Pelanggaran Administrasi", value: "145", color: "bg-amber-500" },
    { label: "Kasus Politik Uang", value: "98", color: "bg-red-500" },
    { label: "Relawan Aktif Tersebar", value: "5,400+", color: "bg-emerald-500" }
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
            Pemantauan & Pengawasan
          </h1>
          <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
            Mengawal kedaulatan demokrasi, meninjau rancangan kebijakan pemilu, serta menyajikan statistik laporan pelanggaran pemilu secara real-time.
          </p>
        </div>

        {/* Live Monitoring Statistics (Premium Dashboard Feel) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">{stat.label}</span>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</span>
                <span className={`w-2.5 h-2.5 rounded-full ${stat.color} animate-pulse`} />
              </div>
            </div>
          ))}
        </div>

        {/* Deep Dive Sections */}
        <div className="space-y-16">
          
          {/* Section 1: Pemantauan Demokrasi */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/2">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-6">
                <Users className="h-7 w-7" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mb-4">
                Pemantauan Demokrasi
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6">
                KIPP secara berkala menyusun Indeks Demokrasi Sipil untuk memetakan kebebasan berekspresi, kebebasan pers, dan kebebasan berkumpul di Indonesia. Kami berkolaborasi dengan jurnalis dan akademisi untuk merespons ancaman penurunan kualitas ruang sipil.
              </p>
              <ul className="space-y-3">
                {["Pengawasan kekerasan terhadap pers & pembungkaman suara sipil.", "Kajian indeks partisipasi warga negara dalam pembuatan kebijakan daerah.", "Penguatan advokasi perlindungan aktivis demokrasi."].map((pt, idx) => (
                  <li key={idx} className="flex items-center text-xs sm:text-sm text-slate-600 font-medium">
                    <CheckSquare className="h-4 w-4 text-purple-500 mr-2 shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Visual Indicator Democracy Index */}
            <div className="lg:w-1/2 w-full bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold text-slate-800">Indeks Kualitas Ruang Sipil 2024</span>
                <span className="text-xs bg-purple-100 text-purple-700 font-bold px-2.5 py-1 rounded-full">Kategori: Sedang</span>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-500">
                    <span>Kebebasan Berpendapat</span>
                    <span>68%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: '68%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-500">
                    <span>Kebebasan Berkumpul</span>
                    <span>72%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: '72%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-500">
                    <span>Akses Informasi Publik</span>
                    <span>55%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: '55%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Pemantauan Kebijakan */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/2 lg:order-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6">
                <Gavel className="h-7 w-7" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mb-4">
                Pemantauan Kebijakan
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6">
                Mengawasi proses pembuatan kebijakan kepemiluan dan regulasi politik (PKPU, Perbawaslu, UU Pemilu) agar tidak membatasi hak konstitusi publik dan tetap berpihak pada asas kedaulatan rakyat.
              </p>
              <ul className="space-y-3">
                {["Eksaminasi berkala draf rancangan peraturan KPU (PKPU).", "Mengajukan Judicial Review ke Mahkamah Konstitusi terkait aturan yang mencederai pemilu bersih.", "Mendorong transparansi dana kampanye melalui regulasi audit yang ketat."].map((pt, idx) => (
                  <li key={idx} className="flex items-center text-xs sm:text-sm text-slate-600 font-medium">
                    <CheckSquare className="h-4 w-4 text-emerald-500 mr-2 shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
            </div>

            {/* Observation Board Policy */}
            <div className="lg:w-1/2 w-full bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <span className="block text-sm font-bold text-slate-800 mb-4">Rekomendasi Kebijakan KIPP Terbaru</span>
              <div className="space-y-3.5">
                {[
                  { tag: "UU Pemilu", status: "Kritik", text: "Pembatasan hak pemilih di lapas harus ditiadakan demi inklusivitas." },
                  { tag: "PKPU Dana Kampanye", status: "Advokasi", text: "Kewajiban audit dana kampanye wajib mencakup e-wallet dan sumbangan digital." },
                  { tag: "Perbawaslu", status: "Riset", text: "Perlunya kejelasan hukum terkait sanksi politik uang di media sosial." }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200/50">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] bg-slate-100 text-slate-600 font-extrabold px-2 py-0.5 rounded uppercase">{item.tag}</span>
                      <span className="text-[10px] bg-emerald-50 text-emerald-600 font-extrabold px-2 py-0.5 rounded uppercase">{item.status}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-normal">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Pemantauan Pemilu */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/2">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 mb-6">
                <Vote className="h-7 w-7" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mb-4">
                Pemantauan Pemilu
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-6">
                Pilar pengawasan pemilu langsung KIPP. Mengerahkan jejaring relawan independen di tingkat TPS guna mengawasi logistik, mencatat pemungutan suara, mengantisipasi politik uang, serta mengawal rekapitulasi form C1.
              </p>
              <ul className="space-y-3">
                {["Penyelenggaraan Quick Count & Real Count paralel KIPP.", "Pelaporan kecurangan pemilu terpadu melalui aplikasi pelaporan warga KIPP.", "Pemetaan Indeks Kerawanan Pemilu (IKP) di daerah rawan sengketa."].map((pt, idx) => (
                  <li key={idx} className="flex items-center text-xs sm:text-sm text-slate-600 font-medium">
                    <CheckSquare className="h-4 w-4 text-orange-500 mr-2 shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
            </div>

            {/* Violation Alert Board */}
            <div className="lg:w-1/2 w-full bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
                <span className="text-sm font-bold text-slate-800 flex items-center"><ShieldAlert className="h-4.5 w-4.5 text-red-500 mr-1.5" /> Laporan Kecurangan Lapangan</span>
                <span className="text-xs text-red-500 font-extrabold uppercase animate-pulse">LIVE</span>
              </div>
              <div className="space-y-3">
                {[
                  { time: "10 Menit Lalu", desc: "Temuan selisih surat suara di TPS 12 Jatinegara, Jakarta Timur." },
                  { time: "1 Jam Lalu", desc: "Laporan politik uang (bagi-bagi sembako) di masa tenang, Sleman." },
                  { time: "3 Jam Lalu", desc: "Kotak suara tidak tersegel saat distribusi di pedalaman Kalimantan Barat." }
                ].map((log, idx) => (
                  <div key={idx} className="flex items-start text-xs border-b border-slate-200/50 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-slate-400 font-bold shrink-0 mr-4 w-20">{log.time}</span>
                    <span className="text-slate-600 leading-normal">{log.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
