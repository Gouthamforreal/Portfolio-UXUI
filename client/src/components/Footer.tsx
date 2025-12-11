import { ArrowUpRight } from "lucide-react";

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
            href="mailto:hello@goutham.design" 
            className="inline-flex items-center gap-2 text-xl md:text-2xl text-muted-foreground hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
          >
            hello@goutham.design
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>

        <div className="flex flex-col gap-4 text-sm text-muted-foreground font-mono">
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          </div>
          <p>© 2024 Goutham Rajasekaran. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
