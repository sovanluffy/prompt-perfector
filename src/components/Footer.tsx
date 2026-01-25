import React from "react";
import { Linkedin, Facebook, Instagram, Mail, Phone, ArrowUpRight } from "lucide-react";
import "./Footer.css";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* TOP SECTION: BIG BRANDING */}
        <div className="footer-top">
          <div className="footer-cta-text">
            <h2 className="footer-heading">
              Let's create <br /> 
              <span className="serif-gold">something great.</span>
            </h2>
            <p className="footer-subtext">
              We combine strategy, design, and technology to help brands navigate the digital landscape with confidence and elegance.
            </p>
          </div>
          
          <div className="footer-cta-action">
            <a href="mailto:hello@ariya.com" className="btn-gold-solid">
              Start a Project
              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>

        {/* MIDDLE SECTION: CLEAN GRID */}
        <div className="footer-nav-grid">
          <div className="nav-column">
            <h4 className="nav-label">Services</h4>
            <FooterLink href="#" text="Web Development" />
            <FooterLink href="#" text="Digital Marketing" />
            <FooterLink href="#" text="Brand Identity" />
          </div>
          <div className="nav-column">
            <h4 className="nav-label">Company</h4>
            <FooterLink href="#" text="The Agency" />
            <FooterLink href="#" text="Our Work" />
            <FooterLink href="#" text="Careers" />
          </div>
          <div className="nav-column">
            <h4 className="nav-label">Connect</h4>
            <div className="contact-details">
              <a href="mailto:hello@ariya.com" className="contact-link">hello@ariya.com</a>
              <a href="tel:+85512345678" className="contact-link">+855 12 345 678</a>
            </div>
            <div className="social-row">
              <SocialIcon icon={<Linkedin size={20} />} href="#" />
              <SocialIcon icon={<Instagram size={20} />} href="#" />
              <SocialIcon icon={<Facebook size={20} />} href="#" />
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: LEGAL */}
        <div className="footer-bottom">
          <p className="copyright">© {currentYear} Ariya TV Corp. Built for Excellence.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

// --- Sub-components for Cleanliness ---

const FooterLink = ({ href, text }) => (
  <a href={href} className="footer-nav-link group">
    {text}
    <ArrowUpRight size={14} className="link-arrow" />
  </a>
);

const SocialIcon = ({ icon, href }) => (
  <a href={href} className="social-circle-link">
    {icon}
  </a>
);