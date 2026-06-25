import { motion } from "framer-motion";

export default function Certifications() {
  const certs = ["ISO 9001:2015", "ISO 14001:2015", "AS9100D", "IATF 16949", "CE MARKING", "FDA COMPLIANT"];

  return (
    <section className="py-24 bg-[#0D0D0D] border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black uppercase tracking-widest text-secondary">Compliance & Standards</h2>
        </div>
        
        {/* Infinite scrolling marquee effect */}
        <div className="relative w-full overflow-hidden flex py-8 bg-[#050505] border-y-2 border-border">
          <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap min-w-full">
            {certs.concat(certs).map((cert, i) => (
              <div key={i} className="flex items-center px-12">
                <span className="text-3xl font-black text-white uppercase tracking-wider">{cert}</span>
                <span className="mx-12 text-[#FACC15] text-2xl font-black">+</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </section>
  );
}
