import React from "react";
import { Linkedin, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-[5%]">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Row: Service Navigation */}
        <div className="border border-[#333] mb-12">
          <div className="grid md:grid-cols-3 border-b border-[#333]">
            <FooterLink href="/software-development" text="App & Software Development" />
            <FooterLink href="/ux-ui-design" text="UI/UX Design" />
            <FooterLink href="/product-management" text="Product Strategy Consulting" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4">
            <FooterLink href="/press" text="Press" />
            <FooterLink href="/about/faq" text="FAQ" />
            <FooterLink href="/templates" text="Templates" />
            <FooterLink href="/areas-we-serve" text="Locations" />
          </div>
        </div>

        {/* Middle Row: Contact & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center py-12 border-b border-[#333]">
          
          {/* "Say Hi" & Animation placeholder */}
          <div className="flex items-center gap-4 mb-8 md:mb-0 group cursor-pointer">
            <div className="w-10 h-10 border border-[#444] flex items-center justify-center transition-colors group-hover:bg-[#FFCB11]">
               <SmileIcon />
            </div>
            <span className="text-2xl font-bold tracking-tighter uppercase transition-colors group-hover:text-[#FFCB11]">Say hi!</span>
          </div>

          {/* Social Icons - Sharp Borders */}
          <div className="flex gap-4">
            <SocialBox icon={<Linkedin size={20} />} href="https://linkedin.com/company/goji-labs" />
            <SocialBox icon={<Twitter size={20} />} href="https://twitter.com/gojilabs" />
            <SocialBox icon={<Instagram size={20} />} href="https://instagram.com/goji_labs" />
          </div>
        </div>

        {/* Bottom Row: Legal & Contact Info */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-widest">
          <div className="flex flex-col md:flex-row gap-6 mb-6 md:mb-0">
            <a href="mailto:hello@gojilabs.com" className="text-lg text-white lowercase tracking-normal hover:text-[#FFCB11] transition-colors">hello@gojilabs.com</a>
            <a href="tel:12137877640" className="text-lg text-white lowercase tracking-normal hover:text-[#FFCB11] transition-colors">+1 (213) 787-7640</a>
          </div>
          <p>
            Ⓒ 2026 Goji Labs LLC | <a href="/privacy-and-terms" className="hover:text-white underline decoration-1 underline-offset-4">Privacy & Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Sub-components for Cleanliness ---

const FooterLink = ({ href, text }: { href: string; text: string }) => (
  <a 
    href={href} 
    className="px-6 py-6 text-[11px] font-black uppercase tracking-wider text-gray-400 border-r border-[#333] last:border-r-0 hover:bg-[#111] hover:text-white transition-all text-center md:text-left"
  >
    {text}
  </a>
);

const SocialBox = ({ icon, href }: { icon: React.ReactNode; href: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-12 h-12 border border-[#333] flex items-center justify-center text-gray-400 hover:text-black hover:bg-white transition-all"
  >
    {icon}
  </a>
);

const SmileIcon = () => (
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 3C8.82031 3 3 8.82031 3 16C3 23.1797 8.82031 29 16 29C23.1797 29 29 23.1797 29 16C29 8.82031 23.1797 3 16 3ZM16 27C9.92578 27 5 22.0742 5 16C5 9.92578 9.92578 5 16 5C22.0742 5 27 9.92578 27 16C27 22.0742 22.0742 27 16 27Z" fill="currentColor"/>
      <path d="M10 13.5C10 12.6719 10.6719 12 11.5 12C12.3281 12 13 12.6719 13 13.5C13 14.3281 12.3281 15 11.5 15C10.6719 15 10 14.3281 10 13.5Z" fill="currentColor"/>
      <path d="M19 13.5C19 12.6719 19.6719 12 20.5 12C21.3281 12 22 12.6719 22 13.5C22 14.3281 21.3281 15 20.5 15C19.6719 15 19 14.3281 19 13.5Z" fill="currentColor"/>
      <path d="M21.8663 19.5C20.58 21.7238 18.4413 23 16 23C13.5588 23 11.4213 21.725 10.135 19.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
    </svg>
);