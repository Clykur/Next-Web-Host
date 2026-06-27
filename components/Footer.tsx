import Link from "next/link";

export default function Footer() {
  const company = [
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];

  const services = [
    { label: "Precision Mfg", href: "/services/precision-manufacturing" },
    { label: "Automation", href: "/services/automation" },
    { label: "Rapid Prototyping", href: "/services/rapid-prototyping" },
    { label: "Supply Chain", href: "/services/supply-chain" },
  ];

  return (
    <footer className="bg-[#050505] border-t-2 border-white pt-12 md:pt-16 lg:pt-20 pb-8 md:pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 lg:gap-8 mb-8 md:mb-12 lg:mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              href="/"
              className="inline-block text-3xl md:text-4xl font-black tracking-widest text-white mb-5 md:mb-6 hover:text-[#F97316] transition-colors"
            >
              CLYKUR MANUFACTURING
            </Link>
            <p className="text-[#A1A1AA] max-w-sm mb-6 md:mb-8 font-medium text-sm md:text-base leading-relaxed">
              Precision engineering and heavy-duty manufacturing solutions for
              the world's most demanding industries.
            </p>
            <div className="flex gap-3 md:gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
                className="w-10 h-10 md:w-12 md:h-12 border-2 border-white flex items-center justify-center font-bold hover:border-[#F97316] hover:text-[#F97316] transition-colors text-sm"
              >
                in
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-twitter"
                className="w-10 h-10 md:w-12 md:h-12 border-2 border-white flex items-center justify-center font-bold hover:border-[#F97316] hover:text-[#F97316] transition-colors text-sm"
              >
                X
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-black tracking-[0.3em] uppercase mb-5 md:mb-8 text-[#FACC15]">
              Company
            </h4>
            <ul className="space-y-3 md:space-y-4">
              {company.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    data-testid={`link-footer-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-[#A1A1AA] hover:text-white font-medium transition-colors hover:translate-x-1 inline-block text-sm md:text-base"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-black tracking-[0.3em] uppercase mb-5 md:mb-8 text-[#FACC15]">
              Services
            </h4>
            <ul className="space-y-3 md:space-y-4">
              {services.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    data-testid={`link-footer-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-[#A1A1AA] hover:text-white font-medium transition-colors hover:translate-x-1 inline-block text-sm md:text-base"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-black tracking-[0.3em] uppercase mb-5 md:mb-8 text-[#FACC15]">
              Newsletter
            </h4>
            <p className="text-[#A1A1AA] mb-4 md:mb-6 text-sm font-medium">
              Industrial insights to your inbox.
            </p>
            <form
              className="flex flex-col gap-0 border-2 border-white"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                data-testid="input-newsletter-email"
                className="bg-transparent border-b-2 border-white px-4 py-3 text-white outline-none focus:border-[#F97316] uppercase text-xs tracking-widest placeholder-[#fff]"
              />
              <button
                type="submit"
                data-testid="button-newsletter-subscribe"
                className="bg-white text-black font-black uppercase py-3 text-xs tracking-[0.3em] hover:bg-[#F97316] hover:text-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t-2 border-[#111111] pt-6 md:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4">
          <div className="text-[#A1A1AA] text-xs font-medium tracking-widest">
            &copy; {new Date().getFullYear()} CLYKUR MANUFACTURING COMPANY. ALL
            RIGHTS RESERVED.
          </div>
          <div className="flex gap-4 md:gap-8 text-xs font-bold tracking-widest text-[#A1A1AA]">
            <a href="#" className="hover:text-white transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-white transition-colors">
              TERMS OF SERVICE
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
