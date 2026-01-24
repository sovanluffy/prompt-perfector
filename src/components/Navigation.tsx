import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  MapPin,
  Mail,
  Facebook,
  Linkedin,
  ChevronDown,
  Globe
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Navigation = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  // Handle Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const serviceItems = [
    { title: 'Web Development', desc: 'Custom high-performance websites.', slug: 'web' },
    { title: 'Digital Marketing', desc: 'Growth, SEO, and Social management.', slug: 'marketing' },
    { title: 'Brand Identity', desc: 'Visual storytelling and guidelines.', slug: 'branding' },
    { title: 'TV Production', desc: 'High-quality media and filming.', slug: 'tv' }
  ];

  const menuLinks = [
    { name: t("home"), slug: "home", hasDropdown: false },
    { name: t("services"), slug: "services", hasDropdown: true },
    { name: t("about"), slug: "about", hasDropdown: false },
    { name: t("contact"), slug: "contact", hasDropdown: false }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-[100] font-sans"
      onMouseLeave={() => setPopupOpen(false)}
    >
      {/* ================= TOP BAR (Desktop) ================= */}
      <div className={`hidden lg:block transition-all duration-500 overflow-hidden bg-[#0D2B45] ${isScrolled ? "h-0" : "h-10 border-b border-white/10"}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center text-[9px] font-black uppercase tracking-[0.3em] text-white/60">
          <div className="flex h-full">
            <span className="flex items-center gap-2 pr-8 border-r border-white/10">
              <MapPin size={10} className="text-[#C5A059]" /> PHNOM PENH
            </span>
            <a href="mailto:HELLO@ARIYA.COM" className="flex items-center gap-2 pl-8 hover:text-white transition">
              <Mail size={10} className="text-[#C5A059]" /> HELLO@ARIYA.COM
            </a>
          </div>
          <div className="flex items-center gap-6">
            <Facebook size={12} className="hover:text-[#C5A059] cursor-pointer transition-colors" />
            <Linkedin size={12} className="hover:text-[#C5A059] cursor-pointer transition-colors" />
          </div>
        </div>
      </div>

      {/* ================= MAIN NAV BAR ================= */}
      <div className={`w-full transition-all duration-300 relative z-[110] ${isScrolled ? "bg-white/95 backdrop-blur-md py-3 shadow-lg" : "bg-[#0D2B45] py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* IMPROVED LOGO SECTION */}
          <a href="/" className="group flex items-center gap-3 no-underline outline-none">
            <img
              src="https://ariyatvcorp.com/wp-content/uploads/2025/05/Ariya-Classic-2-768x265.png"
              alt="Ariya Logo"
              className={`h-8 lg:h-9 w-auto object-contain transition-all duration-500 
                ${isScrolled ? "brightness-0 contrast-100" : "brightness-0 invert"} 
                group-hover:scale-105`}
            />
            <div className={`hidden sm:flex flex-col leading-none transition-colors duration-300 ${isScrolled ? "text-[#0D2B45]" : "text-white"}`}>
              <span className="text-[10px] font-black tracking-[0.2em] uppercase">ARIYA</span>
              <span className="text-[7px] font-bold tracking-[0.3em] uppercase text-[#C5A059]">CORP</span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center gap-8">
            <ul className="flex items-center gap-2">
              {menuLinks.map((link) => (
                <li key={link.slug} className="relative">
                  <button
                    onMouseEnter={() => link.hasDropdown ? setPopupOpen(true) : setPopupOpen(false)}
                    className={`flex items-center gap-1 px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-colors duration-300 ${isScrolled ? "text-[#0D2B45]" : "text-white"} hover:text-[#C5A059]`}
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown size={12} className={`transition-transform duration-300 ${popupOpen ? 'rotate-180' : ''}`} />}
                  </button>
                </li>
              ))}
            </ul>
            <button className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 ${isScrolled ? "bg-[#0D2B45] text-white" : "bg-[#C5A059] text-[#0D2B45]"}`}>
              {t("book_call")}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(true)} className="xl:hidden p-2 transition-transform active:scale-90">
            <Menu size={28} className={isScrolled ? "text-[#0D2B45]" : "text-[#C5A059]"} />
          </button>
        </div>

        {/* Desktop Mega Dropdown */}
        <AnimatePresence>
          {popupOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-2xl"
              onMouseEnter={() => setPopupOpen(true)}
            >
              <div className="max-w-7xl mx-auto grid grid-cols-4 gap-1 p-2">
                {serviceItems.map((item) => (
                  <a key={item.slug} href="#" className="group p-8 hover:bg-gray-50 transition-colors border-r border-gray-50 last:border-0">
                    <span className="text-[9px] font-black text-[#C5A059] uppercase tracking-[0.2em] mb-3 block">Service</span>
                    <h4 className="text-[#0D2B45] text-lg font-black mb-2 group-hover:translate-x-1 transition-transform">{item.title}</h4>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4">{item.desc}</p>
                    <ArrowRight size={16} className="text-[#C5A059] opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0D2B45]/40 backdrop-blur-md z-[290]"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 h-[92%] bg-white z-[300] flex flex-col shadow-2xl rounded-t-[32px] overflow-hidden"
            >
              <div className="w-full flex justify-center py-4">
                <div className="w-12 h-1.5 bg-gray-200 rounded-full" />
              </div>

              <div className="px-8 pb-6 flex justify-between items-center border-b border-gray-50">
                <img 
                  src="https://ariyatvcorp.com/wp-content/uploads/2025/05/Ariya-Classic-2-768x265.png" 
                  className="h-7 brightness-0" 
                  alt="Logo" 
                />
                <button 
                  onClick={() => setMobileOpen(false)} 
                  className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-[#0D2B45]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-8 py-6">
                <p className="text-[#C5A059] text-[11px] font-bold uppercase tracking-[0.2em] mb-4">Explore Menu</p>
                
                <div className="space-y-1">
                  {menuLinks.map((link) => (
                    <div key={link.slug}>
                      {link.hasDropdown ? (
                        <>
                          <button 
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            className="w-full text-left py-4 flex justify-between items-center"
                          >
                            <span className={`text-2xl font-bold ${mobileServicesOpen ? 'text-[#C5A059]' : 'text-[#0D2B45]'}`}>
                              {link.name}
                            </span>
                            <ChevronDown className={`transition-transform duration-500 ${mobileServicesOpen ? 'rotate-180 text-[#C5A059]' : 'text-gray-300'}`} />
                          </button>
                          
                          <AnimatePresence>
                            {mobileServicesOpen && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden bg-gray-50 rounded-2xl"
                              >
                                <div className="p-2 space-y-1">
                                  {serviceItems.map((service) => (
                                    <a key={service.slug} href="#" className="flex flex-col p-4 hover:bg-white rounded-xl transition-colors">
                                      <span className="text-[#0D2B45] font-bold text-sm">{service.title}</span>
                                      <span className="text-gray-400 text-[11px] mt-0.5">{service.desc}</span>
                                    </a>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <a href="#" className="flex justify-between items-center py-4 border-b border-gray-50 group">
                          <span className="text-2xl font-bold text-[#0D2B45] group-active:text-[#C5A059]">{link.name}</span>
                          <ArrowRight size={18} className="text-gray-200" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>

                {/* Language Switcher */}
                <div className="mt-10 p-6 bg-gray-50 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-[#C5A059]" />
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Language</span>
                  </div>
                  <div className="flex bg-white p-1 rounded-lg shadow-sm">
                    <button 
                      onClick={() => setLang('KH')} 
                      className={`px-3 py-1.5 rounded-md text-[10px] font-black transition-all ${lang === 'KH' ? 'bg-[#0D2B45] text-white' : 'text-gray-400'}`}
                    >
                      KHMER
                    </button>
                    <button 
                      onClick={() => setLang('EN')} 
                      className={`px-3 py-1.5 rounded-md text-[10px] font-black transition-all ${lang === 'EN' ? 'bg-[#0D2B45] text-white' : 'text-gray-400'}`}
                    >
                      ENGLISH
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-white border-t border-gray-50">
                <button className="w-full bg-[#0D2B45] text-white py-4 rounded-xl font-bold text-base flex justify-center items-center gap-3 shadow-lg active:scale-95 transition-all">
                  {t("book_call") || "Book a Call"}
                  <ArrowRight size={18} />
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