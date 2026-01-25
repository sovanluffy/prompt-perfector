import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Monitor, PenTool, Globe, Layers, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
// If using react-router-dom, import Link and useLocation
// import { Link, useLocation } from "react-router-dom"; 

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { lang, setLang } = useLanguage();
  
  // const location = useLocation(); // Hook to get current path if using React Router

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuLinks = [
    { 
      name: lang === "EN" ? "Services" : "សេវាកម្ម", 
      slug: "services", 
      path: "#", // Parent usually doesn't link if it has a dropdown
      items: [
        { 
          en: "UX/UI Design", 
          kh: "រចនា UX/UI", 
          icon: <PenTool size={18}/>, 
          path: "/services/ux-ui" // THIS LINKS TO YOUR NEW PAGE
        },
        { en: "Digital Marketing", kh: "ទីផ្សារឌីជីថល", icon: <Globe size={18}/>, path: "/services/marketing" },
        { en: "System Development", kh: "ការអភិវឌ្ឍប្រព័ន្ធ", icon: <Monitor size={18}/>, path: "/services/system" },
        { en: "Full-stack Solutions", kh: "ដំណោះស្រាយ Full-stack", icon: <Layers size={18}/>, path: "/services/fullstack" }
      ] 
    },
    { name: lang === "EN" ? "Products" : "ផលិតផល", slug: "products", path: "/products", items: null },
    { name: lang === "EN" ? "Customers" : "អតិថិជន", slug: "customers", path: "/customers", items: null },
    { name: lang === "EN" ? "Docs" : "ឯកសារ", slug: "docs", path: "/docs", items: null },
  ];

  // Helper to handle link clicks
  const handleLinkClick = () => {
    setMobileOpen(false);
    window.scrollTo(0, 0); // Always scroll to top when changing pages
  };

  return (
    <nav className="fixed top-0 w-full z-[100] px-4 md:px-10 pointer-events-none">
      <div className={`
        mx-auto max-w-[1440px] flex items-center justify-between transition-all duration-500 relative pointer-events-auto
        bg-white shadow-[0_15px_50px_rgba(0,0,0,0.08)] 
        rounded-b-[40px] border-x border-b border-gray-100
        ${isScrolled ? "py-4 px-10" : "py-6 px-12"}
      `}>
        
        {/* --- LEFT: MENU --- */}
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
                onClick={handleLinkClick}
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
                        <span className="text-gray-300 group-hover:text-[#C5A059] transition-colors">
                          {item.icon}
                        </span>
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
          <img src="/src/assets/logoAriya.png" alt="Logo" className="w-9 h-9 object-contain grayscale brightness-0 group-hover:brightness-100 group-hover:grayscale-0 transition-all duration-500" />
          <span className="text-2xl font-black tracking-tighter text-black">ARIYA</span>
        </a>

        {/* --- RIGHT: LANGUAGE & CTA --- */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full p-1 shadow-inner">
            <button onClick={() => setLang("KH")} className={`px-4 py-1.5 rounded-full text-xs font-black transition-all ${lang === "KH" ? "bg-[#C5A059] text-white shadow-md" : "text-gray-400"}`}>KH</button>
            <button onClick={() => setLang("EN")} className={`px-4 py-1.5 rounded-full text-xs font-black transition-all ${lang === "EN" ? "bg-[#C5A059] text-white shadow-md" : "text-gray-400"}`}>EN</button>
          </div>

          <a 
            href="tel:+855000000" 
            className={`bg-[#C5A059] text-white px-8 py-3.5 rounded-full text-[16px] font-black hover:bg-[#b38f4a] transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center gap-2 no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}
          >
            <Phone size={18} />
            {lang === "EN" ? "Get a Call" : "តេមកយើង"}
          </a>
        </div>

        {/* --- MOBILE TOGGLE --- */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-black transition-transform active:scale-90">
          {mobileOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
            className="absolute top-full left-4 right-4 mt-3 bg-white rounded-[40px] shadow-2xl flex flex-col p-8 lg:hidden pointer-events-auto max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-5">
              {menuLinks.map((link) => (
                <div key={link.slug} className="border-b border-gray-50 pb-5 last:border-0">
                  <a 
                    href={link.path}
                    onClick={handleLinkClick}
                    className={`text-2xl font-black text-black mb-3 block no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}
                  >
                    {link.name}
                  </a>
                  {link.items && (
                    <div className="pl-4 flex flex-col gap-4">
                      {link.items.map((item, i) => (
                        <a 
                          key={i} 
                          href={item.path}
                          onClick={handleLinkClick}
                          className={`text-lg text-gray-500 font-bold flex items-center gap-3 no-underline ${lang === 'KH' ? 'font-khmer' : ''}`}
                        >
                          <span className="text-[#C5A059]">{item.icon}</span>
                          {lang === "EN" ? item.en : item.kh}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* ... rest of the mobile menu remains the same ... */}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;