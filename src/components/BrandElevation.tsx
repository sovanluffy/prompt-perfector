import React from "react";
import "./BrandElevation.css";

const services = [
  {
    title: "App Development",
    image: "https://designindc.com/wp-content/uploads/appdev-udp-2x.webp",
    list: ["Web App Development", "Mobile App Development", "Portal Development", "CRM Integration", "React & Node.js"]
  },
  {
    title: "Branding",
    image: "https://designindc.com/wp-content/uploads/br-ev-new-x2-4.jpg",
    list: ["Brand Development", "Logo Design", "Brand Guidelines", "Brand Identity", "Rebranding Services"]
  },
  {
    title: "Web Design",
    image: "https://designindc.com/wp-content/uploads/website-udp-2x.webp",
    list: ["Website Design", "WordPress", "E-commerce", "Hosting", "Landing Pages"]
  },
  {
    title: "Video & Photo",
    image: "https://designindc.com/wp-content/uploads/videophoto-udp-2x.webp",
    list: ["Video Production", "Post Editing", "Commercials", "3D Animation", "Motion Graphics"]
  },
  {
    title: "Digital Marketing",
    image: "https://designindc.com/wp-content/uploads/br-ev-new-x2-2.jpg",
    list: ["Marketing Strategy", "SEO", "Paid Ad Campaigns", "Social Media", "Email Marketing"]
  },
  {
    title: "Graphic Design",
    image: "https://designindc.com/wp-content/uploads/graphicdesign-udp-2x.webp",
    list: ["Ad Creative", "Social Media Design", "Presentation Design", "Illustrations", "Print & Packaging"]
  }
];

export const BrandElevation = () => {
  // We double the array to ensure the loop never shows a gap
  const infiniteServices = [...services, ...services];

  return (
    <section className="elevation-section">
      <div className="elevation-header">
        <h2 className="elevation-title">
          <span className="w-light">Beyond Websites—</span><br />
          A Full 360° Approach
        </h2>
      </div>

      <div className="slider-container">
        <div className="infinite-track">
          {infiniteServices.map((item, index) => (
            <div key={index} className="elevation-card">
              <img src={item.image} alt={item.title} className="card-img" />
              <div className="card-label-top">{item.title}</div>
              
              <div className="card-hover-overlay">
                <h3 className="overlay-title">{item.title}</h3>
                <ul className="overlay-list">
                  {item.list.map((li, i) => (
                    <li key={i}>{li}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};