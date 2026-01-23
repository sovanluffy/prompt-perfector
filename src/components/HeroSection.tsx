import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center section-padding pt-32 relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]" />
      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8"
        >
          <Sparkles size={16} />
          <span>Building things people actually love</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-balance"
        >
          We craft digital
          <br />
          <span className="hero-gradient-text">experiences</span> that
          <br />
          feel like home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance"
        >
          No corporate fluff. No endless meetings. Just a small team of humans 
          who genuinely care about making your ideas come to life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="rounded-full px-8 gap-2 text-base">
            Let's Build Together
            <ArrowRight size={18} />
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8 text-base">
            See Our Work
          </Button>
        </motion.div>

        {/* Floating elements for visual interest */}
        <div className="relative mt-16 md:mt-24">
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 md:left-20 top-0 w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-secondary opacity-60"
          />
          <motion.div
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 md:right-20 top-10 w-12 h-12 md:w-20 md:h-20 rounded-full bg-primary/20"
          />
          <motion.div
            animate={{ y: [-5, 15, -5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/4 bottom-0 w-8 h-8 md:w-16 md:h-16 rounded-xl bg-accent/30"
          />
        </div>
      </div>
    </section>
  );
};
