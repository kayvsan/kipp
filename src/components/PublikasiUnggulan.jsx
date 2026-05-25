import React from 'react';
import { ArrowRight, FileText, MessageSquare, BookOpen, Layers, BarChart2 } from 'lucide-react';

export default function PublikasiUnggulan() {
  const categories = [
    {
      title: "Siaran Pers",
      description: "Rilis resmi tentang temuan, sikap, dan pernyataan lembaga KIPP terhadap isu kepemiluan nasional.",
      icon: FileText,
      color: "text-emerald-500 bg-emerald-50 border-emerald-100 hover:border-emerald-300",
      iconBg: "bg-emerald-500/10 text-emerald-600",
      href: "#publikasi"
    },
    {
      title: "Perspektif",
      description: "Opini, artikel ilmiah populer, dan analisis isu terkini terkait demokrasi dari para pemikir dan ahli.",
      icon: MessageSquare,
      color: "text-purple-500 bg-purple-50 border-purple-100 hover:border-purple-300",
      iconBg: "bg-purple-500/10 text-purple-600",
      href: "#publikasi"
    },
    {
      title: "Buku",
      description: "Koleksi buku terbitan KIPP yang membahas sejarah pemilu, panduan taktis, dan reformasi hukum pemilu.",
      icon: BookOpen,
      color: "text-orange-500 bg-orange-50 border-orange-100 hover:border-orange-300",
      iconBg: "bg-orange-500/10 text-orange-600",
      href: "#publikasi"
    },
    {
      title: "Modul",
      description: "Materi pembelajaran pemilu, modul pelatihan pemantau, dan panduan praktis pemilu bersih untuk masyarakat.",
      icon: Layers,
      color: "text-teal-500 bg-teal-50 border-teal-100 hover:border-teal-300",
      iconBg: "bg-teal-500/10 text-teal-600",
      href: "#publikasi"
    },
    {
      title: "Laporan",
      description: "Laporan hasil pemantauan pemilu berkala, kajian hukum, dan studi riset mendalam tentang pemilu berintegritas.",
      icon: BarChart2,
      color: "text-red-500 bg-red-50 border-red-100 hover:border-red-300",
      iconBg: "bg-red-500/10 text-red-600",
      href: "#publikasi"
    }
  ];

  return (
    <section id="publikasi" className="bg-slate-50 py-20 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12 border-b border-slate-200/60 pb-5">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              Publikasi Unggulan
            </h2>
            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Kajian, buku, rilis berita resmi, dan materi edukasi yang diproduksi secara independen
            </p>
          </div>
          <a 
            href="#publikasi" 
            className="inline-flex items-center text-sm sm:text-base font-bold text-kipp-blue hover:text-kipp-dark transition-colors shrink-0 group"
          >
            Lihat Semua
            <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* 5-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-slate-100 transition-all duration-300 flex flex-col justify-between h-80 group hover:-translate-y-1.5"
              >
                <div>
                  {/* Icon Container with dynamic branding colors */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${cat.iconBg}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-lg font-extrabold text-slate-800 mb-3 group-hover:text-kipp-blue transition-colors duration-200">
                    {cat.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-4">
                    {cat.description}
                  </p>
                </div>

                {/* Footer Selengkapnya Link */}
                <div className="mt-6 border-t border-slate-50 pt-4">
                  <a 
                    href={cat.href}
                    className="inline-flex items-center text-xs font-bold text-kipp-blue group-hover:text-kipp-dark transition-colors"
                  >
                    Selengkapnya
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
