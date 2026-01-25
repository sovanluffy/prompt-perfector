import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Search, TestTube, BarChart, Users, MessageSquare } from 'lucide-react';

const services = [
  {
    title: "UI UX Design",
    desc: "We design digital products that make complex interactions simple and engaging. Built to drive adoption and retention.",
    icon: <Layout size={32} />
  },
  {
    title: "Usability Testing",
    desc: "Validate designs through real-world user testing. Ensure your product delivers exactly what users need.",
    icon: <TestTube size={32} />
  },
  {
    title: "UX Auditing",
    desc: "Identify friction points keeping your product from performing. Actionable recommendations for SaaS and financial tools.",
    icon: <Search size={32} />
  },
  {
    title: "Competitor Analysis",
    desc: "Reveal opportunities for differentiation by benchmarking usability, workflows, and UI patterns.",
    icon: <BarChart size={32} />
  },
  {
    title: "UX Research",
    desc: "Turn assumptions into data-driven decisions. Build products aligned with real user needs.",
    icon: <Users size={32} />
  },
  {
    title: "Design Consulting",
    desc: "Expert guidance to refine usability, visual design, and strengthen alignment with business goals.",
    icon: <MessageSquare size={32} />
  }
];

const ServiceGrid = () => {
  return (
    <section className="px-6 md:px-20 py-24 bg-gray-50/50">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-black mb-2">Our Specialized Services</h2>
          <div className="w-16 h-1 bg-[#C5A059]"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[40px] bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all group"
            >
              <div className="text-[#C5A059] mb-6 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-8">{s.desc}</p>
              <button className="font-bold text-xs uppercase tracking-widest text-black group-hover:text-[#C5A059] transition-colors">
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;