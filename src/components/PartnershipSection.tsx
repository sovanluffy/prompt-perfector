import React, { useState } from "react";
import { Play } from "lucide-react";

export const PartnershipSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    /* Background: Soft Pearl (#F9F9F7) */
    <section className="py-24 px-[5%] bg-[#F9F9F7]">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Content */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-[#0D2B45] mb-6 tracking-tighter uppercase">
            Lasting <span className="font-light italic text-[#C5A059]">Partnerships</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#546E7A] leading-relaxed font-medium">
            We don’t just work for you—we work with you. As your executive creative partner, 
            we take a collaborative approach to ensure your brand reaches its full potential.
          </p>
        </div>

        {/* Video Box Wrapper - Soft Rounded Corners (32px) */}
        <div className="max-w-5xl mx-auto relative aspect-video rounded-[32px] overflow-hidden bg-[#0D2B45] shadow-2xl group border border-[#0D2B45]/5">
          
          {/* Layer 1: Background Preview with Navy/Steel Tint */}
          {!isPlaying && (
            <div className="absolute inset-0 z-10">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-50 transition-transform duration-1000 group-hover:scale-105 grayscale"
                src="https://designindc.com/wp-content/uploads/DDC-Showreel-Cut-opt-prod-v2-preview.mp4"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D2B45]/40" />
            </div>
          )}

          {/* Layer 2: Main Video */}
          {isPlaying ? (
            <video
              controls
              autoPlay
              className="w-full h-full object-cover relative z-20 rounded-[32px]"
              src="https://designindc.com/wp-content/uploads/DDC-Showreel-NOV2025-720p-compressed.mp4"
            />
          ) : (
            /* Layer 3: Play Button - Fully Rounded (Pill/Circle) */
            <div 
              className="absolute inset-0 z-30 flex items-center justify-center cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              <div className="relative group/btn">
                {/* Soft Rounded Pulse */}
                <div className="absolute -inset-8 bg-[#C5A059]/15 rounded-full blur-2xl group-hover/btn:bg-[#C5A059]/25 transition-all duration-700 animate-pulse" />
                
                {/* The Button: Circular and Sophisticated */}
                <div className="w-24 h-24 bg-[#C5A059] rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-[0_15px_45px_rgba(197,160,89,0.4)] relative z-10 border-4 border-[#F9F9F7]">
                  <Play fill="#0D2B45" size={32} className="ml-1 text-[#0D2B45]" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Branding Detail - Rounded Decorative Element */}
        <div className="mt-12 flex justify-center items-center gap-6">
          <div className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#C5A059]">
            Excellence in Motion
          </span>
          <div className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
        </div>
      </div>
    </section>
  );
};