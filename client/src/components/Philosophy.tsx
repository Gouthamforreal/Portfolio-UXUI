import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Philosophy() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const words = [
    { text: "I", highlight: false },
    { text: "think", highlight: true, italic: true },
    { text: "about", highlight: false },
    { text: "Return on Investment,", highlight: true },
    { text: "Vivid Solutions", highlight: true },
    { text: "and", highlight: false },
    { text: "User Experience", highlight: true }
  ];

  return (
    <section ref={containerRef} className="min-h-[50vh] py-24 md:py-48 px-6 md:px-12 flex items-center justify-center bg-background">
      <div className="max-w-6xl w-full">
        <h2 className="flex flex-wrap gap-x-4 gap-y-2 md:gap-x-8 md:gap-y-4 text-4xl md:text-7xl font-display leading-[1.1]">
          {words.map((word, i) => (
            <Word key={i} text={word.text} highlight={word.highlight} italic={word.italic} index={i} />
          ))}
        </h2>
      </div>
    </section>
  );
}

function Word({ text, highlight, italic, index }: { text: string; highlight: boolean; italic?: boolean; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0.1, y: 20 }}
      whileInView={{ opacity: highlight ? 1 : 0.4, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1] 
      }}
      viewport={{ margin: "-100px" }}
      className={`
        ${highlight ? "text-primary" : "text-muted-foreground"}
        ${italic ? "italic text-accent" : ""}
      `}
    >
      {text}
    </motion.span>
  );
}
