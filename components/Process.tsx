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
    {
      num: "06",
      title: "Delivery",
      desc: "Global logistics and deployment.",
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-[#050505] border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-[clamp(36px,7vw,80px)] font-black uppercase tracking-tight leading-none mb-16"
        >
          Manufacturing <span className="text-[#FACC15]">Process</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-border/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 auto-rows-fr items-stretch">
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="relative h-full"
              >
                {/* Timeline Dot */}
                <div className="hidden lg:block absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="w-4 h-4 rounded-full bg-[#F97316]" />
                </div>

                {/* Card */}
                <div className="mt-0 lg:mt-20 h-full min-h-[190px] bg-[#0D0D0D] border-2 border-border p-6 flex flex-col transition-all duration-300 hover:border-white hover:-translate-y-2">
                  <span className="text-4xl font-black text-white/15 mb-4">
                    {step.num}
                  </span>

                  <h3 className="text-xl font-bold uppercase mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#A1A1AA] flex-1">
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