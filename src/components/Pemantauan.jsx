import React from 'react';
import { ArrowRight, Users, Gavel, Vote } from 'lucide-react';

export default function Pemantauan() {
  const categories = [
    {
      title: "Pemantauan Demokrasi",
      description: "Memantau kondisi demokrasi, kebebasan berekspresi, kebebasan pers, dan kebebasan berkumpul masyarakat sipil di Indonesia secara berkala.",
      icon: Users,
      iconBg: "bg-purple-100 text-purple-600",
      href: "#pemantauan"
    },
    {
      title: "Pemantauan Kebijakan",
      description: "Menganalisis regulasi dan kebijakan publik yang dikeluarkan pemerintah untuk memastikan keselarasan dengan asas keadilan sosial.",
      icon: Gavel,
      iconBg: "bg-emerald-100 text-emerald-600",
      href: "#pemantauan"
    },
    {
      title: "Pemantauan Pemilu",
      description: "Mengawal setiap tahapan pemilu (sejak persiapan hingga rekapitulasi) untuk menjamin pelaksanaan pemilu yang bebas, jujur, dan berintegritas.",
      icon: Vote,
      iconBg: "bg-orange-100 text-orange-600",
      href: "#pemantauan"
    }
  ];

  return (
    <section id="pemantauan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Section Header */}
      <div className="flex items-end justify-between mb-12 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Pemantauan
          </h2>
          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Fokus kerja KIPP dalam mengawal keadilan demokrasi, hukum, dan suara rakyat
          </p>
        </div>
        <a 
          href="#pemantauan" 
          className="inline-flex items-center text-sm sm:text-base font-bold text-kipp-blue hover:text-kipp-dark transition-colors shrink-0 group"
        >
          Lihat Semua
          <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>

      {/* 3-Column Wide Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 flex items-start space-x-6 group hover:-translate-y-1.5"
            >
              {/* Circular Icon Container */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${cat.iconBg}`}>
                <Icon className="h-7 w-7" />
              </div>
              
              {/* Text Info & Link */}
              <div className="flex-grow flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 transition-colors duration-200 group-hover:text-kipp-blue">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4">
                    {cat.description}
                  </p>
                </div>
                
                <a 
                  href={cat.href}
                  className="inline-flex items-center text-sm font-bold text-kipp-blue group-hover:text-kipp-dark transition-colors mt-auto"
                >
                  Selengkapnya
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
