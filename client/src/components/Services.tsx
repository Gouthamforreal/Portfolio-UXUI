import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Services() {
  const services = [
    "User Interface Design",
    "User Experience Strategy",
    "Design Systems",
    "Wireframing & Prototyping",
    "User Research",
    "Mobile App Design",
    "Web Development (Frontend)",
    "Brand Identity"
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-secondary/5 border-y border-border/30">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-mono uppercase tracking-widest text-muted-foreground sticky top-32"
          >
            My Services
          </motion.h2>
        </div>
        
        <div className="md:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
            {services.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group cursor-default"
              >
                <div className="w-2 h-2 rounded-full bg-primary/20 group-hover:bg-accent transition-colors duration-300" />
                <span className="text-xl md:text-2xl font-display text-primary/80 group-hover:text-primary transition-colors duration-300">
                  {service}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
