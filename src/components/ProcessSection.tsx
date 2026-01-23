import { motion } from "framer-motion";
import { Search, PenTool, Wrench, PartyPopper } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description:
      "We start by listening. Really listening. We learn about your vision, your users, and what success looks like for you.",
  },
  {
    icon: PenTool,
    title: "Design",
    description:
      "We sketch, prototype, and iterate. You'll see your ideas take shape before a single line of code is written.",
  },
  {
    icon: Wrench,
    title: "Build",
    description:
      "This is where the magic happens. We craft your product with care, keeping you in the loop every step of the way.",
  },
  {
    icon: PartyPopper,
    title: "Launch",
    description:
      "Time to celebrate! We help you launch with confidence and stick around to make sure everything runs smoothly.",
  },
];

export const ProcessSection = () => {
  return (
    <section id="process" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How we work together
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A simple, transparent process that keeps you involved and excited
            about what's being built.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-6 mb-8 last:mb-0"
            >
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 flex-grow bg-border mt-3" />
                )}
              </div>

              {/* Content */}
              <div className="pb-8">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  Step {index + 1}
                </span>
                <h3 className="text-xl font-semibold mt-1 mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
