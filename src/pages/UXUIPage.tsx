import React from 'react';
import Navigation from '../components/Navigation';
import {Footer }from '../components/Footer';
import { HeroSection as Hero } from '../components/uxui/Herosection';
import ServiceGrid from '../components/uxui/ServiceGrid';
import Testimonial from '../components/uxui/Testimonial';

const UXUIPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="flex-grow pt-20">
        <Hero />
        
        {/* Logo Ticker (using the names from your HTML) */}
        <div className="py-12 border-y border-gray-50 flex flex-wrap justify-around gap-10 opacity-30 grayscale items-center px-10">
           <span className="font-black text-2xl tracking-tighter">VALARA</span>
           <span className="font-black text-2xl tracking-tighter">WWF</span>
           <span className="font-black text-2xl tracking-tighter">WHO</span>
           <span className="font-black text-2xl tracking-tighter">MURAL</span>
           <span className="font-black text-2xl tracking-tighter">ANIMOCA</span>
        </div>

        <ServiceGrid />
        <Testimonial />
      </main>

      <Footer />
    </div>
  );
};

export default UXUIPage;