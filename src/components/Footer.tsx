import React from "react";
import { Linkedin, Facebook, Instagram, Twitter, Mail, Phone, ArrowUpRight } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D2B45] text-white pt-24 pb-12 px-[5%] font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP SECTION: BIG BRANDING & CALL TO ACTION */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-6">
              Let's create <br /> 
              <span className="text-[#C5A059]">something great.</span>
            </h2>
            <p className="text-white/50 text-sm font-medium max-w-sm leading-relaxed">
              We combine strategy, design, and technology to help brands navigate the digital landscape with confidence.
            </p>
          </div>
          
          <a 
            href="mailto:hello@ariyatvcorp.com" 
            className="group flex items-center gap-4 bg-[#C5A059] text-[#0D2B45] py-6 px-10 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-transform"
          >
            Start a Project
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        {/* MIDDLE SECTION: GRID NAVIGATION */}
        <div className="border border-white/10 rounded-[32px] overflow-hidden mb-20">
          <div className="grid md:grid-cols-3 border-b border-white/10">
            <FooterLink href="/services/web" text="Web Development" />
            <FooterLink href="/services/marketing" text="Digital Marketing" />
            <FooterLink href="/services/branding" text="Brand Identity" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4">
            <FooterLink href="/about" text="The Agency" />
            <FooterLink href="/portfolio" text="Our Work" />
            <FooterLink href="/careers" text="Careers" />
            <FooterLink href="/contact" text="Contact" />
          </div>
        </div>

        {/* CONTACT INFO BAR */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center py-10 border-b border-white/10 gap-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <ContactItem icon={<Mail size={16}/>} label="Email us" value="hello@ariya.com" href="mailto:hello@ariya.com" />
            <ContactItem icon={<Phone size={16}/>} label="Call us" value="+855 (0) 12 345 678" href="tel:+85512345678" />
          </div>

          <div className="flex gap-3">
            <SocialBox icon={<Linkedin size={18} />} href="#" />
            <SocialBox icon={<Facebook size={18} />} href="#" />
            <SocialBox icon={<Instagram size={18} />} href="#" />
          </div>
        </div>

        {/* BOTTOM SECTION: LEGAL */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
          <div className="flex gap-8 mb-4 md:mb-0">
            <p>© {currentYear} Ariya TV Corp. All Rights Reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-[#C5A059] transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-[#C5A059] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

// --- Helper Components ---

const FooterLink = ({ href, text }) => (
  <a 
    href={href} 
    className="px-8 py-10 text-[10px] font-black uppercase tracking-[0.2em] text-white/60 border-r border-white/10 last:border-r-0 hover:bg-white/5 hover:text-[#C5A059] transition-all text-center md:text-left flex items-center justify-between group"
  >
    {text}
    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
  </a>
);

const ContactItem = ({ icon, label, value, href }) => (
  <div className="flex flex-col gap-2">
    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#C5A059]">{label}</span>
    <a href={href} className="text-lg font-bold hover:text-[#C5A059] transition-colors">{value}</a>
  </div>
);

const SocialBox = ({ icon, href }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-[#0D2B45] hover:bg-[#C5A059] hover:border-[#C5A059] transition-all"
  >
    {icon}
  </a>
);