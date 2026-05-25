import React from 'react';
import { Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section id="hubungi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-gradient-to-r from-kipp-blue to-kipp-accent rounded-3xl p-8 md:p-12 shadow-lg shadow-kipp-blue/15 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side Info */}
        <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-6 max-w-3xl">
          
          {/* Circular Mail Icon */}
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 shrink-0 animate-pulse-subtle">
            <Mail className="h-8 w-8 text-white" />
          </div>
          
          {/* Headline Copy */}
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
              Mari berkolaborasi untuk Indonesia yang lebih baik
            </h2>
            <p className="text-sm md:text-base text-blue-100 font-light leading-relaxed max-w-xl">
              Dukung kerja-kerja kami dalam mendorong demokrasi, kebijakan publik yang berkeadilan, dan pemilu yang berintegritas.
            </p>
          </div>

        </div>

        {/* Right Side Action Button */}
        <div className="shrink-0 w-full md:w-auto">
          <a
            href="mailto:info@kipp.or.id"
            className="block text-center w-full md:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-kipp-blue hover:text-kipp-dark font-extrabold shadow-lg shadow-black/10 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Hubungi Kami
          </a>
        </div>

      </div>
    </section>
  );
}
