import React from 'react';

const Testimonial = () => {
  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-[900px] mx-auto text-center">
        <h2 className="text-[#C5A059] uppercase tracking-[0.2em] font-bold text-sm mb-12">
          Partner Feedback
        </h2>
        <p className="text-2xl md:text-3xl font-light italic leading-relaxed mb-10">
          “Goji Labs is one of the best UX agencies I’ve worked with. They’re patient, flexible, and incredibly knowledgeable about design. They consistently delivered thoughtful solutions.”
        </p>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-gray-800 rounded-full mb-4 overflow-hidden border-2 border-[#C5A059]">
            <img 
              src="https://gojilabs.com/wp-content/uploads/2025/11/jake-sisskind-100x100.webp" 
              alt="Jake Sisskind" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-bold text-lg">Jake Sisskind</p>
          <p className="text-[#C5A059] text-xs uppercase tracking-widest mt-1">Product Lead</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;