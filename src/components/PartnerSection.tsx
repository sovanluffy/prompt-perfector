import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import "./StatSection.css";
import Video from "@/assets/tinyvid_optimized_showreel_2.mp4"

const StatSection: React.FC = () => {
  const { lang } = useLanguage();

const content = {
    KH: {
      tag: "ស្ថិតិគម្រោង",
      headline: "ការរចនាបទពិសោធន៍ឌីជីថល",
      description: "បេសកកម្មរបស់យើងគឺជំរុញការលូតលាស់នៃអាជីវកម្មរបស់អ្នក តាមរយៈការរចនាគេហទំព័រ និងកម្មវិធីទូរស័ព្ទដែលមានលក្ខណៈទំនើប កម្រិតខ្ពស់ និងផ្តល់នូវបទពិសោធន៍អ្នកប្រើប្រាស់យ៉ាងរលូនបំផុត។ យើងរួមបញ្ចូលគ្នានូវសោភ័ណភាពសិល្បៈ ជាមួយនឹងបច្ចេកវិទ្យាឈានមុខគេ ដើម្បីធានាថាគ្រប់ផលិតផលឌីជីថលទាំងអស់ មិនត្រឹមតែស្រស់ស្អាតប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងមានប្រសិទ្ធភាពខ្ពស់ក្នុងការបង្កើនទំនុកចិត្ត និងការលក់សម្រាប់ម៉ាកយីហោរបស់អ្នក។",
      video1: { title: "ការរចនាគេហទំព័រ", desc: "បទពិសោធន៍អ្នកប្រើប្រាស់កម្រិតខ្ពស់" },
      video2: { title: "កម្មវិធីទូរស័ព្ទ", desc: "ដំណោះស្រាយទំនើបសម្រាប់អាជីវកម្ម" },
      stats: [
        { value: "98%", label: "អត្រាការពេញចិត្ត" },
        { value: "35%+", label: "ការកើនឡើងការលក់" },
        { value: "60+", label: "អ្នកជំនាញក្នុងក្រុម" },
        { value: "500M+", label: "វិនិយោគសរុប" },
        { value: "120+", label: "គម្រោងបានបញ្ចប់" }, // New Idea Added
      ],
    },
    EN: {
      tag: "PROJECT STATS",
      headline: "Digital Experience Design",
      description: "Our mission is to empower your business growth through the creation of sophisticated digital ecosystems. We specialize in high-end web and mobile solutions that prioritize seamless user experiences and cutting-edge performance. By merging artistic vision with strategic executive functionality, we ensure that every pixel serves a purpose—transforming your brand’s digital presence into a powerful tool for customer engagement, operational efficiency, and sustainable market scaling.",
      video1: { title: "Web Design", desc: "High-end user experiences" },
      video2: { title: "Mobile Apps", desc: "Modern business solutions" },
      stats: [
        { value: "98%", label: "Customer Satisfaction" },
        { value: "35%+", label: "Conversion Boost" },
        { value: "60+", label: "Team Experts" },
        { value: "500M+", label: "Total Raised" },
        { value: "120+", label: "Projects Completed" }, // New Idea Added
      ],
    },
  };

  const t = content[lang];

  return (
    <section className="premium-stat-section">
      <div className="premium-grid">
        
        {/* HEADER AREA - Shows first on mobile */}
        <div className="mobile-header-order">
          <AnimatePresence mode="wait">
            <motion.div 
              key={lang}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-content"
            >
              <span className="angkor-tag">{t.tag}</span>
              <h2 className={lang === 'KH' ? "kh-headline-big" : "en-headline-big"}>{t.headline}</h2>
              <p className="premium-desc">{t.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* VIDEO AREA - Shows under Title on mobile */}
        <div className="video-sticky-column mobile-video-order">
          <div className="video-stack">
            <div className="large-video-card">
              <video 
                className="premium-video" 
                src="https://designindc.com/wp-content/uploads/Design-In-DC-your-creative-agency-partner-2.mp4" 
                autoPlay playsInline muted loop 
              />
              <div className="video-info-overlay">
                <h4>{t.video1.title}</h4>
                <p>{t.video1.desc}</p>
              </div>
            </div>

            <div className="large-video-card">
              <video 
                className="premium-video" 
                src={Video}
                autoPlay playsInline muted loop 
              />
              <div className="video-info-overlay">
                <h4>{t.video2.title}</h4>
                <p>{t.video2.desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* STATS AREA - Shows last on mobile */}
        <div className="mobile-stats-order">
          <div className="bento-premium-grid">
            {t.stats.map((stat, i) => (
              <div key={i} className="bento-cell-large">
                <span className="bento-number-big">{stat.value}</span>
                <span className="bento-text-big">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default StatSection;