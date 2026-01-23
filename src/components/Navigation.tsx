import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, MapPin, Mail, Facebook, Linkedin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Navigation = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const FLAGS = {
    KH: "https://flagcdn.com/w80/kh.png",
    EN: "https://flagcdn.com/w80/gb.png"
  };

  const menuLinks = [
    { name: t('home'), slug: 'home' },
    { name: t('services'), slug: 'services' },
    { name: t('about'), slug: 'about' },
    { name: t('contact'), slug: 'contact' }, // Added Contact Link
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-[100] font-sans"
    >
      {/* 1. DESKTOP TOP BAR */}
      <div className={`hidden lg:block bg-black transition-all duration-500 overflow-hidden ${
        isScrolled ? 'h-0' : 'h-10 border-b border-white/10'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center text-[9px] font-black uppercase tracking-[0.3em] text-white/40">
          <div className="flex gap-0 h-full">
            <span className="flex items-center gap-2 border-r border-white/10 pr-8 h-full hover:text-white transition-all duration-300 cursor-default group">
              <MapPin size={10} className="text-[#D4AF37]"/> PHNOM PENH
            </span>
            <a href="mailto:HELLO@ARIYA.COM" className="flex items-center gap-2 pl-8 h-full hover:text-white transition-all duration-300 group">
              <Mail size={10} className="text-[#D4AF37]"/> HELLO@ARIYA.COM
            </a>
          </div>
          <div className="flex items-center gap-6">
            <Facebook size={12} className="text-white/40 hover:text-[#D4AF37]" />
            <Linkedin size={12} className="text-white/40 hover:text-[#D4AF37]" />
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <div className={`w-full transition-all duration-300 border-b ${
        isScrolled ? 'bg-white/95 backdrop-blur-md border-gray-200 py-3 shadow-sm' : 'bg-transparent border-white/5 py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <img src="https://ariyatvcorp.com/wp-content/uploads/2025/05/Ariya-Classic-2-768x265.png" alt="Logo" className={`transition-all duration-500 ${!isScrolled && 'brightness-0 invert'} ${isScrolled ? 'h-6' : 'h-8'}`} />

          {/* Desktop Only Actions */}
          <div className="hidden xl:flex items-center gap-8">
            <ul className="flex items-center gap-2">
              {menuLinks.map((link) => (
                <li key={link.slug}>
                  <a className={`px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-all cursor-pointer ${isScrolled ? 'text-black' : 'text-white'} hover:text-[#D4AF37]`}>{link.name}</a>
                </li>
              ))}
            </ul>

            {/* Language Switcher */}
            <div className={`flex border p-1 rounded-xl ${isScrolled ? 'border-gray-200' : 'border-white/10'}`}>
              <button onClick={() => setLang('KH')} className={`px-3 py-1 rounded-lg transition-all ${lang === 'KH' ? 'bg-[#D4AF37] text-black shadow-sm' : 'opacity-30'}`}>
                <img src={FLAGS.KH} className="w-4 h-2.5" alt="KH" />
              </button>
              <button onClick={() => setLang('EN')} className={`px-3 py-1 rounded-lg transition-all ${lang === 'EN' ? 'bg-[#D4AF37] text-black shadow-sm' : 'opacity-30'}`}>
                <img src={FLAGS.EN} className="w-4 h-2.5" alt="EN" />
              </button>
            </div>

            {/* DESKTOP CALL BUTTON */}
            <button className={`flex items-center gap-3 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
              isScrolled 
              ? 'bg-[#D4AF37] text-black hover:bg-[#D4AF37]' 
              : 'bg-white text-black hover:bg-[#D4AF37]'
            }`}>
              {t('book_call')}
              <ArrowRight size={14} />
            </button>
          </div>

          {/* MOBILE TRIGGER */}
          <button onClick={() => setMobileOpen(true)} className={`xl:hidden p-3 rounded-2xl border transition-all ${isScrolled ? 'bg-white border-gray-100 text-black shadow-lg shadow-black/5' : 'bg-black/20 border-white/20 text-[#D4AF37]'}`}>
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* 3. MOBILE DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed top-0 right-0 h-full w-full max-w-[320px] bg-white z-[120] flex flex-col shadow-2xl">
              
              <div className="p-6 flex justify-between items-center border-b border-gray-100 bg-white">
                <img src="https://ariyatvcorp.com/wp-content/uploads/2025/05/Ariya-Classic-2-768x265.png" alt="Logo" className="h-5" />
                <button onClick={() => setMobileOpen(false)} className="p-2 border border-gray-100 text-black"><X size={18}/></button>
              </div>

              {/* Language Switcher */}
              <div className="flex w-full border-b border-gray-100 bg-gray-50">
                <button onClick={() => setLang('KH')} className={`flex-1 py-5 flex items-center justify-center gap-3 transition-all ${lang === 'KH' ? 'bg-white border-b-2 border-[#D4AF37]' : 'opacity-40'}`}>
                  <img src={FLAGS.KH} alt="KH" className="w-5 h-3" />
                  <span className="text-[11px] font-bold text-black uppercase">KH</span>
                </button>
                <button onClick={() => setLang('EN')} className={`flex-1 py-5 flex items-center justify-center gap-3 transition-all ${lang === 'EN' ? 'bg-white border-b-2 border-[#D4AF37]' : 'opacity-40'}`}>
                  <img src={FLAGS.EN} alt="EN" className="w-5 h-3" />
                  <span className="text-[11px] font-bold text-black uppercase">EN</span>
                </button>
              </div>

              {/* Navigation Links (using the menuLinks array) */}
              <div className="flex-1 overflow-y-auto bg-white">
                <div className="flex flex-col">
                  {menuLinks.map((link) => (
                    <button key={link.slug} className="w-full px-8 py-6 flex justify-between items-center text-left border-b border-gray-100 group">
                      <span className="text-[13px] font-bold tracking-tight text-black uppercase">{link.name}</span>
                      <ArrowRight size={14} className="text-gray-300" />
                    </button>
                  ))}
                </div>
              </div>

              {/* MOBILE FOOTER BUTTON */}
              <div className="p-6 border-t border-gray-100 bg-white">
                <button className="w-full bg-[#D4AF37] text-white py-6 px-8 flex justify-between items-center rounded-xl active:scale-95 transition-transform">
                  <span className="text-[13px] font-bold tracking-tight uppercase">{t('book_call')}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;