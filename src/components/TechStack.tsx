import React from "react";
import "./TechStack.css";

const skills = [
  { name: "GitHub", url: "https://tse4.mm.bing.net/th/id/OIP.gqAscdGf1RlMH8259XULHAHaFT?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Ruby on Rails", url: "https://gojilabs.com/wp-content/uploads/2025/08/rails.webp" },
  { name: "Node.js", url: "https://gojilabs.com/wp-content/uploads/2025/08/nodejs.webp" },
  { name: "React", url: "https://gojilabs.com/wp-content/uploads/2025/08/react.webp" },
  { name: "Next.js", url: "https://cdn.freelogovectors.net/wp-content/uploads/2023/09/next-js-logo-freelogovectors.net_.png" },
  { name: "iOS", url: "https://static.vecteezy.com/system/resources/previews/016/460/762/original/ios-os-logo-top-operating-system-signs-free-png.png" },
  { name: "Redis", url: "https://gojilabs.com/wp-content/uploads/2025/08/redis_v2.webp" },
  { name: "Android", url: "https://gojilabs.com/wp-content/uploads/2025/08/android_v2.webp" },
  { name: "Figma", url: "https://gojilabs.com/wp-content/uploads/2025/08/figma.webp" },
  { name: "AWS", url: "https://gojilabs.com/wp-content/uploads/2025/08/aws_v2.webp" },
  { name: "Linear", url: "https://tse1.mm.bing.net/th/id/OIP.9vIlyvOCGUSTtxLAtVeZMgHaDs?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Notion", url: "https://gojilabs.com/wp-content/uploads/2025/08/notion.webp" },
];

export const TechStack = () => {
  return (
    <section className="tech-section">
      <div className="tech-container">
        <div className="tech-header">
          <span className="tech-tag">Tools & Technologies</span>
          <h2 className="tech-title">Our <span className="w-light text-gray-400">Tech Stack</span></h2>
          <p className="tech-desc">
            We use industry-leading tools and languages to build scalable, high-performance digital products.
          </p>
        </div>

        <div className="tech-grid">
          {skills.map((skill, index) => (
            <div key={index} className="tech-card">
              <div className="icon-box">
                <img src={skill.url} alt={skill.name} className="tech-icon" />
              </div>
              <span className="tech-label">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};