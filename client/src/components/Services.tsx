import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Product & UX Design (web & mobile)",
      description: "end-to-end research, wireframing, high-fidelity prototypes"
    },
    {
      title: "Design Systems",
      description: "scalable tokens, components, developer handoff patterns"
    },
    {
      title: "UX Strategy & Research",
      description: "user interviews, job stories, usability testing"
    },
    {
      title: "Interaction & Motion Design",
      description: "Framer Motion / Lottie for micro-interactions"
    },
    {
      title: "Design for Data Tools & Dashboards",
      description: "maps, routing, visualizations for enterprise workflows"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-secondary/5 border-t border-border/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <h2 className="text-4xl md:text-5xl font-display text-primary mb-4">My Services</h2>
            <p className="text-2xl md:text-3xl font-display italic text-accent">My Expertise</p>
          </motion.div>
        </div>
        
        <div className="md:col-span-8 flex flex-col gap-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group border-b border-border/20 pb-12 last:border-0"
            >
              <h3 className="text-2xl md:text-3xl font-display text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-lg text-muted-foreground font-light max-w-xl">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
