import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "Build in Public Workshop",
    date: "Feb 15, 2025",
    location: "Online",
    description:
      "Learn how to share your journey and build an audience while creating your product.",
  },
  {
    title: "Startup Breakfast Club",
    date: "Feb 22, 2025",
    location: "San Francisco",
    description:
      "Casual morning meetup for founders. Coffee, croissants, and good conversations.",
  },
  {
    title: "Design Systems Deep Dive",
    date: "Mar 5, 2025",
    location: "Online",
    description:
      "A hands-on session on building scalable design systems that actually work.",
  },
];

export const EventsSection = () => {
  return (
    <section id="events" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Come hang with us
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Workshops, meetups, and talks. We love meeting fellow builders and
            sharing what we've learned.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-lovable flex flex-col md:flex-row md:items-center gap-4 group"
            >
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-2">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    {event.location}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">
                  {event.description}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full self-start md:self-center gap-2 flex-shrink-0"
              >
                RSVP
                <ArrowRight size={14} />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
