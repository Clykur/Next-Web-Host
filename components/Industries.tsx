import { motion } from "framer-motion";

export default function Industries() {
  const industries = [
    {
      num: "01",
      title: "Automotive",
      desc: "Precision parts for EV platforms and traditional powertrains.",
    },
    {
      num: "02",
      title: "Aerospace",
      desc: "High-tolerance components for commercial and defense aviation.",
    },
    {
      num: "03",
      title: "Electronics",
      desc: "Enclosures and thermal management for consumer electronics.",
    },
    {
      num: "04",
      title: "Healthcare",
      desc: "Medical device manufacturing adhering to strict FDA standards.",
    },
    {
      num: "05",
      title: "Energy",
      desc: "Heavy infrastructure for renewables and traditional power grids.",
    },
    {
      num: "06",
      title: "Consumer",
      desc: "High-volume production for premium consumer hardware.",
    },
  ];

  return (
    <section
      id="industries"
      className="py-20 md:py-32 bg-[#0D0D0D] border-b-2 border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-20 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tight text-white">
              Industries
              <br />
              <span className="text-secondary">Served</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t-2 border-l-2 border-border">
          {industries.map((industry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border-b-2 border-r-2 border-border p-6 md:p-10 bg-[#050505] hover:bg-[#111111] transition-colors relative group"
            >
              <div className="text-4xl md:text-6xl font-black text-[#FACC15] mb-4 md:mb-6 tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity">
                {industry.num}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold uppercase mb-3 md:mb-4 tracking-wide">
                {industry.title}
              </h3>
              <p className="text-secondary font-medium leading-relaxed text-sm md:text-base">
                {industry.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
