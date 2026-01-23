import { motion } from "framer-motion";
import { Palette, Code2, Rocket } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Design That Delights",
    description:
      "We create interfaces that feel intuitive and look stunning. No cookie-cutter templates—just designs that truly represent your brand.",
  },
  {
    icon: Code2,
    title: "Code That Works",
    description:
      "Clean, maintainable code that scales with your business. We obsess over the details so you don't have to.",
  },
  {
    icon: Rocket,
    title: "Launch With Confidence",
    description:
      "From idea to production, we're with you every step. We don't disappear after launch—we're just getting started.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What we're really good at
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            No fluff. Just things that work. Here's how we help startups and
            dreamers build products people actually want to use.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card-lovable group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
