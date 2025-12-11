import Layout from "@/components/Layout";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
             <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="aspect-[3/4] bg-secondary w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
             />
          </div>
          
          <div className="md:col-span-7 flex flex-col justify-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-9xl font-display text-primary mb-12"
            >
              About.
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-8 text-lg text-muted-foreground font-light max-w-2xl"
            >
              <p>
                I am a designer who believes that structure and chaos can coexist. 
                My work is driven by a desire to bring clarity to complex systems 
                while maintaining a distinct aesthetic soul.
              </p>
              <p>
                With over 5 years of experience in digital product design, I've 
                helped startups and enterprise clients alike to find their visual 
                voice. I specialize in bridging the gap between design and engineering.
              </p>

              <div className="pt-8">
                <h3 className="text-primary font-display text-2xl mb-6">Services</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm uppercase tracking-wider">
                  <li>— User Interface Design</li>
                  <li>— User Experience Strategy</li>
                  <li>— Design Systems</li>
                  <li>— Frontend Development</li>
                  <li>— Brand Identity</li>
                  <li>— Art Direction</li>
                </ul>
              </div>

              <div className="pt-8">
                <a href="/resume.pdf" className="inline-block border border-primary px-8 py-4 rounded-full text-primary hover:bg-primary hover:text-background transition-all duration-300">
                  Download CV
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
