import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

const services = [
  "Vendor Management",
  "Demand Forecasting",
  "Inventory Optimisation",
  "Logistics Coordination",
  "Quality Auditing",
  "Risk Mitigation",
];

const metrics = [
  { label: "On-Time Delivery", value: "98.7%" },
  { label: "Supplier Network", value: "200+" },
  { label: "Countries", value: "40+" },
  { label: "Avg Cost Reduction", value: "18%" },
];

const locations = [
  { cx: 180, cy: 160, city: "Detroit" },
  { cx: 310, cy: 130, city: "Munich" },
  { cx: 490, cy: 185, city: "Singapore" },
  { cx: 530, cy: 145, city: "Tokyo" },
  { cx: 215, cy: 280, city: "São Paulo" },
  { cx: 510, cy: 300, city: "Sydney" },
];

function WorldMap() {
  return (
    <svg viewBox="0 0 700 380" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="380" fill="#0D0D0D"/>
      {/* Simplified world landmass paths */}
      {/* North America */}
      <path d="M80 80 L200 60 L240 100 L220 160 L180 200 L140 180 L100 140 Z" fill="#161616" stroke="#333" strokeWidth="1"/>
      {/* South America */}
      <path d="M170 210 L230 200 L250 240 L240 310 L200 330 L170 290 Z" fill="#161616" stroke="#333" strokeWidth="1"/>
      {/* Europe */}
      <path d="M280 80 L360 70 L370 110 L340 130 L290 120 Z" fill="#161616" stroke="#333" strokeWidth="1"/>
      {/* Africa */}
      <path d="M290 140 L360 130 L380 180 L370 260 L320 280 L290 230 Z" fill="#161616" stroke="#333" strokeWidth="1"/>
      {/* Asia */}
      <path d="M370 60 L580 50 L600 120 L560 160 L480 170 L400 150 L370 110 Z" fill="#161616" stroke="#333" strokeWidth="1"/>
      {/* Australia */}
      <path d="M480 250 L580 240 L590 300 L540 320 L490 300 Z" fill="#161616" stroke="#333" strokeWidth="1"/>
      {/* Connection lines */}
      {locations.map((a, i) =>
        locations.slice(i + 1).map((b, j) => (
          <line key={`${i}-${j}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy} stroke="#F97316" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3"/>
        ))
      )}
      {/* Location dots */}
      {locations.map((loc) => (
        <g key={loc.city}>
          <circle cx={loc.cx} cy={loc.cy} r="6" fill="#F97316"/>
          <circle cx={loc.cx} cy={loc.cy} r="12" fill="#F97316" opacity="0.2"/>
          <text x={loc.cx + 10} y={loc.cy + 4} fill="#A1A1AA" fontSize="9" fontFamily="monospace">{loc.city}</text>
        </g>
      ))}
    </svg>
  );
}

export default function SupplyChain() {
  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-24 px-6 container mx-auto overflow-hidden">
          <div className="absolute top-0 right-0 text-[180px] font-black text-[#111111] z-0 select-none pointer-events-none leading-none">
            04
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-3xl"
          >
            <div className="text-[#F97316] font-bold tracking-widest uppercase text-sm mb-4">Services</div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
              Supply Chain<br />Solutions
            </h1>
            <p className="text-xl text-[#A1A1AA] font-medium max-w-xl">
              End-to-end visibility. Zero compromises.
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
                  A world-class product deserves a world-class supply chain. Clykur's logistics and procurement teams manage the complete upstream and downstream flow of materials, components, and finished goods across our global client base.
                </p>
                <p className="text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  We operate a vetted supplier network spanning 200+ partners in 40 countries, with real-time tracking, quality audit programmes, and risk diversification strategies that ensure continuity even in volatile market conditions.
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

        {/* Services Grid */}
        <section className="py-24 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12">What We Deliver</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white">
              {services.map((svc, i) => (
                <div key={svc} className="bg-[#111111] p-8 flex items-start gap-4 hover:bg-[#0D0D0D] transition-colors group">
                  <div className="text-2xl font-black text-[#333] group-hover:text-[#F97316] transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="font-black text-lg uppercase tracking-wide">{svc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Global Reach Map */}
        <section className="py-16 bg-[#0D0D0D] border-y-2 border-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-black uppercase tracking-widest mb-8">Global Reach</h2>
              <div className="border-2 border-white overflow-hidden">
                <WorldMap />
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[#F97316]">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tight text-white">Optimise Your Chain</h2>
              <p className="text-white/80 font-medium mt-2">Let us audit your current supply chain and identify cost savings.</p>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote-supply"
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
