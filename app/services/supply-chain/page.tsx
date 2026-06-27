"use client";

import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const metrics = [
  { label: "On-Time Delivery", value: "98.7%", color: "#22C55E" },
  { label: "Supplier Network", value: "200+", color: "#F97316" },
  { label: "Countries Covered", value: "40+", color: "#FACC15" },
  { label: "Avg Cost Reduction", value: "18%", color: "#22C55E" },
];

const services = [
  {
    num: "01",
    name: "Vendor Management",
    desc: "End-to-end supplier qualification, performance scoring, and relationship management.",
  },
  {
    num: "02",
    name: "Demand Forecasting",
    desc: "Data-driven inventory planning aligned to production schedules and market signals.",
  },
  {
    num: "03",
    name: "Inventory Optimisation",
    desc: "Dynamic safety stock modelling to eliminate stockouts and reduce carrying costs.",
  },
  {
    num: "04",
    name: "Logistics Coordination",
    desc: "Multimodal freight management with real-time shipment visibility across all lanes.",
  },
  {
    num: "05",
    name: "Quality Auditing",
    desc: "On-site supplier audits against ISO 9001, IATF 16949, and AS9100 standards.",
  },
  {
    num: "06",
    name: "Risk Mitigation",
    desc: "Dual-sourcing strategy and disruption playbooks for geopolitical and climate risk.",
  },
];

const locations = [
  { cx: 180, cy: 155, city: "Detroit" },
  { cx: 318, cy: 120, city: "Munich" },
  { cx: 492, cy: 185, city: "Singapore" },
  { cx: 535, cy: 142, city: "Tokyo" },
  { cx: 215, cy: 275, city: "São Paulo" },
  { cx: 512, cy: 295, city: "Sydney" },
];

export default function SupplyChain() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#F97316] z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative min-h-[70vh] flex items-end border-b-2 border-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute top-8 right-8 font-black text-[clamp(80px,18vw,260px)] leading-none text-[#0D0D0D] select-none pointer-events-none">
            04
          </div>
          <div className="relative z-10 container mx-auto px-4 md:px-6 pb-12 md:pb-16 pt-36 md:pt-40">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 border-2 border-[#22C55E] px-4 py-2 mb-6 md:mb-8">
                <div className="w-2 h-2 bg-[#22C55E]" />
                <span className="text-[#22C55E] font-bold text-xs tracking-[0.3em] uppercase">
                  Services / Supply Chain
                </span>
              </div>
              <h1 className="text-[clamp(36px,8vw,100px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Supply Chain
                <br />
                <span className="text-[#F97316]">Solutions</span>
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                End-to-end visibility. Zero compromises.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#22C55E]" />
        </section>

        {/* OVERVIEW + METRICS */}
        <section className="border-b-2 border-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-white">
              <div className="p-6 md:p-12 lg:p-16 bg-[#0D0D0D]">
                <div className="text-[#F97316] font-bold tracking-[0.3em] uppercase text-xs mb-5">
                  Overview
                </div>
                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight leading-none mb-6 md:mb-8">
                  Chains that hold
                  <br />
                  under pressure.
                </h2>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed mb-5">
                  A world-class product deserves a world-class supply chain.
                  Clykur Manufacturing's logistics and procurement teams manage the complete
                  upstream and downstream flow of materials, components, and
                  finished goods across our global client base.
                </p>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  We operate a vetted supplier network spanning 200+ partners in
                  40 countries, with real-time tracking, quality audit
                  programmes, and risk diversification strategies that ensure
                  continuity even in volatile market conditions.
                </p>
              </div>
              <div className="bg-[#050505]">
                <div className="border-b-2 border-white px-6 md:px-12 py-5 md:py-6">
                  <span className="text-xs font-black tracking-[0.3em] uppercase text-[#A1A1AA]">
                    Network Metrics
                  </span>
                </div>
                <div className="divide-y-2 divide-white">
                  {metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between px-6 md:px-12 py-4 md:py-6 hover:bg-[#0D0D0D] transition-colors"
                    >
                      <span className="text-xs font-black tracking-[0.25em] uppercase text-[#A1A1AA] pr-4">
                        {m.label}
                      </span>
                      <span
                        className="text-2xl md:text-3xl font-black shrink-0"
                        style={{ color: m.color }}
                      >
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SERVICES */}
        <section className="border-b-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                  What We Deliver
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  06 Services
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white border-2 border-white">
                {services.map((s) => (
                  <div
                    key={s.num}
                    className="bg-[#111111] p-6 md:p-10 hover:bg-[#050505] transition-colors group flex flex-col gap-3 md:gap-4"
                  >
                    <div className="text-[clamp(40px,5vw,72px)] font-black leading-none text-[#1a1a1a] group-hover:text-[#F97316] transition-colors">
                      {s.num}
                    </div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-wide">
                      {s.name}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-sm leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* GLOBAL MAP */}
        <section className="border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                  Global Reach
                </h2>
                <span className="text-[#22C55E] font-bold tracking-[0.2em] uppercase text-xs">
                  40+ Countries
                </span>
              </div>
              <div className="border-2 border-white bg-[#0D0D0D] overflow-hidden">
                <svg
                  viewBox="0 0 700 380"
                  className="w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="700" height="380" fill="#0D0D0D" />
                  <defs>
                    <pattern
                      id="mapgrid"
                      width="35"
                      height="35"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 35 0 L 0 0 0 35"
                        fill="none"
                        stroke="#1a1a1a"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="700" height="380" fill="url(#mapgrid)" />
                  <path
                    d="M80 75 L200 58 L240 95 L225 155 L185 195 L145 178 L102 138 Z"
                    fill="#161616"
                    stroke="#2a2a2a"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M168 205 L232 196 L252 236 L242 308 L202 328 L170 288 Z"
                    fill="#161616"
                    stroke="#2a2a2a"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M278 75 L362 66 L372 106 L344 126 L288 116 Z"
                    fill="#161616"
                    stroke="#2a2a2a"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M288 136 L362 126 L382 175 L372 256 L322 276 L288 226 Z"
                    fill="#161616"
                    stroke="#2a2a2a"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M372 56 L582 46 L602 118 L562 156 L482 166 L402 146 L372 106 Z"
                    fill="#161616"
                    stroke="#2a2a2a"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M482 246 L582 236 L592 296 L542 316 L492 296 Z"
                    fill="#161616"
                    stroke="#2a2a2a"
                    strokeWidth="1.5"
                  />
                  {locations.map((a, i) =>
                    locations
                      .slice(i + 1)
                      .map((b, j) => (
                        <line
                          key={`conn-${i}-${j}`}
                          x1={a.cx}
                          y1={a.cy}
                          x2={b.cx}
                          y2={b.cy}
                          stroke="#F97316"
                          strokeWidth="0.8"
                          strokeDasharray="4 6"
                          opacity="0.25"
                        />
                      ))
                  )}
                  {locations.map((loc) => (
                    <g key={loc.city}>
                      <circle
                        cx={loc.cx}
                        cy={loc.cy}
                        r="14"
                        fill="#F97316"
                        opacity="0.1"
                      />
                      <circle cx={loc.cx} cy={loc.cy} r="5" fill="#F97316" />
                      <circle
                        cx={loc.cx}
                        cy={loc.cy}
                        r="8"
                        fill="none"
                        stroke="#F97316"
                        strokeWidth="1"
                        opacity="0.5"
                      />
                      <text
                        x={loc.cx + 12}
                        y={loc.cy + 4}
                        fill="#A1A1AA"
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {loc.city}
                      </text>
                    </g>
                  ))}
                  <text
                    x="20"
                    y="24"
                    fill="#F97316"
                    fontSize="9"
                    fontFamily="monospace"
                    letterSpacing="3"
                  >
                    Clykur Manufacturing GLOBAL OPERATIONS // 40+ COUNTRIES
                  </text>
                </svg>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#F97316]">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 md:gap-10">
            <div>
              <div className="text-black/50 font-bold tracking-[0.3em] uppercase text-xs mb-4">
                Supply Chain Solutions
              </div>
              <h2 className="text-[clamp(30px,6vw,72px)] font-black uppercase tracking-tighter leading-none text-black">
                Optimise Your Chain.
              </h2>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote-supply"
              className="shrink-0 bg-black text-white border-2 border-black px-8 md:px-12 py-5 md:py-6 font-black tracking-[0.2em] uppercase text-base md:text-lg hover:bg-transparent hover:text-black transition-all"
            >
              Request an Audit →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
