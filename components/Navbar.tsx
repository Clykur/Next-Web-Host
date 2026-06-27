import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 border-b-2 border-border ${scrolled
          ? "bg-[#050505]/90 backdrop-blur-md py-3 md:py-4"
          : "bg-[#050505] py-4 md:py-6"
        }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl md:text-3xl font-black tracking-widest text-primary hover:text-accent transition-colors"
        >
          CLYKUR MANUFACTURING
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("company")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <span className="text-sm font-bold tracking-widest cursor-pointer hover:text-accent transition-colors py-2">
              COMPANY
            </span>
            {activeDropdown === "company" && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-[#0D0D0D] border-2 border-border flex flex-col z-50">
                <Link
                  href="/about"
                  className="px-4 py-3 text-sm font-bold tracking-widest hover:text-accent hover:border-l-2 hover:border-accent transition-all"
                >
                  ABOUT US
                </Link>
                <Link
                  href="/careers"
                  className="px-4 py-3 text-sm font-bold tracking-widest hover:text-accent hover:border-l-2 hover:border-accent transition-all"
                >
                  CAREERS
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className="text-sm font-bold tracking-widest hover:text-accent transition-colors"
          >
            PROJECTS
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <span className="text-sm font-bold tracking-widest cursor-pointer hover:text-accent transition-colors py-2">
              SERVICES
            </span>
            {activeDropdown === "services" && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-[#0D0D0D] border-2 border-border flex flex-col z-50">
                <Link
                  href="/services/precision-manufacturing"
                  className="px-4 py-3 text-sm font-bold tracking-widest hover:text-accent hover:border-l-2 hover:border-accent transition-all"
                >
                  PRECISION MFG
                </Link>
                <Link
                  href="/services/automation"
                  className="px-4 py-3 text-sm font-bold tracking-widest hover:text-accent hover:border-l-2 hover:border-accent transition-all"
                >
                  AUTOMATION
                </Link>
                <Link
                  href="/services/rapid-prototyping"
                  className="px-4 py-3 text-sm font-bold tracking-widest hover:text-accent hover:border-l-2 hover:border-accent transition-all"
                >
                  RAPID PROTOTYPING
                </Link>
                <Link
                  href="/services/supply-chain"
                  className="px-4 py-3 text-sm font-bold tracking-widest hover:text-accent hover:border-l-2 hover:border-accent transition-all"
                >
                  SUPPLY CHAIN
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="text-sm font-bold tracking-widest hover:text-accent transition-colors"
          >
            CONTACT
          </Link>

          <Link
            href="/contact"
            className="border-2 border-accent text-accent px-6 py-2 font-bold tracking-widest hover:bg-accent hover:text-black transition-colors"
          >
            GET A QUOTE
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-primary p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="lg:hidden absolute top-full left-0 w-full max-h-[calc(100vh-60px)] overflow-y-auto bg-[#050505] border-t-2 border-border flex flex-col px-4 py-6 gap-0 z-50"
        >
          <div className="text-[10px] text-secondary font-black tracking-[0.3em] uppercase mb-3 pl-4">
            Company
          </div>
          <Link
            href="/about"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-1"
            onClick={() => setMobileMenuOpen(false)}
          >
            ABOUT US
          </Link>
          <Link
            href="/careers"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            CAREERS
          </Link>

          <div className="text-[10px] text-secondary font-black tracking-[0.3em] uppercase mb-3 pl-4">
            Work
          </div>
          <Link
            href="/projects"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            PROJECTS
          </Link>

          <div className="text-[10px] text-secondary font-black tracking-[0.3em] uppercase mb-3 pl-4">
            Services
          </div>
          <Link
            href="/services/precision-manufacturing"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-1"
            onClick={() => setMobileMenuOpen(false)}
          >
            PRECISION MFG
          </Link>
          <Link
            href="/services/automation"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-1"
            onClick={() => setMobileMenuOpen(false)}
          >
            AUTOMATION
          </Link>
          <Link
            href="/services/rapid-prototyping"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-1"
            onClick={() => setMobileMenuOpen(false)}
          >
            RAPID PROTOTYPING
          </Link>
          <Link
            href="/services/supply-chain"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            SUPPLY CHAIN
          </Link>

          <div className="text-[10px] text-secondary font-black tracking-[0.3em] uppercase mb-3 pl-4">
            Connect
          </div>
          <Link
            href="/contact"
            className="text-lg font-black tracking-widest hover:text-accent transition-colors py-3 pl-4 border-l-2 border-border hover:border-accent mb-6"
            onClick={() => setMobileMenuOpen(false)}
          >
            CONTACT
          </Link>

          <Link
            href="/contact"
            className="border-2 border-accent text-accent px-6 py-4 font-black tracking-widest text-center hover:bg-accent hover:text-black transition-colors text-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            GET A QUOTE
          </Link>
        </motion.nav>
      )}
    </header>
  );
}
