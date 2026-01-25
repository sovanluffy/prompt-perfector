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
    /* Section Background: Soft Pearl (#F9F9F7) */
    <section className="py-24 px-[5%] bg-[#F9F9F7] border-t border-[#0D2B45]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
       <div className="flex flex-col-12 md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 gap-6 md:gap-0">
  
  {/* Title: Uses responsive text sizes */}
  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-[#0D2B45] text-center md:text-left leading-none">
    Our <span className="font-serif italic font-light text-[#C5A059]">Services</span>
  </h2>

  {/* Button: Smaller padding and font size on mobile */}
  <a 
    href="https://gojilabs.com/services/" 
    className="px-6 py-2.5 md:px-8 md:py-3 border-2 border-[#0D2B45] text-[#0D2B45] hover:bg-[#0D2B45] hover:text-white transition-all font-bold uppercase text-[9px] md:text-[10px] tracking-widest rounded-full whitespace-nowrap"
  >
    Explore Expertise
  </a>
  
</div>

        {/* Services List */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              /* Card: White body with Navy border on hover */
              className="flex flex-col md:flex-row group border border-[#0D2B45]/10 hover:border-[#0D2B45] transition-all duration-500 rounded-none bg-white shadow-sm hover:shadow-xl"
            >
              {/* Image Side */}
              <div className="md:w-1/3 overflow-hidden border-b md:border-b-0 md:border-r border-[#0D2B45]/10 group-hover:border-[#0D2B45] transition-colors relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  /* Subtle navy tint on the grayscale images */
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-[#0D2B45]/5 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Content Side */}
              <div className="md:w-2/3 p-12 md:p-20 flex flex-col justify-center">
                <h3 className="text-3xl font-bold uppercase tracking-tight mb-6 text-[#0D2B45]">
                  {service.title}
                </h3>
                <p className="text-[#4A5E6F] text-lg leading-relaxed mb-10 max-w-2xl font-medium">
                  {service.description}
                </p>
                <div>
                  <a 
                    href={service.link} 
                    /* CTA: Brushed Gold text with Navy underlined hover */
                    className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[2px] text-[#C5A059] border-b-2 border-transparent hover:border-[#0D2B45] pb-2 hover:gap-6 transition-all"
                  >
                    Partner with us <ArrowRight size={18} />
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