import { motion } from "framer-motion";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-32 pb-12">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-6xl"
      >
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[12vw] leading-[0.9] font-display font-medium tracking-tight text-primary">
            Digital
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[12vw] leading-[0.9] font-display font-medium tracking-tight text-primary flex items-center gap-4 md:gap-8">
            <span className="italic font-light text-accent">Experiences</span>
            <span>That</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[12vw] leading-[0.9] font-display font-medium tracking-tight text-primary">
            Resonate.
          </motion.h1>
        </div>

        <motion.div variants={item} className="mt-12 max-w-xl">
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            I'm Alex Morgan, a multidisciplinary designer crafting clean, 
            thoughtful, and impactful digital products. Focusing on 
            interaction design and brand identity.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
