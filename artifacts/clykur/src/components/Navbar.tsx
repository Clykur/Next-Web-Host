import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "ABOUT", href: "#about" },
    { label: "CAPABILITIES", href: "#capabilities" },
    { label: "INDUSTRIES", href: "#industries" },
    { label: "PROJECTS", href: "#projects" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 border-b-2 border-border ${
        scrolled ? "bg-background/90 backdrop-blur-md py-4" : "bg-background py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-3xl font-black tracking-widest text-primary hover:text-accent transition-colors">
          CLYKUR
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-bold tracking-widest hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border-2 border-accent text-accent px-6 py-2 font-bold tracking-widest hover:bg-accent hover:text-white transition-colors"
          >
            GET A QUOTE
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-background border-b-2 border-border flex flex-col p-6 gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-lg font-bold tracking-widest hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border-2 border-accent text-accent px-6 py-3 font-bold tracking-widest text-center hover:bg-accent hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            GET A QUOTE
          </a>
        </motion.nav>
      )}
    </header>
  );
}
