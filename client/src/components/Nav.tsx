import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Nav() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 md:py-8 flex justify-between items-center transition-all duration-500",
      scrolled ? "mix-blend-difference py-4" : "mix-blend-normal bg-gradient-to-b from-background/50 to-transparent backdrop-blur-sm"
    )}>
      <Link href="/" className="text-xl md:text-2xl font-display font-bold tracking-tighter hover:opacity-70 transition-opacity text-primary">
        Goutham
      </Link>

      <div className="flex gap-8 md:gap-12">
        {links.map((link) => (
          <Link 
            key={link.href} 
            href={link.href}
            className={cn(
              "text-xs md:text-sm font-mono tracking-widest uppercase transition-all duration-300 relative group text-primary",
              location === link.href ? "opacity-100" : "opacity-60 hover:opacity-100"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
