import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import logo from '../assets/kipp-logo.jpg';

const FacebookIcon = () => (
  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
    <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V1h-3C10.5 1 9 2.5 9 5v3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="h-4 w-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.002 3.002 0 00.502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 002.11 2.108c1.858.555 9.388.555 9.388.555s7.53 0 9.388-.555a3.002 3.002 0 002.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function Footer() {
  const socialIcons = [
    { icon: FacebookIcon, href: '#' },
    { icon: TwitterIcon, href: '#' },
    { icon: InstagramIcon, href: '#' },
    { icon: YoutubeIcon, href: '#' }
  ];

  const menuLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Tentang Kami', href: '/profil' },
    { name: 'Informasi', href: '/informasi' },
    { name: 'Publikasi', href: '/publikasi' },
    { name: 'Pemantauan', href: '/pemantauan' },
    { name: 'Kontak Kami', href: '/kontak' }
  ];

  const quickLinks = [
    { name: 'Berita', href: '/informasi' },
    { name: 'Kegiatan', href: '/informasi' },
    { name: 'Galeri', href: '/informasi' },
    { name: 'Siaran Pers', href: '/publikasi' },
    { name: 'Perspektif', href: '/publikasi' },
    { name: 'Laporan', href: '/publikasi' }
  ];

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-sm mt-10">
      
      {/* Upper Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-1">
            <div className="bg-white p-2.5 rounded-xl inline-flex items-center justify-center mb-6">
              <img 
                src={logo} 
                alt="KIPP Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 text-xs sm:text-sm">
              Komite Independen Pemantau Pemilu (KIPP) adalah lembaga pemantau pemilu pertama di Indonesia yang berkomitmen mengawal pemilu demokratis, jujur, dan adil.
            </p>
            {/* Social Buttons */}
            <div className="flex space-x-3">
              {socialIcons.map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.href}
                    className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700/50 hover:border-kipp-blue flex items-center justify-center text-slate-400 hover:text-white hover:bg-kipp-blue transition-all duration-200"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Menu */}
          <div>
            <h3 className="text-white text-base font-extrabold tracking-wider uppercase mb-6">
              Menu
            </h3>
            <ul className="space-y-3">
              {menuLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.href} 
                    className="hover:text-white hover:underline transition-colors font-medium text-xs sm:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Tautan Cepat */}
          <div>
            <h3 className="text-white text-base font-extrabold tracking-wider uppercase mb-6">
              Tautan Cepat
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.href} 
                    className="hover:text-white hover:underline transition-colors font-medium text-xs sm:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kontak Kami */}
          <div>
            <h3 className="text-white text-base font-extrabold tracking-wider uppercase mb-6">
              Hubungi Kami
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-kipp-blue shrink-0 mr-3 mt-0.5" />
                <span className="text-xs sm:text-sm">Jl. Pemilu Raya No. 45, Menteng, Jakarta Pusat, 10310</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-kipp-blue shrink-0 mr-3" />
                <span className="text-xs sm:text-sm">(021) 5678 1234</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-kipp-blue shrink-0 mr-3" />
                <span className="text-xs sm:text-sm">info@kipp.or.id</span>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-kipp-blue shrink-0 mr-3 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="block font-semibold text-slate-300">Senin - Jumat</span>
                  <span className="block text-slate-400">09.00 - 17.00 WIB</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div>
            <h3 className="text-white text-base font-extrabold tracking-wider uppercase mb-6">
              Newsletter
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4 text-xs sm:text-sm">
              Dapatkan informasi pemilu terbaru dan publikasi riset langsung ke inbox Anda.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                placeholder="Email Anda"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700/60 rounded-xl focus:outline-none focus:border-kipp-blue text-white text-sm"
                required
              />
              <button
                type="submit"
                className="w-full py-3 bg-kipp-blue hover:bg-kipp-dark text-white font-bold rounded-xl shadow-md shadow-kipp-blue/10 transition-colors"
              >
                Berlangganan
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Lower Footer (Copyright Sub-bar) */}
      <div className="bg-slate-950 border-t border-slate-800/40 py-6 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} Komite Independen Pemantau Pemilu (KIPP) Indonesia. Semua Hak Dilindungi.
          </div>
          <div className="flex space-x-6">
            <a href="#kebijakan" className="hover:text-white transition-colors text-slate-500">Kebijakan Privasi</a>
            <span className="text-slate-700">|</span>
            <a href="#syarat" className="hover:text-white transition-colors text-slate-500">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
