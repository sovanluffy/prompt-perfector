import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { ArrowUpRight } from "lucide-react";
import * as THREE from "three";
import { useLanguage } from "../context/LanguageContext";
import "./HeroSection.css";

// 3D Background Component (Same as before)
const GoldenWave = () => {
  const geoRef = useRef<THREE.PlaneGeometry>(null!);
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (geoRef.current && geoRef.current.attributes.position) {
      const pos = geoRef.current.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = Math.sin(x * 0.4 + time) * 0.5 + Math.cos(y * 0.4 + time) * 0.5;
        pos.setZ(i, z);
      }
      pos.needsUpdate = true;
    }
  });
  return (
    <mesh rotation={[-Math.PI / 2.5, 0, 0]} position={[0, 1, -2]}>
      <planeGeometry ref={geoRef} args={[40, 40, 50, 50]} />
      <meshStandardMaterial color="#C5A059" wireframe transparent opacity={0.15} metalness={0.8} />
    </mesh>
  );
};

// --- Updated Card Data with Titles ---
const col1Services = [
  { title: "Web Design", img: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800" },
  { title: "Mobile Apps", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800" },
  { title: "SEO Strategy", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800" },
];

const col2Services = [
  { title: "Branding", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" },
  { title: "UI/UX Audit", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" },
  { title: "AI Integration", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800" },
];

export const HeroSection = () => {
  const { lang } = useLanguage();

  const content = lang === 'KH' ? {
    h1_1: "លើកកម្ពស់អាជីវកម្ម", h1_span: "តាមរយៈការរចនា", h1_2: "បែបច្នៃប្រឌិត",
    desc: "យើងផ្តល់ជូននូវដំណោះស្រាយបច្ចេកវិទ្យាដ៏ទំនើប និងការរចនាដែលឆ្លុះបញ្ចាំងពីអត្តសញ្ញាណខ្មែរ។",
    btn1: "ចាប់ផ្តើមគម្រោង", btn2: "សេវាកម្មយើង"
  } : {
    h1_1: "Elevate Business", h1_span: "Through Creative", h1_2: "Digital Design",
    desc: "Modern technology solutions and designs that reflect Khmer identity for the digital era.",
    btn1: "Start Project", btn2: "Our Services"
  };

  return (
    <div className="hero-master">
      <section className="hero-main">
        <div className="canvas-wrapper">
          <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} color="#C5A059" intensity={1.5} />
            <GoldenWave />
          </Canvas>
        </div>

        <div className="hero-grid">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="hero-text">
            <h1 className={lang === 'KH' ? 'khmer-font' : ''}>
              {content.h1_1} <br />
              <span className="gold-text">{content.h1_span}</span> <br />
              {content.h1_2}
            </h1>
            <p className={lang === 'KH' ? 'khmer-font' : ''}>{content.desc}</p>
            <div className="btn-row">
              <button className="gold-button">{content.btn1} <ArrowUpRight size={18}/></button>
              <button className="outline-button">{content.btn2}</button>
            </div>
          </motion.div>

          {/* Right Side: Dual Auto-Scrolling Columns with Titles */}
          <div className="hero-visuals vertical-slider-area">
            <div className="slider-column">
              <motion.div 
                className="scroll-track"
                animate={{ y: [0, -1200] }} 
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              >
                {[...col1Services, ...col1Services, ...col1Services].map((item, i) => (
                  <div key={i} className="work-card">
                    <img src={item.img} alt={item.title} />
                    <div className="card-overlay">
                      <h3 className={lang === 'KH' ? 'khmer-font' : ''}>{item.title}</h3>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="slider-column stagger-down">
              <motion.div 
                className="scroll-track"
                animate={{ y: [-1200, 0] }} 
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              >
                {[...col2Services, ...col2Services, ...col2Services].map((item, i) => (
                  <div key={i} className="work-card">
                    <img src={item.img} alt={item.title} />
                    <div className="card-overlay">
                      <h3 className={lang === 'KH' ? 'khmer-font' : ''}>{item.title}</h3>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};