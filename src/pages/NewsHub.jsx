import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Tag, Camera, X } from 'lucide-react';
import imgNews1 from '../assets/news-seminar.png';
import imgActivity1 from '../assets/activity-group.png';
import imgCareer1 from '../assets/career-laptop.png';
import imgHero from '../assets/hero-background.png';

// Shared mock database of news/activities
export const mockArticles = [
  {
    id: "1",
    category: "Berita",
    date: "20 Mei 2024",
    title: "Rilis Temuan KIPP: Dinamika Demokrasi di Tingkat Lokal",
    description: "Laporan riset berkala KIPP memotret dinamika dan tantangan kebebasan sipil serta pengawasan demokrasi di tingkat lokal menjelang Pilkada serentak.",
    image: imgNews1,
    content: "Jakarta, KIPP Indonesia — Komite Independen Pemantau Pemilu (KIPP) merilis hasil kajian berkala mengenai indeks demokrasi tingkat lokal. Berdasarkan pemantauan di 34 provinsi, terdapat beberapa indikator krusial yang menunjukkan fluktuasi indeks demokrasi terutama menjelang persiapan Pilkada Serentak. KIPP merekomendasikan perlunya penguatan kapasitas penyelenggara pemilu di tingkat daerah serta peningkatan partisipasi pengawasan dari unsur masyarakat sipil secara aktif demi meminimalisasi potensi kecurangan."
  },
  {
    id: "2",
    category: "Kegiatan",
    date: "18 Mei 2024",
    title: "Diskusi Publik KIPP: Partisipasi Masyarakat dalam Kebijakan",
    description: "Diskusi kolaboratif KIPP dengan koalisi masyarakat sipil guna merumuskan strategi pengawasan pemilu inklusif yang melibatkan kelompok marginal.",
    image: imgActivity1,
    content: "Yogyakarta, KIPP Indonesia — Bertempat di Balai Pertemuan Utama, KIPP Indonesia bekerja sama dengan berbagai organisasi kemasyarakatan menyelenggarakan diskusi meja bundar bertajuk 'Mengawal Hak Suara Kelompok Rentan dan Inklusivitas Pemilu'. Diskusi ini menghasilkan draf memorandum aksi bersama yang akan diserahkan kepada KPU dan Bawaslu sebagai masukan strategis demi menciptakan pemilu ramah disabilitas dan kaum marjinal."
  },
  {
    id: "3",
    category: "Berita",
    date: "10 Mei 2024",
    title: "KIPP Soroti Netralitas Aparatur Negara dalam Pilkada Serentak",
    description: "KIPP mendesak Bawaslu untuk bersikap tegas mengawasi potensi mobilisasi aparatur sipil negara demi menjaga kredibilitas pemilu daerah.",
    image: imgHero,
    content: "Jakarta, KIPP Indonesia — Menjelang kontestasi Pilkada Serentak, KIPP Indonesia menaruh perhatian serius pada isu netralitas ASN (Aparatur Sipil Negara). Sekjen KIPP menegaskan bahwa keterlibatan terselubung oknum aparat dalam mendukung paslon tertentu mencederai prinsip kesetaraan berkompetisi. KIPP meminta masyarakat turut aktif melaporkan segala bentuk pelanggaran netralitas aparat melalui portal pengaduan yang telah disediakan."
  },
  {
    id: "4",
    category: "Kegiatan",
    date: "05 Mei 2024",
    title: "Pelatihan Relawan Pemantau Pemilu KIPP Daerah Jawa Barat",
    description: "KIPP menyelenggarakan workshop teknis pemantauan untuk mempersiapkan 200 relawan lapangan yang berintegritas di Bandung.",
    image: imgCareer1,
    content: "Bandung, KIPP Indonesia — KIPP Jawa Barat sukses menyelenggarakan Pelatihan Teknis Metode Pemantauan Pemilu bagi ratusan pemuda-pemudi di wilayah Bandung Raya. Materi pelatihan difokuskan pada pemetaan titik rawan manipulasi suara, pelaporan menggunakan aplikasi mobile KIPP, serta protokol keselamatan pemantau di lapangan."
  }
];

export default function NewsHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('semua');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Gallery photos
  const galleryPhotos = [
    { title: "Sosialisasi Pemilih Pemula", image: imgNews1, desc: "KIPP memberikan edukasi politik ke sekolah menengah." },
    { title: "Konsolidasi Nasional Relawan", image: imgActivity1, desc: "Pertemuan nasional koordinator wilayah KIPP seluruh Indonesia." },
    { title: "Konferensi Pers Hasil Kajian", image: imgHero, desc: "Penyampaian temuan pemantauan pemilu legislatif kepada wartawan." },
    { title: "Diskusi Publik Bersama KPU", image: imgCareer1, desc: "Rapat dengar pendapat KIPP dan penyelenggara pemilu." },
    { title: "Riset Kebijakan Demokrasi", image: imgNews1, desc: "Fokus group diskusi penyusunan draf undang-undang pemilu." },
    { title: "Pemantauan TPS Hari Pemungutan", image: imgActivity1, desc: "Aksi lapangan relawan KIPP mencatat kertas suara." }
  ];

  // Filtering articles
  const filteredArticles = mockArticles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'semua') return matchesSearch;
    return art.category.toLowerCase() === activeTab && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-4 flex items-center justify-center gap-2">
            Informasi & Kegiatan
          </h1>
          <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
            Kumpulan rilis berita resmi, liputan agenda kegiatan lapangan, serta galeri foto aktivitas KIPP Indonesia.
          </p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-200 pb-6 mb-10">
          {/* Tabs */}
          <div className="flex space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 shrink-0">
            {['semua', 'berita', 'kegiatan', 'galeri'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold capitalize transition-all shrink-0 ${
                  activeTab === tab 
                    ? 'bg-kipp-blue text-white shadow-md shadow-kipp-blue/20' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/50'
                }`}
              >
                {tab === 'galeri' ? 'Galeri Foto' : tab}
              </button>
            ))}
          </div>

          {/* Search bar (only show if not on galeri tab) */}
          {activeTab !== 'galeri' && (
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Cari berita atau kegiatan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-kipp-blue text-sm text-slate-800"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          )}
        </div>

        {/* Content Section */}
        {activeTab === 'galeri' ? (
          /* Galeri Tab View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {galleryPhotos.map((photo, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedPhoto(photo)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img 
                    src={photo.image} 
                    alt={photo.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                      <Camera className="h-5 w-5" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-slate-800 group-hover:text-kipp-blue transition-colors">{photo.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{photo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Articles Hub View (Berita & Kegiatan) */
          <div>
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
                {filteredArticles.map((art) => (
                  <article 
                    key={art.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-100 transition-all duration-300 flex flex-col sm:flex-row h-auto sm:h-56 group"
                  >
                    {/* Thumbnail */}
                    <div className="w-full sm:w-48 h-48 sm:h-full shrink-0 overflow-hidden relative bg-slate-100">
                      <img 
                        src={art.image} 
                        alt={art.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-kipp-blue text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {art.category}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="p-6 flex flex-col justify-between flex-grow">
                      <div>
                        <div className="flex items-center text-slate-400 text-xs mb-2">
                          <Calendar className="h-3.5 w-3.5 mr-1" />
                          {art.date}
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-kipp-blue transition-colors mb-2">
                          {art.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                          {art.description}
                        </p>
                      </div>
                      
                      <div className="mt-4">
                        <Link 
                          to={`/informasi/${art.id}`}
                          className="text-xs font-extrabold text-kipp-blue hover:text-kipp-dark flex items-center"
                        >
                          Baca Selengkapnya
                          <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl shadow-inner">
                <p className="text-slate-400 font-medium">Tidak ada berita atau kegiatan yang sesuai kata kunci pencarian Anda.</p>
              </div>
            )}
          </div>
        )}

        {/* Lightbox Photo Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
            <button 
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
              <img 
                src={selectedPhoto.image} 
                alt={selectedPhoto.title} 
                className="max-w-full max-h-[70vh] rounded-xl object-contain shadow-2xl border border-white/10"
              />
              <div className="text-center mt-6 text-white max-w-xl">
                <h3 className="text-2xl font-bold">{selectedPhoto.title}</h3>
                <p className="text-slate-400 text-sm mt-2">{selectedPhoto.desc}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
