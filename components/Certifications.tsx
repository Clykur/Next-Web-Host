import { motion } from "framer-motion";

export default function Certifications() {
  const certs = [
    "ISO 9001:2015",
    "ISO 14001:2015",
    "AS9100D",
    "IATF 16949",
    "CE MARKING",
    "FDA COMPLIANT",
  ];

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-[#0D0D0D] border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12 lg:mb-16"
        >
          <h2 className="text-xl md:text-3xl font-black uppercase tracking-widest text-secondary">
            Compliance &amp; Standards
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden flex py-6 md:py-8 bg-[#050505] border-y-2 border-border">
        <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap min-w-full">
          {certs.concat(certs).map((cert, i) => (
            <div key={i} className="flex items-center px-6 md:px-12">
              <span className="text-xl md:text-3xl font-black text-white uppercase tracking-wider">
                {cert}
              </span>
              <span className="mx-6 md:mx-12 text-[#FACC15] text-xl md:text-2xl font-black">
                +
              </span>
            </div>
          ))}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `,
        }}
      />
    </section>
  );
}
