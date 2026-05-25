import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ChevronDown, Menu, X } from 'lucide-react';
import logo from '../assets/kipp-logo.jpg';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navItems = [
    { name: 'Beranda', href: '/', hasDropdown: false },
    {
      name: 'Profil',
      href: '/profil',
      hasDropdown: true,
      subItems: [
        { name: 'Sejarah', href: '/profil' },
        { name: 'Visi & Misi', href: '/profil' },
        { name: 'Organisasi', href: '/profil' }
      ]
    },
    {
      name: 'Informasi',
      href: '/informasi',
      hasDropdown: true,
      subItems: [
        { name: 'Berita', href: '/informasi' },
        { name: 'Kegiatan', href: '/informasi' },
        { name: 'Galeri', href: '/informasi' }
      ]
    },
    {
      name: 'Publikasi',
      href: '/publikasi',
      hasDropdown: true,
      subItems: [
        { name: 'Siaran Pers', href: '/publikasi' },
        { name: 'Perspektif', href: '/publikasi' },
        { name: 'Buletin', href: '/publikasi' },
        { name: 'Buku', href: '/publikasi' },
        { name: 'Modul', href: '/publikasi' },
        { name: 'Laporan', href: '/publikasi' }
      ]
    },
    {
      name: 'Pemantauan',
      href: '/pemantauan',
      hasDropdown: true,
      subItems: [
        { name: 'Pemantauan Demokrasi', href: '/pemantauan' },
        { name: 'Pemantauan Kebijakan', href: '/pemantauan' },
        { name: 'Pemantauan Pemilu', href: '/pemantauan' }
      ]
    }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100 py-3' 
        : 'bg-white/90 backdrop-blur-sm shadow-sm border-b border-slate-200/50 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center group">
            <img 
              src={logo} 
              alt="KIPP Logo" 
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="ml-3 hidden sm:block">
              <span className="block text-lg font-extrabold text-kipp-blue tracking-wide leading-none">
                KIPP
              </span>
              <span className="block text-[9px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                Komite Independen Pemantau Pemilu
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <div 
                key={index} 
                className="relative group"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  to={item.href}
                  className="flex items-center px-4 py-2 text-sm font-semibold text-slate-700 hover:text-kipp-blue rounded-lg hover:bg-slate-50 transition-all duration-200"
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                      activeDropdown === index ? 'transform rotate-180' : ''
                    }`} />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === index && (
                  <div className="absolute left-0 mt-0 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    {item.subItems.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        to={sub.href}
                        className="block px-4 py-2.5 text-sm text-slate-600 hover:text-kipp-blue hover:bg-slate-50 font-medium transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Search Toggle */}
            <div className="relative">
              {isSearchOpen && (
                <input
                  type="text"
                  placeholder="Cari..."
                  className="absolute right-10 top-1/2 -translate-y-1/2 w-48 px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-kipp-blue focus:ring-1 focus:ring-kipp-blue bg-white animate-in slide-in-from-right-3 duration-250"
                  autoFocus
                />
              )}
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-slate-500 hover:text-kipp-blue hover:bg-slate-100 rounded-full transition-colors"
              >
                {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
              </button>
            </div>

            {/* CTA Button */}
            <Link 
              to="/kontak" 
              className="bg-kipp-blue hover:bg-kipp-dark text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md shadow-kipp-blue/20 hover:shadow-lg hover:shadow-kipp-blue/30 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Kontak Kami
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden space-x-2">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-slate-500 hover:text-kipp-blue rounded-full transition-colors"
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-kipp-blue hover:bg-slate-100 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search Bar Overlay */}
      {isSearchOpen && (
        <div className="lg:hidden border-t border-slate-100 px-4 py-2 bg-white flex items-center">
          <input
            type="text"
            placeholder="Cari berita, publikasi, dll..."
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-kipp-blue focus:ring-1 focus:ring-kipp-blue"
            autoFocus
          />
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 py-3 shadow-inner max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item, index) => (
              <div key={index} className="border-b border-slate-50 last:border-0 pb-1">
                {item.hasDropdown ? (
                  <div>
                    <span className="block px-4 py-2 text-base font-bold text-slate-800">
                      {item.name}
                    </span>
                    <div className="pl-4 space-y-1 bg-slate-50/50 rounded-lg py-1.5 my-1">
                      {item.subItems.map((sub, sIdx) => (
                        <Link
                          key={sIdx}
                          to={sub.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-kipp-blue"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-base font-bold text-slate-800 hover:bg-slate-50 hover:text-kipp-blue rounded-md"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 px-4">
              <Link 
                to="/kontak" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center bg-kipp-blue hover:bg-kipp-dark text-white px-5 py-3 rounded-lg font-bold shadow-md shadow-kipp-blue/20"
              >
                Kontak Kami
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
