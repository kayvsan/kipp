import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import bg1 from '../assets/hero-background.png';
import bg2 from '../assets/activity-group.png';
import bg3 from '../assets/news-seminar.png';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Dimanapun, Kapanpun dan Bagaimanapun Kami Tetap Memantau",
      subtitle: "Kami berkomitmen untuk memperkuat demokrasi, mendorong kebijakan publik yang adil, serta mewujudkan pemilu yang bebas, jujur, dan berintegritas.",
      image: bg1,
      btn1Text: "Tentang Kami",
      btn1Href: "#tentang",
      btn2Text: "Lihat Publikasi",
      btn2Href: "#publikasi"
    },
    {
      title: "Pemantauan Pemilu Independen Seluruh Indonesia",
      subtitle: "Mengawal kedaulatan rakyat melalui jaringan relawan pemantau yang tersebar luas, mandiri, dan berdedikasi tinggi di setiap tingkatan.",
      image: bg2,
      btn1Text: "Gabung Relawan",
      btn1Href: "#hubungi",
      btn2Text: "Hasil Pemantauan",
      btn2Href: "#pemantauan"
    },
    {
      title: "Kemitraan untuk Indonesia yang Lebih Demokratis",
      subtitle: "Membuka ruang diskusi, riset kebijakan publik, serta mengedukasi warga negara untuk berpartisipasi aktif dalam pengambilan keputusan.",
      image: bg3,
      btn1Text: "Ikuti Diskusi",
      btn1Href: "#informasi",
      btn2Text: "Unduh Laporan",
      btn2Href: "#publikasi"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 7000);
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section id="beranda" className="relative w-full h-[650px] md:h-[750px] overflow-hidden bg-slate-900 mt-20">
      
      {/* Slides Wrapper */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image with Dark Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out scale-105"
              style={{ 
                backgroundImage: `url(${slide.image})`,
                transform: index === currentSlide ? 'scale(1)' : 'scale(1.05)'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-kipp-dark/90 via-kipp-dark/70 to-transparent md:bg-black/50" />

            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-3xl text-left md:text-center md:mx-auto">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    {slide.title}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-light mb-8 max-w-2xl md:mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
                    {slide.subtitle}
                  </p>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 md:justify-center animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300">
                    <a
                      href={slide.btn1Href}
                      className="px-6 py-3 rounded-lg bg-kipp-blue hover:bg-kipp-dark text-white font-bold transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-kipp-blue/20 hover:shadow-kipp-blue/45"
                    >
                      {slide.btn1Text}
                    </a>
                    <a
                      href={slide.btn2Href}
                      className="px-6 py-3 rounded-lg bg-transparent hover:bg-white/10 text-white font-bold border border-white/60 hover:border-white transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      {slide.btn2Text}
                    </a>
                  </div>

                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/25 text-white/80 hover:text-white hover:bg-black/50 transition-all duration-200"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/25 text-white/80 hover:text-white hover:bg-black/50 transition-all duration-200"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Bullet Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'w-8 bg-white' : 'w-2.5 bg-white/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}
