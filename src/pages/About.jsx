import React, { useState } from 'react';
import { Calendar, Eye, Target, Award, Shield, User, Landmark, Bookmark } from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState('sejarah');

  const sekjenTimeline = [
    { name: "Mulyana Wira Kusumah", status: "Sekjen Pertama" },
    { name: "Standarkiaa Latief", status: "Mantan Sekjen" },
    { name: "Ray Rangkuti", status: "Mantan Sekjen" },
    { name: "Muhtar Sindang", status: "Mantan Sekjen" },
    { name: "Kaka Suminta", status: "Mantan Sekjen" },
    { name: "Brahma Aryana", status: "Sekjen Saat Ini" }
  ];

  const missions = [
    "Memantau setiap tahapan pemilu secara independen, objektif, dan non-partisan.",
    "Mendorong partisipasi aktif masyarakat sipil dalam pengawasan pemilu dan kebijakan publik.",
    "Melakukan kajian kritis, riset kebijakan pemilu, dan advokasi hukum pemilu yang demokratis.",
    "Meningkatkan literasi politik masyarakat melalui program pendidikan pemilih yang inklusif.",
    "Membangun kerja sama strategis dengan lembaga pemangku kepentingan pemilu di tingkat nasional maupun internasional."
  ];

  const orgStructure = [
    { role: "Dewan Pengawas", name: "Prof. Dr. Gunawan Wibisono", desc: "Mengarahkan kebijakan strategis lembaga." },
    { role: "Sekretaris Jenderal", name: "Brahma Aryana", desc: "Memimpin jalannya operasional organisasi secara nasional." },
    { role: "Divisi Pemantauan Pemilu", name: "Andi Saputra, M.Si.", desc: "Mengoordinasikan relawan dan pemantauan di lapangan." },
    { role: "Divisi Kajian & Kebijakan", name: "Dr. Ratih Herawati", desc: "Bertanggung jawab atas riset, jurnal, dan rilis perspektif." },
    { role: "Divisi Humas & Kemitraan", name: "Siti Rahma, S.I.Kom.", desc: "Mengelola relasi media, website, dan kerja sama luar." }
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
            Tentang KIPP
          </h1>
          <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
            Komite Independen Pemantau Pemilu (KIPP) adalah pelopor gerakan pemantauan pemilu independen di Indonesia yang berkomitmen mengawal suara rakyat sejak tahun 1996.
          </p>
        </div>

        {/* Custom Tabs Navigation */}
        <div className="flex justify-center border-b border-slate-200 mb-12">
          <div className="flex space-x-8">
            {['sejarah', 'visi-misi', 'organisasi'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-base font-bold capitalize transition-all relative ${
                  activeTab === tab 
                    ? 'text-kipp-blue' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab === 'visi-misi' ? 'Visi & Misi' : tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-kipp-blue animate-in fade-in duration-200" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="transition-all duration-300">
          
          {/* Sejarah Tab */}
          {activeTab === 'sejarah' && (
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-in fade-in duration-300">
              
              {/* Left Column: Full narrative history */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm space-y-6">
                
                <div>
                  <span className="inline-block px-3 py-1 bg-red-50 text-red-600 text-[10px] font-extrabold uppercase rounded-full mb-3 tracking-wider">
                    Lahir di Era Otoriter
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-800 mb-4 leading-tight">
                    Mengawal Demokrasi Sejak 1996
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                    Komite Independen Pemantau Pemilu (KIPP) Indonesia dideklarasikan pada <strong>15 Maret 1996</strong> di tengah kondisi dan situasi politik yang represif pada rezim otoriter orde baru. Dibentuk oleh lebih dari 30 Lembaga Swadaya Masyarakat (LSM), Jurnalis, Aktivis Gerakan, Akademisi, Cendekiawan, Budayawan, Mahasiswa, Organisasi Massa, Organisasi Pemuda, Kelompok Profesi, Keagamaan dan Kaum Buruh yang menjadikan KIPP sebagai organisasi pemantau pemilu pertama di Indonesia.
                  </p>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Di tengah tekanan rezim otoritarian Orde Baru tersebut, generasi awal para pendiri memposisikan KIPP sebagai garda depan gerakan demokrasi dan berhasil menegakkan citra sebagai organisasi pemantau pemilu pertama di Indonesia dengan melakukan monitoring dan evaluasi kritis terhadap penyelenggaraan pemilu pada tahun 1997.
                  </p>
                </div>

                {/* Editorial Block: Goenawan Mohamad */}
                <div className="bg-slate-50 rounded-2xl p-6 border-l-4 border-kipp-blue my-6">
                  <h4 className="font-bold text-slate-800 text-base mb-2">Goenawan Mohamad & Struktur Organisasi KIPP</h4>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-3">
                    Kala itu, KIPP dipimpin oleh seorang jurnalis kawakan sekaligus pendiri dan editor majalah Tempo, yakni <strong>Goenawan Soesatyo Mohamad</strong> sebagai Ketua Umum KIPP. Namun, dikarenakan begitu kuatnya tekanan terhadap perimbangan multikultural KIPP, Goenawan hanya beberapa bulan saja memimpin KIPP.
                  </p>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Setelah terjadi perubahan organisasi, KIPP tidak lagi mengenal ketua umum. Hal ini mencatat sejarah Goenawan Mohamad sebagai ketua umum pertama dan terakhir KIPP. Sejak saat itu, nakhoda KIPP Indonesia adalah <strong>Sekretaris Jenderal (Sekjen)</strong> sebagai perwujudan organisasi kolektif setara seperti Perserikatan Bangsa-Bangsa, di mana seluruh keterwakilan pendiri difasilitasi oleh seorang sekjen.
                  </p>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-3 border-t border-slate-200/60 pt-3">
                    Sekjen pertama KIPP Indonesia adalah <strong>Mulyana Wira Kusumah</strong>. Kemudian secara berturut dilanjutkan oleh Standarkiaa Latief, Ray Rangkuti, Muhtar Sindang, Kaka Suminta, dan saat ini Brahma Aryana.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">Dari Reformasi Hingga Masa Depan</h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                    Sepak terjang gerakan KIPP ditunjukkan dengan meneguhkan perannya sebagai Organisasi Pemilu Nasional dengan melakukan pemantauan pemilu pertama di era reformasi tahun 1999. Selanjutnya, sekalipun dengan sumber daya yang amat terbatas, para aktivis KIPP Indonesia dengan dukungan para tunas baru di jajaran kepengurusan mempertahankan eksistensi, jati diri, dan peran organisasi dengan memantau pemilu dan pilkada.
                  </p>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    KIPP telah bertahan mengawal pemilu dan demokrasi selama hampir 30 tahun. Konsolidasi dan sistem demokrasi Indonesia saat ini sudah kian mapan, namun belum dirasakan dampak manfaatnya kepada kehidupan rakyat kecil. Oleh karena itu, tugas panjang masih menanti di depan.
                  </p>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4 font-semibold text-slate-700 italic border-t border-slate-100 pt-4">
                    "Bukan saja terbatas untuk terus memantau dan ikut membangun sistem politik demokrasi di Indonesia. Lebih jauh dari itu, peran dan kiprah KIPP turut merumuskan kembali relevansi sistem demokrasi yang sedang berjalan dengan manfaatnya kepada kehidupan rakyat banyak. Peran tersebut bisa diisi dengan menjadi aktor politik untuk memonitoring, menggugat, mengkaji, memberikan langkah solutif terhadap berbagai kebijakan dan ikut membangun arah baru demokrasi konstitusional."
                  </p>
                </div>

              </div>

              {/* Right Column: Sekjen Timeline List */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-extrabold text-slate-800 mb-6 flex items-center gap-2 pb-4 border-b border-slate-100">
                  <Landmark className="h-5 w-5 text-kipp-blue" />
                  Silsilah Kepemimpinan KIPP
                </h3>
                <div className="relative border-l border-slate-200 pl-4 space-y-6">
                  
                  {/* First Ketum Indicator */}
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-white ring-4 ring-amber-100" />
                    <span className="block text-[10px] font-extrabold uppercase text-amber-600">Ketua Umum Pertama & Terakhir</span>
                    <span className="block font-bold text-slate-800 text-sm sm:text-base">Goenawan Soesatyo Mohamad</span>
                  </div>

                  {/* Sekjen timeline map */}
                  {sekjenTimeline.map((sj, idx) => (
                    <div key={idx} className="relative">
                      {/* Highlight current Sekjen with different color */}
                      <div className={`absolute -left-[21px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white ring-4 ${
                        idx === sekjenTimeline.length - 1 
                          ? 'bg-kipp-blue ring-blue-100' 
                          : 'bg-slate-400 ring-slate-100'
                      }`} />
                      <span className={`block text-[10px] font-extrabold uppercase ${
                        idx === sekjenTimeline.length - 1 ? 'text-kipp-blue' : 'text-slate-400'
                      }`}>{sj.status}</span>
                      <span className={`block font-bold text-sm sm:text-base ${
                        idx === sekjenTimeline.length - 1 ? 'text-kipp-blue text-base' : 'text-slate-800'
                      }`}>{sj.name}</span>
                    </div>
                  ))}

                </div>
              </div>

            </div>
          )}

          {/* Visi & Misi Tab */}
          {activeTab === 'visi-misi' && (
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 animate-in fade-in duration-300">
              {/* Visi */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-kipp-blue mb-6">
                  <Eye className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-800 mb-4">Visi KIPP</h3>
                <p className="text-slate-600 leading-relaxed">
                  "Terwujudnya tata kelola pemilu yang demokratis, jujur, adil, transparan, akuntabel, dan partisipatif demi tegaknya kedaulatan rakyat Indonesia."
                </p>
              </div>

              {/* Misi */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center space-x-4 mb-6 border-b border-slate-100 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-800">Misi KIPP</h3>
                </div>
                <ul className="space-y-4">
                  {missions.map((misi, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-slate-600 text-sm leading-relaxed">{misi}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Struktur Organisasi Tab */}
          {activeTab === 'organisasi' && (
            <div className="max-w-5xl mx-auto animate-in fade-in duration-300">
              
              {/* Leader card center */}
              <div className="flex justify-center mb-12">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-w-sm w-full text-center relative hover:border-kipp-blue/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-blue-100 mx-auto flex items-center justify-center text-kipp-blue mb-4">
                    <User className="h-8 w-8" />
                  </div>
                  <span className="inline-block px-3 py-1 bg-kipp-blue/10 text-kipp-blue text-xs font-bold rounded-full mb-2">
                    {orgStructure[1].role}
                  </span>
                  <h4 className="text-lg font-bold text-slate-800 mb-1">{orgStructure[1].name}</h4>
                  <p className="text-slate-400 text-xs">{orgStructure[1].desc}</p>
                </div>
              </div>

              {/* Grid other structure */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[orgStructure[0], orgStructure[2], orgStructure[3], orgStructure[4]].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-kipp-blue/20 hover:shadow-md transition-all duration-300 text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-slate-500 mb-4">
                      <User className="h-6 w-6" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-2">
                      {item.role}
                    </span>
                    <h4 className="text-base font-bold text-slate-800 mb-1 line-clamp-1">{item.name}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
