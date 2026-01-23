import React, { useState } from "react";
import { Play } from "lucide-react";

export const PartnershipSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-16 px-[5%] bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header Content */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4 tracking-tight">
            Lasting <span className="font-light text-gray-400">Partnerships</span>
          </h2>
          <p className="max-w-xl mx-auto text-base md:text-md text-gray-500 leading-relaxed">
At Design In DC, we don’t just work for you—we work with you. As your creative partner, we take a collaborative approach to ensure your brand reaches its full potential. Whether you're a startup or a Fortune 500 company, we tailor our strategies with flexible plans that scale with you.           </p>
        </div>

        {/* Smaller Video Box Wrapper */}
        {/* Changed max-w-6xl to max-w-3xl to make the video smaller */}
        <div className="max-w-6xl mx-auto relative aspect-video rounded-[20px] overflow-hidden bg-black shadow-lg group">
          
          {/* Layer 1: Background Preview */}
          {!isPlaying && (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
              src="https://designindc.com/wp-content/uploads/DDC-Showreel-Cut-opt-prod-v2-preview.mp4"
            />
          )}

          {/* Layer 2: Main Video */}
          {isPlaying ? (
            <video
              controls
              autoPlay
              className="w-full h-full object-cover relative z-20"
              src="https://designindc.com/wp-content/uploads/DDC-Showreel-NOV2025-720p-compressed.mp4"
            />
          ) : (
            /* Layer 3: Play Button (Smaller for smaller video) */
            <div 
              className="absolute inset-0 z-30 flex items-center justify-center cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              <div className="w-16 h-12 md:w-20 md:h-14 bg-white rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-[#FFCB11] group-hover:scale-110 shadow-md">
                <Play fill="black" size={24} className="ml-1 text-black" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};