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
    <section className="py-20 px-[5%] bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-5xl font-black uppercase tracking-tighter">
            Our <span className="font-light text-gray-400">Work</span>
          </h2>
          <button className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-all font-bold uppercase text-xs rounded-none">
            See all Work
          </button>
        </div>

        {/* Featured Premium Card - SHARP CORNERS */}
        <div className="flex flex-col md:flex-row bg-black text-white rounded-none overflow-hidden mb-10">
          <div className="md:w-3/5 overflow-hidden">
            <img 
              src="https://gojilabs.com/wp-content/uploads/2024/10/predictionstrike-card-large_v2.webp" 
              alt="PredictionStrike" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0"
            />
          </div>
          <div className="md:w-2/5 p-12 flex flex-col justify-center">
            <img src="https://gojilabs.com/wp-content/uploads/2025/09/logo-prediction-strike-hor-inverted.webp" className="h-8 w-fit mb-8" alt="Logo" />
            <h3 className="text-3xl font-bold mb-6 leading-tight">We Designed the World’s First Sports Stock Exchange.</h3>
            <div className="flex gap-10 mb-10">
              <div className="stat-item">
                <span className="text-3xl font-black text-[#FFCB11] block">3,637%</span>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Increase in Sessions</p>
              </div>
              <div className="stat-item">
                <span className="text-3xl font-black text-[#FFCB11] block">1,305%</span>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Deposits Over $100</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-[#FFCB11] font-bold uppercase text-xs tracking-widest hover:gap-4 transition-all">
              Read Case Study <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Smaller Grid - SHARP CORNERS */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div key={p.id} className="group bg-gray-50 border border-gray-100 rounded-none overflow-hidden hover:border-black transition-colors">
              <div className="h-80 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                   <img src={p.logo} alt="Logo" className="h-6" />
                   <span className="text-[10px] font-bold bg-gray-200 px-3 py-1 rounded-none uppercase tracking-widest">{p.category}</span>
                </div>
                <h4 className="text-xl font-bold mb-6 h-14 overflow-hidden">{p.title}</h4>
                <div className="flex gap-8">
                  {p.stats.map((s, i) => (
                    <div key={i}>
                      <span className="text-xl font-black block">{s.value}</span>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{s.label}</p>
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