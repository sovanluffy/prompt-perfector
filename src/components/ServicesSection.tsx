import React from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "App & Software Development",
    description: "You’ve built something that works, now let’s make it something people truly want to use. We develop scalable mobile, web, and custom software products with a clear focus on usability, performance, and long-term growth.",
    image: "https://gojilabs.com/wp-content/uploads/2025/09/Development_2.webp",
    link: "https://gojilabs.com/services/category/software-development/"
  },
  {
    title: "UI/UX Design",
    description: "We turn functionality into intuitive, compelling user experiences. Through research, design systems, and thoughtful interactions, we help you shape products that are not only easy to use, but built to last.",
    image: "https://gojilabs.com/wp-content/uploads/2025/09/Design_2.webp",
    link: "https://gojilabs.com/services/category/ux-ui-design/"
  },
  {
    title: "Product Strategy Consulting",
    description: "The strongest products start with the right plan. Our strategy work helps teams clarify their vision, validate ideas early, and prioritize what will actually move the needle, before investing in full-scale development.",
    image: "https://gojilabs.com/wp-content/uploads/2025/09/Strategy_2.webp",
    link: "https://gojilabs.com/services/category/product-management/"
  }
];

export const ServicesSection = () => {
  return (
    <section className="py-24 px-[5%] bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl font-black uppercase tracking-tighter">
            Our <span className="font-light text-gray-400">Services</span>
          </h2>
          <a 
            href="https://gojilabs.com/services/" 
            className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-all font-bold uppercase text-[10px] tracking-widest rounded-none"
          >
            See all Services
          </a>
        </div>

        {/* Services List */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex flex-col md:flex-row group border border-gray-100 hover:border-black transition-colors duration-500 rounded-none bg-[#fafafa]"
            >
              {/* Image Side */}
              <div className="md:w-1/3 overflow-hidden border-b md:border-b-0 md:border-r border-gray-100 group-hover:border-black transition-colors">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content Side */}
              <div className="md:w-2/3 p-10 md:p-16 flex flex-col justify-center bg-white">
                <h3 className="text-3xl font-black uppercase tracking-tight mb-6">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
                  {service.description}
                </p>
                <div>
                  <a 
                    href={service.link} 
                    className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[2px] border-b-2 border-black pb-1 hover:gap-6 transition-all"
                  >
                    Learn more <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};