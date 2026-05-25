import React from 'react';
import { Users, Clock, Target, Network, ArrowRight } from 'lucide-react';

export default function Features() {
  const cards = [
    {
      title: "Profil",
      description: "Mengenal lebih dekat lembaga kami, keanggotaan, dan nilai-nilai independensi yang kami pegang teguh.",
      icon: Users,
      color: "text-kipp-blue bg-blue-50 border-kipp-blue/20",
      href: "#profil"
    },
    {
      title: "Sejarah",
      description: "Perjalanan lembaga KIPP sejak berdiri tahun 1996 dalam mengawal transisi demokrasi dan pemilu di Indonesia.",
      icon: Clock,
      color: "text-amber-600 bg-amber-50 border-amber-200",
      href: "#profil"
    },
    {
      title: "Visi & Misi",
      description: "Komitmen perjuangan dan arah strategis kami untuk mewujudkan tata kelola pemilu yang berkeadilan di masa depan.",
      icon: Target,
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      href: "#profil"
    },
    {
      title: "Organisasi",
      description: "Struktur kepengurusan kolektif dan jejaring kepengurusan daerah di seluruh wilayah Republik Indonesia.",
      icon: Network,
      color: "text-purple-600 bg-purple-50 border-purple-200",
      href: "#profil"
    }
  ];

  return (
    <section id="profil" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 md:-mt-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl border border-slate-100 hover:border-kipp-blue/20 transition-all duration-300 group flex flex-col justify-between transform hover:-translate-y-2 h-64"
            >
              <div>
                {/* Icon Container */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 transition-transform duration-300 group-hover:scale-110 ${card.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                
                {/* Text Content */}
                <h3 className="text-xl font-bold text-slate-800 mb-2 transition-colors duration-200 group-hover:text-kipp-blue">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                  {card.description}
                </p>
              </div>

              {/* Link Action */}
              <div className="mt-4">
                <a 
                  href={card.href}
                  className="inline-flex items-center text-sm font-bold text-kipp-blue group-hover:text-kipp-dark transition-colors"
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
