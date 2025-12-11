import { motion } from "framer-motion";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { y: 100, opacity: 0, rotate: 2 },
    show: {
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const, // Ultra smooth ease
      },
    },
  };

  return (
    <section className="min-h-screen flex flex-col justify-end px-6 md:px-12 pb-24 md:pb-32 pt-32">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full"
      >
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[14vw] md:text-[11vw] leading-[0.85] font-display font-medium tracking-tight text-primary uppercase mix-blend-difference">
            Digital
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[14vw] md:text-[11vw] leading-[0.85] font-display font-medium tracking-tight text-muted-foreground uppercase flex items-center gap-4 md:gap-8 mix-blend-difference">
            <span className="italic font-light text-primary">Experience</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 variants={item} className="text-[14vw] md:text-[11vw] leading-[0.85] font-display font-medium tracking-tight text-primary uppercase mix-blend-difference">
            Designer
          </motion.h1>
        </div>

        <motion.div variants={item} className="mt-16 md:mt-24 max-w-xl flex flex-col gap-8">
           <div className="w-12 h-[1px] bg-primary/50"></div>
           <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-lg">
            I am a product designer who turns enterprise complexity into clear, usable experiences — from plant-scale simulation tools to data platforms. My work focuses on measurable outcomes: adoption, efficiency, and usable delight.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
