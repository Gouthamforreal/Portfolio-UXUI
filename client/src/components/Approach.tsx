import { motion, useScroll } from "framer-motion";
import { useRef } from "react";

export default function Approach() {
  const containerRef = useRef(null);

  const sentences = [
    { prefix: "Designing", text: "pragmatic interfaces for complex systems" },
    { prefix: "Improving", text: "product adoption & satisfaction" },
    { prefix: "Building", text: "design systems that scale" }
  ];

  return (
    <section ref={containerRef} className="min-h-[50vh] py-24 md:py-32 px-6 md:px-12 flex items-center justify-center bg-background">
      <div className="max-w-6xl w-full flex flex-col gap-12 md:gap-16">
        {sentences.map((item, i) => (
          <Sentence key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

function Sentence({ item, index }: { item: { prefix: string, text: string }; index: number }) {
  return (
    <motion.h2
      initial={{ opacity: 0.1, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ 
        duration: 1, 
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1] 
      }}
      viewport={{ margin: "-50px" }}
      className="text-3xl md:text-5xl lg:text-6xl font-display leading-[1.1] text-primary"
    >
      <span className="italic text-accent">{item.prefix}</span> {item.text}
    </motion.h2>
  );
}
