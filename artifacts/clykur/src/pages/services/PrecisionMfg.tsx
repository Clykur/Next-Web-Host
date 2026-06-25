import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { CheckCircle } from "lucide-react";

const capabilities = [
  "5-Axis CNC Machining",
  "EDM Wire Cutting",
  "Coordinate Measuring",
  "Surface Grinding",
  "Micro-Drilling",
  "Swiss Turning",
];

const specs = [
  { label: "Tolerance", value: "±0.001mm" },
  { label: "Materials", value: "50+" },
  { label: "CNC Axes", value: "5" },
  { label: "ISO Certified", value: "Yes" },
  { label: "Lead Time", value: "3–10 days" },
  { label: "Batch Size", value: "1 to 1M+" },
];

const industries = ["Aerospace", "Automotive", "Medical", "Defense", "Energy", "Electronics"];

export default function PrecisionMfg() {
  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-24 px-6 container mx-auto overflow-hidden">
          <div className="absolute top-0 right-0 text-[180px] font-black text-[#111111] z-0 select-none pointer-events-none leading-none">
            01
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-3xl"
          >
            <div className="text-[#F97316] font-bold tracking-widest uppercase text-sm mb-4">Services</div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
              Precision<br />Manufacturing
            </h1>
            <p className="text-xl text-[#A1A1AA] font-medium max-w-xl">
              Tolerances measured in microns. Quality measured in trust.
            </p>
          </motion.div>
        </section>

        {/* Overview + Specs */}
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
                  Clykur's precision manufacturing division operates at the absolute frontier of what machining technology can achieve. Every component that leaves our facilities has been subjected to multi-stage inspection protocols ensuring dimensional accuracy that exceeds industry standards.
                </p>
                <p className="text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  From single prototype pieces to high-volume production runs, our 5-axis CNC machining centers, EDM systems, and Swiss-turn lathes are capable of handling the most complex geometries across an extensive range of materials including titanium, Inconel, hardened steels, and advanced ceramics.
                </p>
              </div>
              <div className="border-2 border-white divide-y-2 divide-white">
                {specs.map((s) => (
                  <div key={s.label} className="flex items-center justify-between px-6 py-4">
                    <span className="text-xs font-bold tracking-widest uppercase text-[#A1A1AA]">{s.label}</span>
                    <span className="text-xl font-black text-[#FACC15]">{s.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section className="py-24 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12">Core Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white">
              {capabilities.map((cap, i) => (
                <div key={cap} className="bg-[#111111] p-8 flex items-start gap-4 hover:bg-[#0D0D0D] transition-colors group">
                  <div className="text-2xl font-black text-[#333] group-hover:text-[#F97316] transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-black text-lg uppercase tracking-wide">{cap}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Industries */}
        <section className="py-16 bg-[#0D0D0D] border-y-2 border-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-black uppercase tracking-widest mb-8">Industries Served</h2>
              <div className="flex flex-wrap gap-4">
                {industries.map((ind) => (
                  <div key={ind} className="border-2 border-white px-6 py-3 font-bold tracking-widest uppercase text-sm hover:border-[#F97316] hover:text-[#F97316] transition-colors">
                    {ind}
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
              <h2 className="text-4xl font-black uppercase tracking-tight text-white">Start Your Project</h2>
              <p className="text-white/80 font-medium mt-2">Tell us your specifications. We'll tell you how we exceed them.</p>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote"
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
