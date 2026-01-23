import React from "react";
import { motion } from "framer-motion";
import "./PartnerSection.css";

const partnerLogos = [
  "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/nnl-10.png",
  "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/nnl-9.png",
  "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/nnl-8.png",
  "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/nnl-6.png",
  "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/nnl-4.png",
  "https://cdn-ileaegf.nitrocdn.com/CCyvPKRoReTMPnpmmYkffMayDEuKhSkA/assets/images/optimized/rev-07b8df1/designindc.com/wp-content/uploads/nnl-3.png",
];

export const PartnerSection = () => {
  return (
    <section className="partner-section">
      <div className="partner-container">
        
        {/* Content Side */}
        <div className="partner-content">
          <h2 className="partner-heading">
            Your <span className="gold-text">Creative</span> <br /> 
            Growth Partner
          </h2>
          
          {/* On Mobile, Video appears here via CSS order or placement */}
          <div className="mobile-video-block">
             <div className="video-inner">
                <video autoPlay loop muted playsInline>
                  <source src="https://designindc.com/wp-content/uploads/Design-In-DC-your-creative-agency-partner-2.mp4" type="video/mp4" />
                </video>
             </div>
          </div>

          <p className="partner-desc">
            We aren’t just another agency—we’re an extension of your team. 
            With strategy-led design, development, and marketing.
          </p>
          
          <div className="partner-actions">
            <button className="btn-gold">Book a Demo</button>
          </div>
        </div>

        {/* Desktop Video Side (Hidden on Mobile) */}
        <div className="desktop-video-wrapper">
          <div className="video-inner">
            <video autoPlay loop muted playsInline>
              <source src="https://designindc.com/wp-content/uploads/Design-In-DC-your-creative-agency-partner-2.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

      </div>

      {/* Logo Ticker */}
      <div className="logo-ticker">
        <motion.div 
          className="logo-track"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        >
          {[...partnerLogos, ...partnerLogos].map((logo, i) => (
            <img key={i} src={logo} alt="Partner" className="ticker-img" />
          ))}
        </motion.div>
      </div>
    </section>
  );
};