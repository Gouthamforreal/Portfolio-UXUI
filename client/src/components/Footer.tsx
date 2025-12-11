import { ArrowUpRight, Phone, Linkedin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="px-6 md:px-12 py-24 border-t border-border/20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="max-w-2xl">
          <h2 className="text-5xl md:text-8xl font-display text-primary mb-8 leading-[0.9]">
            Let's work <br />
            <span className="text-accent italic">together.</span>
          </h2>
          <a 
            href="mailto:gouthamdev.des@gmail.com" 
            className="inline-flex items-center gap-2 text-xl md:text-2xl text-muted-foreground hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
          >
            gouthamdev.des@gmail.com
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>

        <div className="flex flex-col gap-6 text-sm text-muted-foreground font-mono">
          <div className="flex flex-col gap-2">
            <a 
              href="https://www.linkedin.com/in/goutham-rajasekaran/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors flex items-center gap-2"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a 
              href="https://www.behance.net/Gouthamdesigns" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors flex items-center gap-2"
            >
              <Globe className="w-4 h-4" /> Behance
            </a>
            <a 
              href="tel:+918056267876" 
              className="hover:text-primary transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> +91 8056267876
            </a>
          </div>
          <p className="mt-4">© 2024 Goutham Rajasekaran. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
