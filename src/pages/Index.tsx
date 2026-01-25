import Navigation from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { PartnerSection } from "@/components/PartnerSection"; // Fixed named import
import { PartnershipSection } from "@/components/PartnershipSection"; 
import { ServicesSection } from "@/components/ServicesSection";
import { BrandElevation } from "@/components/BrandElevation";
import TalentSection from "@/components/TalentSection"; 
import { TechStack } from "@/components/TechStack"; 
import { Footer } from "@/components/Footer";

/**
 * Ariya Executive Landing Page
 * Optimized for clean typography, executive navy/gold theme, 
 * and a high-conversion "Results First" content flow.
 */
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Floating Pill Navigation */}
      <Navigation />
      
      <main>
        {/* Visual Impact: 3D Golden Wave & Primary Value Prop */}
        <HeroSection />
        
        {/* 1. Results First: Social proof and trusted partners */}
        <PartnerSection /> 
        
        {/* Team & Expertise: Showcasing the talent behind the work */}
        <TalentSection />
        
        {/* 2. Engagement: High-fidelity video partnership overview */}
        <PartnershipSection /> 
        
        {/* Capability: Core design and development offerings */}
        <ServicesSection />
        
        {/* Brand Strategy: Deep dive into executive brand elevation */}
        <BrandElevation />
        
        {/* 3. Logic & Tools: The technical stack and development standards */}
        <TechStack /> 
      </main>

      {/* Corporate Footer */}
      <Footer />
    </div>
  );
};

export default Index;