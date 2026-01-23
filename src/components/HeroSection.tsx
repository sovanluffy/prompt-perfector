import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import "./HeroSection.css";

const services = [
  { 
    title: { kh: "ការរចនាគេហទំព័រ", en: "Web Design" }, 
    label: "Creative", 
    img: "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/mobile-apps2x_home-47x323.webp" 
  },
  { 
    title: { kh: "ការអភិវឌ្ឍ App", en: "App Development" }, 
    label: "Mobile", 
    img: "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/graphicdesign2x_home-47x323.webp" 
  },
  { 
    title: { kh: "ម៉ាកយីហោ", en: "Branding" }, 
    label: "Identity", 
    img: "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/webdesign2x_home-47x323.webp" 
  },
  { 
    title: { kh: "យុទ្ធសាស្ត្រ SEO", en: "SEO Strategy" }, 
    label: "Growth", 
    img: "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/marketing-strategy2x_home-47x323.webp" 
  },
];

export const HeroSection = () => {
  const { lang } = useLanguage();
  const active = lang === 'KH' ? {
    h1_1: "លើកកម្ពស់អាជីវកម្ម",
    h1_span: "តាមរយៈការរចនា",
    h1_2: "បែបច្នៃប្រឌិត",
    desc: "យើងផ្តល់ជូននូវដំណោះស្រាយបច្ចេកវិទ្យាដ៏ទំនើប និងការរចនាដែលឆ្លុះបញ្ចាំងពីអត្តសញ្ញាណខ្មែរ។",
    btn1: "ចាប់ផ្តើមគម្រោង",
    btn2: "សេវាកម្មយើង"
  } : {
    h1_1: "Elevate Business",
    h1_span: "Through Creative",
    h1_2: "Digital Design",
    desc: "Modern technology solutions and designs that reflect Khmer identity for the digital era.",
    btn1: "Start Project",
    btn2: "Our Services"
  };

  return (
    <section className="hero-full-screen">
      <div className="container-full">
        
        <div className="hero-text-side">
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={`hero-title ${lang === 'KH' ? 'font-khmer' : ''}`}>
              {active.h1_1} <br />
              <span className="italic-gold">{active.h1_span}</span> <br />
              {active.h1_2}
            </h1>
            
            <p className={`hero-desc ${lang === 'KH' ? 'font-khmer' : ''}`}>
              {active.desc}
            </p>

            <div className="hero-actions">
               <button className="btn-gold">{active.btn1}</button>
               <button className="btn-outline">{active.btn2}</button>
            </div>
          </motion.div>
        </div>

        <div className="hero-slider-side">
          {/* Column 1 */}
          <motion.div 
            className="slider-column"
            animate={{ y: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          >
            {[...services, ...services].map((s, i) => (
              <div key={i} className="service-card">
                <img src={s.img} alt="" />
                <div className="card-overlay">
                  <span className="card-label">{s.label}</span>
                  <h3 className={`card-title ${lang === 'KH' ? 'font-khmer' : ''}`}>
                    {lang === 'KH' ? s.title.kh : s.title.en}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Column 2 - Hidden on small mobile for "Clean" look */}
          <motion.div 
            className="slider-column desktop-only"
            animate={{ y: [-1000, 0] }}
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
          >
            {[...services, ...services].map((s, i) => (
              <div key={i} className="service-card">
                <img src={s.img} alt="" />
                <div className="card-overlay">
                  <span className="card-label">{s.label}</span>
                  <h3 className={`card-title ${lang === 'KH' ? 'font-khmer' : ''}`}>
                    {lang === 'KH' ? s.title.kh : s.title.en}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};