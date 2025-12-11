import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    {
      category: "UX / Product",
      items: "UX Research, Design Systems, Prototyping, Wireframing, Usability Testing, Product Strategy"
    },
    {
      category: "UI / Interaction",
      items: "Figma, Protopie, Axure RP, Adobe Suite, Motion Design (After Effects)"
    },
    {
      category: "Front-end / Handoff",
      items: "React collaboration, Design tokens, Accessibility best practices"
    },
    {
      category: "Other",
      items: "CEH (security awareness), Leadership, Communication"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-background border-t border-border/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display text-primary sticky top-32"
          >
            Skills & Tools
          </motion.h2>
        </div>
        
        <div className="md:col-span-8 grid grid-cols-1 gap-12">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 border-b border-border/10 pb-8 last:border-0"
            >
              <div className="md:col-span-4">
                <h3 className="text-lg font-mono uppercase tracking-widest text-muted-foreground">
                  {skill.category}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-xl text-primary font-light leading-relaxed">
                  {skill.items}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
