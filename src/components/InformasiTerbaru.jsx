import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import imgNews from '../assets/news-seminar.png';
import imgActivity from '../assets/activity-group.png';
import imgCareer from '../assets/career-laptop.png';

export default function InformasiTerbaru() {
  const newsItems = [
    {
      category: "Berita",
      date: "20 Mei 2024",
      title: "Rilis Temuan: Dinamika Demokrasi di Tingkat Lokal",
      description: "Laporan riset berkala KIPP memotret dinamika dan tantangan kebebasan sipil serta pengawasan demokrasi di tingkat lokal menjelang Pilkada serentak.",
      image: imgNews,
      linkText: "Baca Selengkapnya",
      href: "#informasi"
    },
    {
      category: "Kegiatan",
      date: "18 Mei 2024",
      title: "Diskusi Publik: Partisipasi Masyarakat dalam Kebijakan",
      description: "Diskusi kolaboratif KIPP dengan koalisi masyarakat sipil guna merumuskan strategi pengawasan pemilu inklusif yang melibatkan kelompok marginal.",
      image: imgActivity,
      linkText: "Baca Selengkapnya",
      href: "#informasi"
    },
    {
      category: "Karier",
      date: "15 Mei 2024",
      title: "Dibuka Lowongan: Staf Program Penelitian & Analisis",
      description: "KIPP membuka kesempatan bagi peneliti muda berdedikasi untuk bergabung mengawal program riset tata kelola pemilu dan demokrasi.",
      image: imgCareer,
      linkText: "Lihat Detail",
      href: "#informasi"
    }
  ];

  return (
    <section id="informasi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-10">
      
      {/* Section Header */}
      <div className="flex items-end justify-between mb-10 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Informasi Terbaru
          </h2>
          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Kabar terkini seputar pemilu, aktivitas pemantauan, dan peluang karir di KIPP
          </p>
        </div>
        <a 
          href="#informasi" 
          className="inline-flex items-center text-sm sm:text-base font-bold text-kipp-blue hover:text-kipp-dark transition-colors shrink-0 group"
        >
          Lihat Semua
          <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsItems.map((item, idx) => (
          <article 
            key={idx}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 hover:border-slate-200/60 transition-all duration-300 group flex flex-col h-full"
          >
            {/* Image Container */}
            <div className="relative h-56 overflow-hidden bg-slate-100 shrink-0">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Blur category tag inside image */}
              <div className="absolute top-4 left-4 bg-kipp-blue/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                {item.category}
              </div>
            </div>

            {/* Body Content */}
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                {/* Date */}
                <div className="flex items-center text-slate-400 text-xs mb-3">
                  <Calendar className="h-4 w-4 mr-1.5" />
                  {item.date}
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-slate-800 line-clamp-2 mb-3 leading-snug group-hover:text-kipp-blue transition-colors duration-200">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-6">
                  {item.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-auto">
                <a 
                  href={item.href}
                  className="inline-flex items-center text-sm font-bold text-kipp-blue group-hover:text-kipp-dark transition-colors"
                >
                  {item.linkText}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}
