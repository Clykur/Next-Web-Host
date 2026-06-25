import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

const technologies = [
  "SLA 3D Printing",
  "SLS Nylon Printing",
  "FDM",
  "CNC Prototype Machining",
  "Sheet Metal Prototyping",
  "Vacuum Casting",
];

const metrics = [
  { label: "Lead Time", value: "3–5 Days" },
  { label: "Iterations", value: "Unlimited" },
  { label: "Technologies", value: "8+" },
  { label: "Materials Available", value: "120+" },
];

const timeline = [
  { day: "Day 1", label: "Brief" },
  { day: "Day 2", label: "CAD" },
  { day: "Day 3", label: "Production" },
  { day: "Day 4", label: "QC" },
  { day: "Day 5", label: "Delivery" },
];

export default function RapidPrototyping() {
  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-24 px-6 container mx-auto overflow-hidden">
          <div className="absolute top-0 right-0 text-[180px] font-black text-[#111111] z-0 select-none pointer-events-none leading-none">
            03
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-3xl"
          >
            <div className="text-[#F97316] font-bold tracking-widest uppercase text-sm mb-4">Services</div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
              Rapid<br />Prototyping
            </h1>
            <p className="text-xl text-[#A1A1AA] font-medium max-w-xl">
              From sketch to part in days — not months.
            </p>
          </motion.div>
        </section>

        {/* Overview + Metrics */}
        <section className="py-16 border-y-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16"
            >
              <div>
                <h2 className="text-3xl font-black uppercase tracking-widest mb-6 border-b-2 border-white pb-4">Overview</h2>
                <p className="text-lg text-[#A1A1AA] font-medium leading-relaxed mb-6">
                  Speed to insight is a competitive advantage. Clykur's rapid prototyping division compresses the traditional weeks-long development cycle into days, giving engineering teams physical parts in hand before the market window closes.
                </p>
                <p className="text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  We accept native CAD files in all major formats and return production-representative prototypes using the same material families as your final production run — ensuring design validation is real, not simulated.
                </p>
              </div>
              <div className="border-2 border-white divide-y-2 divide-white">
                {metrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between px-6 py-5">
                    <span className="text-xs font-bold tracking-widest uppercase text-[#A1A1AA]">{m.label}</span>
                    <span className="text-xl font-black text-[#FACC15]">{m.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-24 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12">Technologies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white">
              {technologies.map((tech, i) => (
                <div key={tech} className="bg-[#111111] p-8 flex items-start gap-4 hover:bg-[#0D0D0D] transition-colors group">
                  <div className="text-2xl font-black text-[#333] group-hover:text-[#F97316] transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-black text-lg uppercase tracking-wide">{tech}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Timeline */}
        <section className="py-16 bg-[#0D0D0D] border-y-2 border-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-black uppercase tracking-widest mb-12">5-Day Timeline</h2>
              <div className="grid grid-cols-5 gap-px bg-white border-2 border-white">
                {timeline.map((t, i) => (
                  <div key={t.day} className="bg-[#111111] p-6 text-center">
                    <div className="text-[#F97316] font-bold text-xs tracking-widest uppercase mb-3">{t.day}</div>
                    <div className="text-xl font-black uppercase tracking-wide">{t.label}</div>
                    {i < timeline.length - 1 && (
                      <div className="mt-4 text-[#333] font-black text-lg">→</div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[#F97316]">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tight text-white">Need a Part Fast?</h2>
              <p className="text-white/80 font-medium mt-2">Upload your CAD file and get a quote within 2 hours.</p>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote-prototyping"
              className="bg-white text-[#F97316] border-2 border-white px-10 py-4 font-black tracking-widest uppercase text-lg hover:bg-transparent hover:text-white transition-all shrink-0"
            >
              Get a Quote
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
