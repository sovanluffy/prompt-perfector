import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight, MapPin, Mail, Facebook, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Navigation = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);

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
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-[100] font-sans"
    >
      {/* 1. TOP UTILITY BAR (Black with Golden Icons) */}
      <div className={`hidden lg:block bg-black transition-all duration-500 overflow-hidden ${
        isScrolled ? 'h-0' : 'h-10 border-b border-white/10'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center text-[9px] font-black uppercase tracking-[0.3em] text-white/40">
          <div className="flex gap-0 h-full">
            <span className="flex items-center gap-2 border-r border-white/10 pr-8 h-full hover:text-white transition-all duration-300 cursor-default group">
              <MapPin size={10} className="text-[#D4AF37] drop-shadow-[0_0_3px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform"/> 
              PHNOM PENH
            </span>
            <a href="mailto:HELLO@ARIYA.COM" className="flex items-center gap-2 pl-8 h-full hover:text-white transition-all duration-300 group">
              <Mail size={10} className="text-[#D4AF37] drop-shadow-[0_0_3px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform"/> 
              HELLO@ARIYA.COM
            </a>
          </div>
          <div className="flex items-center gap-6">
            <Facebook size={12} className="text-white/40 hover:text-[#D4AF37] hover:-translate-y-1 transition-all duration-300 cursor-pointer hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
            <Linkedin size={12} className="text-white/40 hover:text-[#D4AF37] hover:-translate-y-1 transition-all duration-300 cursor-pointer hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <div className={`w-full transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-gray-200 py-3 shadow-sm' 
          : 'bg-transparent border-white/5 py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          <div className="flex-shrink-0">
            <img 
              src="https://ariyatvcorp.com/wp-content/uploads/2025/05/Ariya-Classic-2-768x265.png" 
              alt="Logo" 
              className={`transition-all duration-500 ${!isScrolled && 'brightness-0 invert'} ${isScrolled ? 'h-6' : 'h-8'}`} 
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center gap-8">
            <ul className="flex items-center gap-2">
              {menuLinks.map((link) => (
                <li key={link.slug}>
                  <a className={`px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-all cursor-pointer ${
                    isScrolled ? 'text-black' : 'text-white'
                  } hover:text-[#D4AF37]`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Language & Rounded Action Buttons */}
            <div className={`flex items-center gap-4 pl-8 border-l ${isScrolled ? 'border-gray-200' : 'border-white/20'}`}>
              
              {/* Golden Language Toggle */}
              <div className={`flex border p-1 rounded-xl overflow-hidden ${isScrolled ? 'border-gray-200' : 'border-white/10'}`}>
                <button onClick={() => setLang('KH')} className={`px-3 py-1 rounded-lg transition-all ${lang === 'KH' ? 'bg-[#D4AF37] text-black shadow-sm' : 'opacity-30 hover:opacity-100'}`}>
                  <img src={FLAGS.KH} alt="KH" className="w-4 h-2.5 object-cover" />
                </button>
                <button onClick={() => setLang('EN')} className={`px-3 py-1 rounded-lg transition-all ${lang === 'EN' ? 'bg-[#D4AF37] text-black shadow-sm' : 'opacity-30 hover:opacity-100'}`}>
                  <img src={FLAGS.EN} alt="EN" className="w-4 h-2.5 object-cover" />
                </button>
              </div>

              {/* GET QUOTE Button (Rounded & Golden Shadow) */}
              <button className="px-6 py-2 text-[9px] font-black uppercase tracking-widest border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300">
                GET QUOTE
              </button>
            </div>
          </div>

          {/* MOBILE MENU BUTTON (Rounded + Shadow + Scrolled state) */}
          <button 
            onClick={() => setMobileOpen(true)} 
            className={`xl:hidden p-3 transition-all duration-300 flex items-center justify-center 
              rounded-2xl border shadow-xl
              ${isScrolled 
                ? 'bg-white border-gray-100 text-black shadow-black/5' 
                : 'bg-black/20 backdrop-blur-md border-white/20 text-[#D4AF37] shadow-[#D4AF37]/20'
              } 
              hover:scale-105 active:scale-95
            `}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* 3. MOBILE DRAWER */}
    {/* --- MOBILE DRAWER --- */}
<AnimatePresence>
  {mobileOpen && (
    <>
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={() => setMobileOpen(false)} 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]" 
      />
      
      {/* Menu Content */}
      <motion.div 
        initial={{ x: '100%' }} 
        animate={{ x: 0 }} 
        exit={{ x: '100%' }}
        className="fixed top-0 right-0 h-full w-full max-w-[320px] bg-white z-[120] flex flex-col shadow-2xl"
      >
        {/* Header Section */}
        <div className="p-6 flex justify-between items-center border-b border-gray-100">
          <img src="https://ariyatvcorp.com/wp-content/uploads/2025/05/Ariya-Classic-2-768x265.png" alt="Logo" className="h-5" />
          <button onClick={() => setMobileOpen(false)} className="p-2 border border-gray-100 text-black rounded-none"><X size={18}/></button>
        </div>

        {/* Navigation Links (Small Text Style) */}
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col">
            {['Services', 'Work', 'Clients', 'Company'].map((item) => (
              <button 
                key={item} 
                className="w-full px-8 py-5 flex justify-between items-center text-left border-b border-gray-100 group hover:bg-gray-50 transition-colors"
              >
                {/* Text Settings: 
                   - text-[13px]: Small size
                   - font-bold: Heavy weight
                   - tracking-tight: Tighter spacing (matching reference)
                */}
                <span className="text-[13px] font-bold tracking-tight text-black">
                  {item}
                </span>
                <ArrowRight size={14} className="text-gray-200 group-hover:text-black transition-all" />
              </button>
            ))}
          </div>
        </div>

        {/* Action Button (Solid Black Block) */}
        <div className="mt-auto">
          <button className="w-full bg-black text-white py-6 px-8 flex justify-between items-center group">
            <span className="text-[13px] font-bold tracking-tight">Book a call</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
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