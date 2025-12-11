import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 md:py-8 flex justify-between items-center mix-blend-difference text-white">
      <Link href="/" className="text-xl font-display font-bold tracking-tighter hover:opacity-70 transition-opacity">
        AM.
      </Link>

      <div className="flex gap-8">
        {links.map((link) => (
          <Link 
            key={link.href} 
            href={link.href}
            className={cn(
              "text-sm font-sans tracking-wide uppercase transition-all duration-300 relative group",
              location === link.href ? "opacity-100" : "opacity-60 hover:opacity-100"
            )}
          >
            {link.label}
            <span className={cn(
              "absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full",
              location === link.href ? "w-full" : ""
            )} />
          </Link>
        ))}
      </div>
    </nav>
  );
}
