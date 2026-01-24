import Navigation from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { PartnerSection } from "@/components/PartnerSection";
import { PartnershipSection } from "@/components/PartnershipSection"; 
import { PortfolioSection } from "@/components/PortfolioSection"; // New Import
import { ServicesSection } from "@/components/ServicesSection";
import { BrandElevation } from "@/components/BrandElevation";
import { ProcessSection } from "@/components/ProcessSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import TalentSection from "@/components/TalentSection"; 
import { TechStack } from "@/components/TechStack"; 
import { EventsSection } from "@/components/EventsSection";
import { DeveloperSection } from "@/components/DeveloperSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen  bg-background">
      <Navigation />
      <main>
        <HeroSection />
        
        {/* 1. Results First: Show the work early */}
        <PortfolioSection /> 
                <PartnerSection /> {/* Trusted By Logo Cloud */}

        
        <TalentSection />
        
        {/* 2. Engagement: The Video Partnership Section */}
        <PartnershipSection /> 
        
        <ServicesSection />
        <BrandElevation />
        
        {/* 3. Logic & Tools: How you do it */}
       
        <TechStack /> 

       
      </main>
      <Footer />
    </div>
  );
};

export default Index;