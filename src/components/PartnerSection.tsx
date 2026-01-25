import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext"; // Adjust path as needed
import "./PartnerSection.css";

const content = {
  EN: {
    heading: "Your Creative Growth Partner",
    highlight: "Creative",
    description: "We aren’t just another agency—we’re an extension of your team. We blend strategy-led design with high-performance development to scale your vision and capture your market.",
    button: "Book a Demo"
  },
  KH: {
    heading: "ដៃគូរីកចម្រើនផ្នែកច្នៃប្រឌិតរបស់អ្នក",
    highlight: "ច្នៃប្រឌិត",
    description: "យើងមិនមែនគ្រាន់តែជាភ្នាក់ងារផ្សេងទៀតនោះទេ យើងគឺជាផ្នែកបន្ថែមនៃក្រុមរបស់អ្នក។ យើងរួមបញ្ចូលគ្នានូវការរចនាដែលដឹកនាំដោយយុទ្ធសាស្ត្រ ជាមួយនឹងការអភិវឌ្ឍន៍ដែលមានប្រសិទ្ធភាពខ្ពស់ ដើម្បីពង្រីកចក្ខុវិស័យរបស់អ្នក។",
    button: "កក់ការបង្ហាញ"
  }
};

export const PartnerSection = () => {
  const { lang } = useLanguage();
  const t = content[lang]; // Shortcut for translation

  return (
    <section className="partner-section">
      <div className="partner-container">
        
        {/* BLOCK 1: Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="partner-heading"
        >
          {/* Handled for Khmer/English structure */}
          {lang === 'EN' ? (
            <>Your <span className="gold-text">{t.highlight}</span> <br /> Growth Partner</>
          ) : (
            <>{t.heading}</>
          )}
        </motion.h2>

        {/* BLOCK 2: Media (Video) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="partner-media"
        >
          <div className="video-card">
            <video autoPlay loop muted playsInline className="main-video">
              <source 
                src="https://designindc.com/wp-content/uploads/Design-In-DC-your-creative-agency-partner-2.mp4" 
                type="video/mp4" 
              />
            </video>
          </div>
          <div className="decorative-glow"></div>
        </motion.div>

        {/* BLOCK 3: Description and Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="partner-info"
        >
          <p className="partner-desc">{t.description}</p>
          <div className="partner-actions">
            <button className="btn-navy">{t.button}</button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};