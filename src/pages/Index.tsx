import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { EventsSection } from "@/components/EventsSection";
import { DeveloperSection } from "@/components/DeveloperSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <ExperienceSection />
        <EventsSection />
        <DeveloperSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
