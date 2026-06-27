"use client";

import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const specs = [
  { label: "Tolerance", value: "±0.001mm", color: "#F97316" },
  { label: "Materials", value: "50+", color: "#FACC15" },
  { label: "CNC Axes", value: "5", color: "#22C55E" },
  { label: "ISO Certified", value: "Yes", color: "#F97316" },
  { label: "Lead Time", value: "3–10 Days", color: "#FACC15" },
  { label: "Batch Size", value: "1 to 1M+", color: "#22C55E" },
];

const capabilities = [
  {
    num: "01",
    name: "5-Axis CNC Machining",
    desc: "Complex geometries machined in a single setup for maximum accuracy.",
  },
  {
    num: "02",
    name: "EDM Wire Cutting",
    desc: "Electrical discharge machining for hardened steels and exotic alloys.",
  },
  {
    num: "03",
    name: "Coordinate Measuring",
    desc: "CMM inspection with full dimensional reporting on every batch.",
  },
  {
    num: "04",
    name: "Surface Grinding",
    desc: "Mirror-finish surfaces to Ra 0.1µm on critical mating faces.",
  },
  {
    num: "05",
    name: "Micro-Drilling",
    desc: "Hole diameters down to 0.1mm in multi-axis configurations.",
  },
  {
    num: "06",
    name: "Swiss Turning",
    desc: "High-volume, high-precision turned components at sub-millimetre scale.",
  },
];

const industries = [
  "Aerospace",
  "Automotive",
  "Medical",
  "Defense",
  "Energy",
  "Electronics",
];

export default function PrecisionMfg() {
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
            01
          </div>
          <div className="relative z-10 container mx-auto px-4 md:px-6 pb-12 md:pb-16 pt-36 md:pt-40">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 border-2 border-[#F97316] px-4 py-2 mb-6 md:mb-8">
                <div className="w-2 h-2 bg-[#F97316]" />
                <span className="text-[#F97316] font-bold text-xs tracking-[0.3em] uppercase">
                  Services / Precision Manufacturing
                </span>
              </div>
              <h1 className="text-[clamp(36px,8vw,100px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Precision
                <br />
                <span className="text-[#F97316]">Manufacturing</span>
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                Tolerances measured in microns. Quality measured in trust.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#F97316]" />
          <div className="absolute top-24 right-24 hidden sm:block">
            <svg
              viewBox="0 0 120 120"
              width="80"
              height="80"
              fill="none"
              className="opacity-20 md:w-[120px] md:h-[120px]"
            >
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="white"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <circle cx="60" cy="60" r="30" stroke="#F97316" strokeWidth="1" />
              <circle cx="60" cy="60" r="10" stroke="white" strokeWidth="1" />
              <line
                x1="10"
                y1="60"
                x2="110"
                y2="60"
                stroke="white"
                strokeWidth="0.5"
              />
              <line
                x1="60"
                y1="10"
                x2="60"
                y2="110"
                stroke="white"
                strokeWidth="0.5"
              />
            </svg>
          </div>
        </section>

        {/* OVERVIEW + SPECS */}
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
                  Built to the
                  <br />
                  last micron.
                </h2>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed mb-5">
                  Clykur Manufacturing's precision manufacturing division operates at the
                  absolute frontier of what machining technology can achieve.
                  Every component has been subjected to multi-stage inspection
                  protocols ensuring dimensional accuracy that exceeds industry
                  standards.
                </p>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  From one-off prototype pieces to million-unit production runs,
                  our 5-axis CNC machining centres, EDM systems, and Swiss-turn
                  lathes handle the most complex geometries across titanium,
                  Inconel, hardened steels, and advanced ceramics.
                </p>
              </div>
              <div className="bg-[#050505]">
                <div className="border-b-2 border-white px-6 md:px-12 py-5 md:py-6">
                  <span className="text-xs font-black tracking-[0.3em] uppercase text-[#A1A1AA]">
                    Key Specifications
                  </span>
                </div>
                <div className="divide-y-2 divide-white">
                  {specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between px-6 md:px-12 py-4 md:py-6 hover:bg-[#0D0D0D] transition-colors"
                    >
                      <span className="text-xs font-black tracking-[0.25em] uppercase text-[#A1A1AA] pr-4">
                        {s.label}
                      </span>
                      <span
                        className="text-2xl md:text-3xl font-black shrink-0"
                        style={{ color: s.color }}
                      >
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CAPABILITIES */}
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
                  Core Capabilities
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  06 Technologies
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white border-2 border-white">
                {capabilities.map((c) => (
                  <div
                    key={c.num}
                    className="bg-[#111111] p-6 md:p-10 hover:bg-[#050505] transition-colors group flex flex-col gap-3 md:gap-4"
                  >
                    <div className="text-[clamp(40px,5vw,72px)] font-black leading-none text-[#1a1a1a] group-hover:text-[#F97316] transition-colors">
                      {c.num}
                    </div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-wide">
                      {c.name}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-sm leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="text-xs font-black tracking-[0.3em] uppercase text-[#A1A1AA] mb-6 md:mb-8">
                Industries Served
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-px bg-white border-2 border-white">
                {industries.map((ind) => (
                  <div
                    key={ind}
                    className="px-4 md:px-6 py-4 md:py-5 font-black tracking-[0.2em] uppercase text-xs md:text-sm bg-[#0D0D0D] hover:bg-[#F97316] hover:text-white transition-all cursor-default text-center"
                  >
                    {ind}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#F97316]">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 md:gap-10">
            <div>
              <div className="text-black/50 font-bold tracking-[0.3em] uppercase text-xs mb-4">
                Precision Manufacturing
              </div>
              <h2 className="text-[clamp(30px,6vw,72px)] font-black uppercase tracking-tighter leading-none text-black">
                Start Your Project.
              </h2>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote"
              className="shrink-0 bg-black text-white border-2 border-black px-8 md:px-12 py-5 md:py-6 font-black tracking-[0.2em] uppercase text-base md:text-lg hover:bg-transparent hover:text-black transition-all"
            >
              Get a Quote →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
