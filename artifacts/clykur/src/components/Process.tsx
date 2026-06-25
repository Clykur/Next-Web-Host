import { motion } from "framer-motion";

export default function Process() {
  const steps = [
    { num: "01", title: "Discovery", desc: "Requirements gathering and feasibility analysis." },
    { num: "02", title: "Design", desc: "Schematics, CAD modeling, and material selection." },
    { num: "03", title: "Engineering", desc: "Prototyping and process optimization." },
    { num: "04", title: "Production", desc: "Automated scalable manufacturing." },
    { num: "05", title: "Testing", desc: "Rigorous quality assurance protocols." },
    { num: "06", title: "Delivery", desc: "Global logistics and deployment." }
  ];

  return (
    <section className="py-32 bg-[#050505] border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-20 text-center"
        >
          Manufacturing <span className="text-[#FACC15]">Process</span>
        </motion.h2>

        <div className="relative">
          {/* Horizontal Line */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-border/30"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Node */}
                <div className="hidden lg:flex w-6 h-6 bg-accent border-2 border-black absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 mb-8 rounded-none"></div>
                
                <div className="bg-[#0D0D0D] border-2 border-border p-6 lg:mt-24 hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl font-black text-border/20 mb-4">{step.num}</div>
                  <h3 className="text-xl font-bold uppercase mb-2 text-primary">{step.title}</h3>
                  <p className="text-sm text-secondary">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
