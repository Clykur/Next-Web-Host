import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

const automationTypes = [
  "Robotic Welding",
  "Vision Systems",
  "Conveyor Systems",
  "PLC Programming",
  "SCADA Integration",
  "Cobots",
];

const metrics = [
  { label: "Cycle Time Reduction", value: "Up to 300%" },
  { label: "Uptime Guarantee", value: "99.5%" },
  { label: "Systems Deployed", value: "80+" },
  { label: "Avg ROI Timeline", value: "18 months" },
];

const steps = ["Audit", "Design", "Deploy", "Optimise"];

export default function Automation() {
  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-24 px-6 container mx-auto overflow-hidden">
          <div className="absolute top-0 right-0 text-[180px] font-black text-[#111111] z-0 select-none pointer-events-none leading-none">
            02
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-3xl"
          >
            <div className="text-[#F97316] font-bold tracking-widest uppercase text-sm mb-4">Services</div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
              Industrial<br />Automation
            </h1>
            <p className="text-xl text-[#A1A1AA] font-medium max-w-xl">
              From concept to running line — engineered end to end.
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
                  Clykur's automation engineering teams design, install, and commission complete production line automation systems. We start with a deep operational audit, identify the highest-leverage bottlenecks, and engineer targeted solutions that deliver measurable cycle-time improvements from day one.
                </p>
                <p className="text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  Whether deploying robotic welding cells, machine-vision quality gates, or full SCADA-controlled facilities, our teams remain on-site through commissioning and provide ongoing performance optimisation contracts.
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

        {/* Automation Types */}
        <section className="py-24 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12">Automation Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white">
              {automationTypes.map((type, i) => (
                <div key={type} className="bg-[#111111] p-8 flex items-start gap-4 hover:bg-[#0D0D0D] transition-colors group">
                  <div className="text-2xl font-black text-[#333] group-hover:text-[#F97316] transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-black text-lg uppercase tracking-wide">{type}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Process Bar */}
        <section className="py-16 bg-[#0D0D0D] border-y-2 border-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-black uppercase tracking-widest mb-12">Our Process</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white border-2 border-white">
                {steps.map((step, i) => (
                  <div key={step} className="bg-[#111111] p-8">
                    <div className="text-4xl font-black text-[#F97316] mb-4">{String(i + 1).padStart(2, "0")}</div>
                    <div className="text-xl font-black uppercase tracking-widest">{step}</div>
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
              <h2 className="text-4xl font-black uppercase tracking-tight text-white">Automate Your Line</h2>
              <p className="text-white/80 font-medium mt-2">Book a free production audit with our automation engineers.</p>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote-automation"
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
