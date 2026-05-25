import React, { useState } from 'react';
import { Search, Download, FileText, BookOpen, Layers, MessageSquare, BookOpenText, BarChart2, CheckCircle2 } from 'lucide-react';

export default function PublicationsHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('semua');
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadSuccess, setDownloadSuccess] = useState(null);

  const documents = [
    {
      id: "doc-1",
      type: "siaran pers",
      title: "Pernyataan Sikap KIPP Terkait Penyelenggaraan Kampanye Pilkada",
      description: "Analisis regulasi kampanye dan evaluasi kepatuhan paslon serta netralitas penyelenggara pemilu daerah.",
      fileSize: "1.2 MB",
      fileType: "PDF",
      pages: "8 Halaman",
      icon: FileText,
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      id: "doc-2",
      type: "perspektif",
      title: "Opini: Tantangan Integritas Pemilu di Era Kampanye Digital",
      description: "Kajian kritis mengenai penyebaran disinformasi pemilu di media sosial dan dampaknya terhadap keputusan pemilih.",
      fileSize: "950 KB",
      fileType: "PDF",
      pages: "12 Halaman",
      icon: MessageSquare,
      color: "text-purple-600 bg-purple-50"
    },
    {
      id: "doc-3",
      type: "buletin",
      title: "Buletin KIPP Edisi Mei 2024: Kawal Kedaulatan Rakyat",
      description: "Kumpulan artikel, kabar daerah, dan laporan singkat aktivitas pemantau KIPP di berbagai provinsi Indonesia.",
      fileSize: "3.5 MB",
      fileType: "PDF",
      pages: "32 Halaman",
      icon: BookOpenText,
      color: "text-cyan-600 bg-cyan-50"
    },
    {
      id: "doc-4",
      type: "buku",
      title: "Buku Panduan: Sejarah Pemilu dan Metodologi Pemantauan KIPP",
      description: "Buku panduan utama KIPP yang memaparkan rekam jejak kepemiluan Indonesia serta kaidah pemantauan lapangan.",
      fileSize: "8.4 MB",
      fileType: "PDF",
      pages: "180 Halaman",
      icon: BookOpen,
      color: "text-orange-600 bg-orange-50"
    },
    {
      id: "doc-5",
      type: "modul",
      title: "Modul Pelatihan Pemantau Pemilu untuk Relawan Muda",
      description: "Bahan ajar praktis untuk mempersiapkan relawan pemilu dalam mencatat pelanggaran di tempat pemungutan suara (TPS).",
      fileSize: "2.1 MB",
      fileType: "PDF",
      pages: "45 Halaman",
      icon: Layers,
      color: "text-teal-600 bg-teal-50"
    },
    {
      id: "doc-6",
      type: "laporan",
      title: "Laporan Riset Evaluasi Hasil Pemantauan Pemilu Legislatif 2024",
      description: "Laporan komprehensif berisi kompilasi temuan pelanggaran administrasi, sengketa, dan perolehan suara secara nasional.",
      fileSize: "5.6 MB",
      fileType: "PDF",
      pages: "96 Halaman",
      icon: BarChart2,
      color: "text-red-600 bg-red-50"
    }
  ];

  // Handle Download Simulation
  const handleDownload = (id, title) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadSuccess(title);
      setTimeout(() => {
        setDownloadSuccess(null);
      }, 4000);
    }, 2000);
  };

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === 'semua') return matchesSearch;
    return doc.type === activeFilter && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
            Pusat Publikasi & Riset
          </h1>
          <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
            Unduh buku panduan, buletin rutin, modul relawan, serta laporan riset hasil pemantauan pemilu secara gratis.
          </p>
        </div>

        {/* Global Download Notification */}
        {downloadSuccess && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white rounded-2xl p-4 shadow-2xl flex items-center space-x-3 animate-in slide-in-from-bottom-5 duration-300 max-w-md">
            <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
            <div>
              <p className="text-sm font-bold">Unduhan Berhasil</p>
              <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">"{downloadSuccess}" telah disimpan.</p>
            </div>
          </div>
        )}

        {/* Controls: Tabs & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-200 pb-6 mb-10">
          
          {/* Tabs Filter */}
          <div className="flex space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 shrink-0">
            {['semua', 'siaran pers', 'perspektif', 'buletin', 'buku', 'modul', 'laporan'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all shrink-0 ${
                  activeFilter === filter 
                    ? 'bg-kipp-blue text-white shadow-md shadow-kipp-blue/20' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Cari publikasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-kipp-blue text-sm text-slate-800"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>

        </div>

        {/* Documents Grid */}
        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
            {filteredDocs.map((doc) => {
              const Icon = doc.icon;
              return (
                <div 
                  key={doc.id}
                  className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${doc.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider">
                        {doc.type}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-extrabold text-slate-800 mb-2 leading-snug line-clamp-2 group-hover:text-kipp-blue transition-colors">
                      {doc.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-6">
                      {doc.description}
                    </p>
                  </div>

                  {/* Metadata and Download Action */}
                  <div className="border-t border-slate-50 pt-4 flex items-center justify-between">
                    {/* Details */}
                    <div className="text-[11px] text-slate-400 font-medium">
                      <span>{doc.fileType}</span>
                      <span className="mx-1.5">•</span>
                      <span>{doc.fileSize}</span>
                      <span className="mx-1.5">•</span>
                      <span>{doc.pages}</span>
                    </div>

                    {/* Download trigger */}
                    <button
                      onClick={() => handleDownload(doc.id, doc.title)}
                      disabled={downloadingId === doc.id}
                      className={`inline-flex items-center text-xs font-extrabold px-3 py-2 rounded-lg transition-all ${
                        downloadingId === doc.id 
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                          : 'bg-blue-50 text-kipp-blue hover:bg-kipp-blue hover:text-white'
                      }`}
                    >
                      {downloadingId === doc.id ? (
                        <span className="animate-spin mr-1.5 h-3.5 w-3.5 border-2 border-kipp-blue border-t-transparent rounded-full" />
                      ) : (
                        <Download className="mr-1.5 h-3.5 w-3.5" />
                      )}
                      {downloadingId === doc.id ? 'Loading...' : 'Unduh'}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl shadow-inner">
            <p className="text-slate-400 font-medium">Dokumen publikasi tidak ditemukan.</p>
          </div>
        )}

      </div>
    </div>
  );
}
