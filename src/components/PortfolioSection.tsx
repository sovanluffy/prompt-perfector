import React from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "The World’s First Cross-Platform Solution for Safely Onboarding Children.",
    client: "k-ID",
    logo: "https://gojilabs.com/wp-content/uploads/2025/09/logo-kid.webp",
    image: "https://gojilabs.com/wp-content/uploads/2024/10/kid-card_v3.webp",
    category: "Legal & Regulation Tech",
    stats: [
      { label: "Raised in Series A", value: "$51M" },
      { label: "Team Growth", value: "1,400%" },
    ],
  },
  {
    id: 2,
    title: "Reimagining a Legacy Radio Station's Mobile App for the Next Generation",
    client: "KCRW",
    logo: "https://gojilabs.com/wp-content/uploads/2025/12/logo-kcrw.webp",
    image: "https://gojilabs.com/wp-content/uploads/2025/12/kcrw-card_v2.webp",
    category: "Media & Entertainment",
    stats: [
      { label: "Monthly Subscribers", value: "5,000" },
      { label: "Member Donations", value: "60%" },
    ],
  },
];

export const PortfolioSection = () => {
  return (
    /* Background changed to Soft Pearl (#F9F9F7) */
    <section className="py-24 px-[5%] bg-[#F9F9F7]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-5xl font-black uppercase tracking-tighter text-[#0D2B45]">
            Our <span className="font-light italic text-[#C5A059]">Work</span>
          </h2>
          {/* Button: Navy Outline Style */}
          <button className="px-8 py-3 border-2 border-[#0D2B45] text-[#0D2B45] hover:bg-[#0D2B45] hover:text-white transition-all font-bold uppercase text-[10px] tracking-widest rounded-none">
            See all Case Studies
          </button>
        </div>

        {/* Featured Premium Card - Midnight Navy Background */}
        <div className="flex flex-col md:flex-row bg-[#0D2B45] text-white rounded-none overflow-hidden mb-12 shadow-2xl">
          <div className="md:w-3/5 overflow-hidden">
            <img 
              src="https://gojilabs.com/wp-content/uploads/2024/10/predictionstrike-card-large_v2.webp" 
              alt="PredictionStrike" 
              className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-700 grayscale hover:grayscale-0"
            />
          </div>
          <div className="md:w-2/5 p-14 flex flex-col justify-center border-l border-white/10">
            <img src="https://gojilabs.com/wp-content/uploads/2025/09/logo-prediction-strike-hor-inverted.webp" className="h-7 w-fit mb-10 opacity-90" alt="Logo" />
            <h3 className="text-3xl font-bold mb-8 leading-tight tracking-tight">We Designed the World’s First Sports Stock Exchange.</h3>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="stat-item">
                <span className="text-3xl font-black text-[#C5A059] block">3,637%</span>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Increase in Sessions</p>
              </div>
              <div className="stat-item">
                <span className="text-3xl font-black text-[#C5A059] block">1,305%</span>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Deposits Over $100</p>
              </div>
            </div>
            
            <button className="flex items-center gap-2 text-[#C5A059] font-bold uppercase text-[10px] tracking-[0.2em] hover:gap-4 transition-all group">
              View Strategy <ArrowUpRight size={18} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Smaller Grid - Navy Text & Gold Accents */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((p) => (
            <div key={p.id} className="group bg-white border border-gray-200 rounded-none overflow-hidden hover:shadow-xl hover:border-[#C5A059]/30 transition-all duration-500">
              <div className="h-80 overflow-hidden relative">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                <div className="absolute inset-0 bg-[#0D2B45]/10 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-10">
                <div className="flex justify-between items-center mb-8">
                   <img src={p.logo} alt="Logo" className="h-5 opacity-80" />
                   <span className="text-[9px] font-bold text-[#C5A059] border border-[#C5A059]/30 px-3 py-1 rounded-none uppercase tracking-widest">
                     {p.category}
                   </span>
                </div>
                <h4 className="text-xl font-bold mb-8 text-[#0D2B45] leading-snug h-14 overflow-hidden">{p.title}</h4>
                
                <div className="flex gap-12 border-t border-gray-100 pt-8">
                  {p.stats.map((s, i) => (
                    <div key={i}>
                      <span className="text-2xl font-black text-[#0D2B45] block">{s.value}</span>
                      <p className="text-[9px] text-[#4A5E6F] font-medium uppercase tracking-widest mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};