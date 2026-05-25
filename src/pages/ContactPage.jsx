import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
            Hubungi Kami
          </h1>
          <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
            Punya pertanyaan mengenai program pemantauan, rilis riset, atau ingin bergabung sebagai jaringan relawan KIPP? Silakan hubungi kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Office info & Maps placeholder */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Info Box */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-slate-800 border-b border-slate-100 pb-4">Sekretariat KIPP Indonesia</h3>
              
              <ul className="space-y-5 text-sm">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-kipp-blue shrink-0 mr-4 mt-0.5" />
                  <span className="text-slate-600 leading-relaxed">
                    Jl. Pemilu Raya No. 45, Menteng, Jakarta Pusat, DKI Jakarta, 10310
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-kipp-blue shrink-0 mr-4" />
                  <span className="text-slate-600">(021) 5678 1234</span>
                </li>
                <li className="flex items-center">
                  <Mail className="h-5 w-5 text-kipp-blue shrink-0 mr-4" />
                  <span className="text-slate-600">info@kipp.or.id</span>
                </li>
                <li className="flex items-start">
                  <Clock className="h-5 w-5 text-kipp-blue shrink-0 mr-4 mt-0.5" />
                  <div className="text-slate-600">
                    <span className="block font-bold">Senin - Jumat</span>
                    <span className="text-slate-400">09.00 - 17.00 WIB</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Map Mock Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
              <div className="bg-slate-200 h-64 flex flex-col items-center justify-center text-center p-6">
                <MapPin className="h-10 w-10 text-kipp-blue mb-2 animate-bounce" />
                <span className="font-extrabold text-slate-700 text-sm">Peta Lokasi Sekretariat KIPP</span>
                <span className="text-xs text-slate-400 mt-1">Gedung Graha Pemilu Menteng Jakarta</span>
              </div>
              <div className="p-4 bg-slate-900 text-white text-xs flex justify-between items-center">
                <span>Latitude: -6.1852, Longitude: 106.8315</span>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-kipp-blue font-bold hover:underline"
                >
                  Buka Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-800 mb-6">Kirim Pesan Langsung</h3>
              
              {submitSuccess && (
                <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 flex items-start space-x-3 animate-in fade-in duration-300">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold">Pesan Terkirim</h4>
                    <p className="text-xs text-emerald-700 mt-0.5">Terima kasih atas pesan Anda! Tim sekretariat KIPP akan membalas pesan Anda dalam 24 jam kerja.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Nama Lengkap</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masukkan nama Anda"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-kipp-blue text-sm text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Alamat Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@anda.com"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-kipp-blue text-sm text-slate-800"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Subjek</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Contoh: Pengajuan Relawan, Kerjasama Riset"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-kipp-blue text-sm text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Isi Pesan</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tulis pesan lengkap Anda disini..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-kipp-blue text-sm text-slate-800"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center transition-all ${
                    isSubmitting 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-kipp-blue hover:bg-kipp-dark text-white shadow-md shadow-kipp-blue/20'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="animate-spin h-5 w-5 border-2 border-kipp-blue border-t-transparent rounded-full mr-2" />
                  ) : (
                    <Send className="h-4 w-4 mr-2" />
                  )}
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
