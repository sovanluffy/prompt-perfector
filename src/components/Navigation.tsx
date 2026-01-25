import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Monitor, PenTool, Globe, Layers, Phone, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import logo from"@/assets/logoAriya.png";

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // Desktop
  const [mobileMenuOpen, setMobileMenuOpen] = useState(null); // Mobile
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuLinks = [
    { 
      name: lang === "EN" ? "Services" : "សេវាកម្ម", 
      slug: "services", 
      path: "#",
      items: [
        { en: "UX/UI Design", kh: "រចនា UX/UI", icon: <PenTool size={18}/>, path: "/services/ux-ui" },
        { en: "Digital Marketing", kh: "ទីផ្សារឌីជីថល", icon: <Globe size={18}/>, path: "/services/marketing" },
        { en: "System Development", kh: "ការអភិវឌ្ឍប្រព័ន្ធ", icon: <Monitor size={18}/>, path: "/services/system" },
        { en: "Full-stack Solutions", kh: "ដំណោះស្រាយ Full-stack", icon: <Layers size={18}/>, path: "/services/fullstack" }
      ] 
    },
    { name: lang === "EN" ? "Products" : "ផលិតផល", slug: "products", path: "/products", items: null },
    { name: lang === "EN" ? "Customers" : "អតិថិជន", slug: "customers", path: "/customers", items: null },
    { name: lang === "EN" ? "Docs" : "ឯកសារ", slug: "docs", path: "/docs", items: null },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
    setMobileMenuOpen(null);
    window.scrollTo(0, 0);
  };

  // --- Reusable Language Switcher Component ---
  const LanguageToggle = ({ isMobile = false }) => (
    <div className={`relative flex items-center bg-gray-100 p-1 rounded-full border border-gray-200 ${isMobile ? 'w-fit mx-auto' : ''}`}>
      {/* Animated Background Pill */}
      <motion.div
        initial={false}
        animate={{ x: lang === "KH" ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-[#C5A059] rounded-full z-0"
      />
      
      <button 
        onClick={() => setLang("KH")}
        className={`relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black transition-colors duration-300 ${lang === "KH" ? "text-white" : "text-gray-400"}`}
      >
        <img src="https://flagcdn.com/w40/kh.png" className="w-4 h-4 rounded-full object-cover" alt="KH" />
        KH
      </button>

      <button 
        onClick={() => setLang("EN")}
        className={`relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black transition-colors duration-300 ${lang === "EN" ? "text-white" : "text-gray-400"}`}
      >
        <img src="https://flagcdn.com/w40/gb.png" className="w-4 h-4 rounded-full object-cover" alt="EN" />
        EN
      </button>
    </div>
  );

  return (
    <nav className="fixed top-0 w-full z-[100] px-4 md:px-10 pointer-events-none">
      <div className={`
        mx-auto max-w-[1440px] flex items-center justify-between transition-all duration-500 relative pointer-events-auto
        bg-white shadow-[0_15px_50px_rgba(0,0,0,0.08)] 
        rounded-b-[30px] md:rounded-b-[40px] border-x border-b border-gray-100
        ${isScrolled ? "py-4 px-8" : "py-6 px-12"}
      `}>
        
        {/* --- LEFT: DESKTOP MENU --- */}
        <div className="hidden lg:flex items-center gap-10">
          {menuLinks.map((link) => (
            <div 
              key={link.slug} 
              onMouseEnter={() => setActiveDropdown(link.slug)} 
              onMouseLeave={() => setActiveDropdown(null)}
              className="relative"
            >
              <a 
                href={link.path}
                className={`text-[17px] font-bold text-gray-800 hover:text-[#C5A059] transition-colors flex items-center gap-1.5 no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}
              >
                {link.name}
                {link.items && <ChevronDown size={16} className={`transition-transform duration-300 ${activeDropdown === link.slug ? 'rotate-180' : ''}`} />}
              </a>

              <AnimatePresence>
                {activeDropdown === link.slug && link.items && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-4 w-72 bg-white border border-gray-100 rounded-[30px] shadow-2xl p-3"
                  >
                    {link.items.map((item, idx) => (
                      <a 
                        key={idx} 
                        href={item.path}
                        onClick={handleLinkClick}
                        className={`group p-4 flex items-center gap-4 text-[15px] font-bold text-gray-700 hover:bg-gray-50 hover:text-[#C5A059] rounded-2xl cursor-pointer transition-all no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}
                      >
                        <span className="text-gray-300 group-hover:text-[#C5A059] transition-colors">{item.icon}</span>
                        {lang === "EN" ? item.en : item.kh}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* --- CENTER: LOGO --- */}
        <a href="/" onClick={handleLinkClick} className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex items-center gap-3 no-underline group">
          <img src={logo} alt="Logo" className="w-8 h-8 md:w-9 md:h-9 object-contain grayscale brightness-0 group-hover:brightness-100 group-hover:grayscale-0 transition-all duration-500" />
          <span className="text-xl md:text-2xl font-black tracking-tighter text-yello-500 uppercase">Ariya</span>
        </a>

        {/* --- RIGHT: DESKTOP ACTIONS --- */}
        <div className="hidden lg:flex items-center gap-8">
          <LanguageToggle />

          <a 
            href="tel:+855000000" 
            className={`bg-[#C5A059] text-white px-8 py-3.5 rounded-full text-[15px] font-black hover:bg-[#b38f4a] transition-all shadow-lg active:scale-95 flex items-center gap-2 no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}
          >
            <Phone size={18} />
            {lang === "EN" ? "Get a Call" : "តេមកយើង"}
          </a>
        </div>

        {/* --- MOBILE TOGGLE --- */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2.5 rounded-xl bg-gray-50 text-black active:scale-90 transition-all">
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* --- IMPROVED MOBILE MENU --- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="absolute top-full left-4 right-4 mt-3 bg-white rounded-[35px] shadow-2xl flex flex-col pointer-events-auto border border-gray-50 overflow-hidden"
          >
            <div className="p-6 max-h-[65vh] overflow-y-auto">
              {menuLinks.map((link) => (
                <div key={link.slug} className="mb-2">
                  {link.items ? (
                    <div>
                      <button 
                        onClick={() => setMobileMenuOpen(mobileMenuOpen === link.slug ? null : link.slug)}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${mobileMenuOpen === link.slug ? 'bg-gray-50 text-[#C5A059]' : 'text-black'}`}
                      >
                        <span className={`text-xl font-black ${lang === 'KH' ? 'font-khmer' : ''}`}>{link.name}</span>
                        <ChevronDown size={20} className={`transition-transform duration-300 ${mobileMenuOpen === link.slug ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {mobileMenuOpen === link.slug && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="grid grid-cols-1 gap-2 mt-2 px-2">
                              {link.items.map((item, i) => (
                                <a key={i} href={item.path} onClick={handleLinkClick} className={`flex items-center gap-4 p-4 rounded-xl bg-gray-50/50 no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}>
                                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#C5A059] shadow-sm">{item.icon}</div>
                                  <span className="font-bold text-gray-700">{lang === "EN" ? item.en : item.kh}</span>
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a href={link.path} onClick={handleLinkClick} className={`block p-4 text-xl font-black text-black no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}>{link.name}</a>
                  )}
                </div>
              ))}
            </div>

            {/* MOBILE FOOTER */}
            <div className="p-8 bg-gray-50 border-t border-gray-100 flex flex-col gap-6">
              <div className="space-y-3 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Choose Language</p>
                <LanguageToggle isMobile={true} />
              </div>

              <a 
                href="tel:+855000000" 
                className={`bg-[#C5A059] text-white py-4 rounded-[20px] flex items-center justify-center gap-3 font-black shadow-lg no-underline active:scale-95 transition-all ${lang === 'KH' ? 'font-khmer' : ''}`}
              >
                <Phone size={20} />
                {lang === "EN" ? "Contact Support" : "ទាក់ទងមកយើង"}
                <ArrowRight size={18} className="opacity-50" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;