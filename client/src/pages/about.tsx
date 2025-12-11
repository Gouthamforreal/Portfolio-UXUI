import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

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
                    backgroundImage: "url('/profile.jpg')",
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
              className="text-6xl md:text-9xl font-display text-primary mb-6"
            >
              About.
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl font-display text-accent italic mb-12"
            >
              Designing clarity for complex digital products
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-8 text-lg text-muted-foreground font-light max-w-2xl"
            >
              <p>
                I pair systems thinking with hands-on interaction design to create products people enjoy using and teams enjoy maintaining. Over the last six years I’ve led product design at startups and enterprises, shipped design systems, and redesigned legacy applications to improve efficiency and user satisfaction.
              </p>

              <div className="pt-8">
                <h3 className="text-primary font-display text-2xl mb-6">Core strengths</h3>
                <ul className="grid grid-cols-1 gap-4 font-mono text-sm uppercase tracking-wider">
                  <li>— Product strategy & UX research</li>
                  <li>— Design systems & component libraries</li>
                  <li>— High-fidelity prototyping & motion</li>
                  <li>— Cross-functional leadership (design ↔ engineering ↔ product)</li>
                </ul>
              </div>

              <div className="pt-8">
                <a 
                  href="/resume.pdf" 
                  download="Goutham_Rajasekaran_Resume.pdf"
                  className="inline-flex items-center gap-3 border border-primary px-8 py-4 rounded-full text-primary hover:bg-primary hover:text-background transition-all duration-300 group"
                >
                  <Download className="w-4 h-4" />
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
