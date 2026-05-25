import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, Share2 } from 'lucide-react';
import { mockArticles } from './NewsHub';

export default function NewsDetail() {
  const { id } = useParams();
  
  // Find the selected article
  const article = mockArticles.find(art => art.id === id);

  if (!article) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-800">Artikel tidak ditemukan</h2>
        <Link to="/informasi" className="mt-4 text-kipp-blue hover:underline flex items-center">
          <ArrowLeft className="h-4 w-4 mr-1.5" /> Kembali ke Informasi
        </Link>
      </div>
    );
  }

  // Get related articles (excluding the current one)
  const related = mockArticles.filter(art => art.id !== id).slice(0, 2);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back */}
        <Link 
          to="/informasi" 
          className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-kipp-blue transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
          Kembali ke Informasi
        </Link>

        {/* Article Container */}
        <article className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-10 overflow-hidden">
          
          {/* Category & Date */}
          <div className="flex items-center space-x-4 mb-4">
            <span className="bg-kipp-blue/10 text-kipp-blue text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {article.category}
            </span>
            <div className="flex items-center text-slate-400 text-xs sm:text-sm">
              <Calendar className="h-4 w-4 mr-1.5" />
              {article.date}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight mb-8">
            {article.title}
          </h1>

          {/* Featured Image */}
          <div className="h-64 sm:h-[400px] rounded-2xl overflow-hidden bg-slate-100 mb-8 shadow-sm">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content (Prose style) */}
          <div className="text-slate-600 leading-relaxed text-base sm:text-lg space-y-6 font-light">
            <p>{article.content}</p>
            <p>
              Sebagai organisasi pemantau pemilu tertua di Indonesia, KIPP berkomitmen untuk terus berpartisipasi aktif dalam menjaga netralitas dan kelancaran proses demokrasi. Melalui keterlibatan aktif jejaring relawan daerah, setiap laporan pelanggaran administratif, politik uang, maupun manipulasi suara diolah menjadi rekomendasi konkret bagi penyelenggara pemilu (KPU) dan pengawas pemilu (Bawaslu).
            </p>
            <p>
              Kami mengundang seluruh elemen masyarakat, khususnya generasi milenial dan Gen Z, untuk tidak sekadar menjadi pemilih pasif, melainkan menjadi bagian dari agen pengawas demokrasi bersama KIPP Indonesia. Hubungi kami untuk bergabung sebagai relawan pemantau di daerah Anda.
            </p>
          </div>

          {/* Share Links */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-slate-400 text-sm font-bold flex items-center">
              <Share2 className="h-4 w-4 mr-2" /> Bagikan Artikel Ini:
            </span>
            <div className="flex space-x-3">
              {['facebook', 'twitter', 'email'].map((platform, idx) => (
                <button
                  key={idx}
                  className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/50 text-slate-600 hover:text-kipp-blue text-xs font-bold transition-all uppercase tracking-wide"
                  onClick={() => alert(`Dibagikan ke ${platform}`)}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

        </article>

        {/* Related Posts */}
        <div className="mt-16">
          <h3 className="text-2xl font-extrabold text-slate-800 mb-6">Artikel Terkait</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {related.map((art) => (
              <div 
                key={art.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-kipp-blue text-[10px] font-extrabold uppercase tracking-wider block mb-2">{art.category}</span>
                  <h4 className="font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-kipp-blue transition-colors mb-4">
                    {art.title}
                  </h4>
                  <Link 
                    to={`/informasi/${art.id}`}
                    className="text-xs font-bold text-kipp-blue hover:text-kipp-dark"
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
