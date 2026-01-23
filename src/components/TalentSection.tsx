import React from "react";
import "./TalentSection.css";

const TalentSection = () => {
  return (
    <section className="talent-section">
      {/* 1. Header Area */}
      <div className="talent-intro">
        <h2 className="talent-title">
          <span className="weight-light">Elite Talent,</span> Unmatched Creativity
        </h2>
        <p className="talent-subtitle">
          We cultivate a team of top local and global talent, united by diverse backgrounds, 
          experiences, and perspectives. At Design In DC, diversity fuels innovation.
        </p>
      </div>

      {/* 2. The Interactive Network Container */}
      <div className="network-container">
        
        {/* Step 01: Top Talent Card */}
        <div className="network-box box-left">
          <img 
            src="https://designindc.com/wp-content/uploads/talent-new-10-1-768x598.png" 
            alt="Top Creative Talent" 
            className="bg-img" 
          />
          <div className="box-overlay">
            <span className="step-tag">01</span>
            <h3 className="box-title">Top Talent</h3>
            <p className="box-text">We source top creative professionals from around the world to bring the best talent to your projects.</p>
            {/* Curved Arrow (Desktop Only via CSS) */}
            <div className="yellow-arrow arrow-to-center">
              <svg width="80" viewBox="0 0 92 63" fill="none">
                <path d="M74.5 12.3C63.9 10.9 54.7 10.8 45.6 12.3C31.7 14.6 20 21.3 10.5 32C6.7 36.3 3.8 41.4 1.9 47C0.5 51.1 0 55.4 0.9 59.9" stroke="#FFCB11" strokeWidth="3" strokeLinecap="round"/>
                <path d="M74.5 12.3L65 5M74.5 12.3L85 18" stroke="#FFCB11" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Step 02: Center Hub with Running Border */}
        <div className="hub-wrapper">
          <div className="running-border"></div>
          <div className="center-hub">
            <div className="hub-content">
              <span className="hub-number">02</span>
              <h2 className="hub-logo">
                DESIGN <span className="in-circle">in</span>
              </h2>
              <p className="hub-text">
                Our thorough screening and vetting process ensures that only the best talent enters the Design In Network.
              </p>
              <a href="#learn-more" className="hub-link">Learn more</a>
            </div>
          </div>
        </div>

        {/* Step 03: Your Brand Card */}
        <div className="network-box box-right">
          <img 
            src="https://designindc.com/wp-content/uploads/cin2323423-768x598.png" 
            alt="Your Brand Integration" 
            className="bg-img" 
          />
          <div className="box-overlay">
            <span className="step-tag">03</span>
            <h3 className="box-title">Your Brand</h3>
            <p className="box-text">Selected talent becomes an extension of your team, working together to elevate your brand.</p>
            {/* Curved Arrow (Desktop Only via CSS) */}
            <div className="yellow-arrow arrow-from-center">
              <svg width="80" viewBox="0 0 92 63" fill="none" style={{ transform: 'scaleX(-1)' }}>
                <path d="M74.5 12.3C63.9 10.9 54.7 10.8 45.6 12.3C31.7 14.6 20 21.3 10.5 32C6.7 36.3 3.8 41.4 1.9 47C0.5 51.1 0 55.4 0.9 59.9" stroke="#FFCB11" strokeWidth="3" strokeLinecap="round"/>
                <path d="M74.5 12.3L65 5M74.5 12.3L85 18" stroke="#FFCB11" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TalentSection;