import { motion } from "framer-motion";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Discovery",
      desc: "Requirements gathering and feasibility analysis.",
    },
    {
      num: "02",
      title: "Design",
      desc: "Schematics, CAD modeling, and material selection.",
    },
    {
      num: "03",
      title: "Engineering",
      desc: "Prototyping and process optimization.",
    },
    {
      num: "04",
      title: "Production",
      desc: "Automated scalable manufacturing.",
    },
    {
      num: "05",
      title: "Testing",
      desc: "Rigorous quality assurance protocols.",
    },
    { num: "06", title: "Delivery", desc: "Global logistics and deployment." },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-[#050505] border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[clamp(36px,7vw,80px)] font-black uppercase tracking-tight mb-10 md:mb-16 lg:mb-20 text-center leading-none"
        >
          Manufacturing <span className="text-[#FACC15]">Process</span>
        </motion.h2>

        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-border/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                <div className="hidden lg:flex w-5 h-5 bg-accent border-2 border-black absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10" />

                <div className="bg-[#0D0D0D] border-2 border-border p-5 md:p-6 lg:mt-24 hover:-translate-y-1 transition-transform duration-300">
                  <div className="text-3xl md:text-4xl font-black text-border/20 mb-3 md:mb-4">
                    {step.num}
                  </div>
                  <h3 className="text-base md:text-xl font-bold uppercase mb-2 text-primary">
                    {step.title}
                  </h3>
                  <p className="text-xs md:text-sm text-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
