import Nav from "./Nav";
import Footer from "./Footer";
import { ReactNode, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="bg-background min-h-screen flex flex-col text-foreground selection:bg-accent selection:text-accent-foreground">
      {/* Skip to Content Link for Accessibility */}
      <a 
        href="#main-content"
        className="fixed top-0 left-0 p-3 -translate-y-full focus:translate-y-0 bg-accent text-white z-[100] transition-transform duration-300 font-mono text-sm"
      >
        Skip to content
      </a>

      <Nav />
      <AnimatePresence mode="wait">
        <motion.main
          id="main-content"
          key={location}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-grow"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
