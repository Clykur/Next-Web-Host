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
  { label: "Lead Time", value: "3–5 Days", color: "#F97316" },
  { label: "Iterations", value: "Unlimited", color: "#22C55E" },
  { label: "Technologies", value: "8+", color: "#FACC15" },
  { label: "Materials Available", value: "120+", color: "#F97316" },
];

const technologies = [
  {
    num: "01",
    name: "SLA 3D Printing",
    desc: "High-resolution stereolithography for functional prototypes with fine surface detail.",
  },
  {
    num: "02",
    name: "SLS Nylon Printing",
    desc: "Selective laser sintering — durable, snap-fit geometry, no support structures.",
  },
  {
    num: "03",
    name: "FDM",
    desc: "Fused deposition modelling for large-volume concept models and fit checks.",
  },
  {
    num: "04",
    name: "CNC Prototype Machining",
    desc: "Machined metal prototypes in production-representative material grades.",
  },
  {
    num: "05",
    name: "Sheet Metal Prototyping",
    desc: "Laser-cut and press-formed sheet metal parts within 48 hours.",
  },
  {
    num: "06",
    name: "Vacuum Casting",
    desc: "Polyurethane casting from silicone moulds — up to 25 parts per tool.",
  },
];

const timeline = [
  { day: "Day 1", label: "Brief", color: "#F97316" },
  { day: "Day 2", label: "CAD", color: "#FACC15" },
  { day: "Day 3", label: "Production", color: "#F97316" },
  { day: "Day 4", label: "QC", color: "#22C55E" },
  { day: "Day 5", label: "Delivery", color: "#22C55E" },
];

export default function RapidPrototyping() {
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
            03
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
                  Services / Rapid Prototyping
                </span>
              </div>
              <h1 className="text-[clamp(36px,8vw,100px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Rapid
                <br />
                <span className="text-[#F97316]">Prototyping</span>
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                From sketch to part in days — not months.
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
                  Speed to insight
                  <br />
                  wins markets.
                </h2>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed mb-5">
                  Clykur Manufacturing's rapid prototyping division compresses the traditional
                  weeks-long development cycle into days, giving engineering
                  teams physical parts in hand before the market window closes.
                </p>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  We accept native CAD files in all major formats and return
                  production-representative prototypes using the same material
                  families as your final production run — ensuring design
                  validation is real, not simulated.
                </p>
              </div>
              <div className="bg-[#050505]">
                <div className="border-b-2 border-white px-6 md:px-12 py-5 md:py-6">
                  <span className="text-xs font-black tracking-[0.3em] uppercase text-[#A1A1AA]">
                    Service Metrics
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
                        className="text-xl md:text-2xl font-black shrink-0"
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

        {/* TECHNOLOGIES */}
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
                  Technologies
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  06 Methods
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white border-2 border-white">
                {technologies.map((t) => (
                  <div
                    key={t.num}
                    className="bg-[#111111] p-6 md:p-10 hover:bg-[#050505] transition-colors group flex flex-col gap-3 md:gap-4"
                  >
                    <div className="text-[clamp(40px,5vw,72px)] font-black leading-none text-[#1a1a1a] group-hover:text-[#F97316] transition-colors">
                      {t.num}
                    </div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-wide">
                      {t.name}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-sm leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* TIMELINE */}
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
                  5-Day Timeline
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  Standard Track
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-white border-2 border-white">
                {timeline.map((t) => (
                  <div
                    key={t.day}
                    className="bg-[#0D0D0D] p-6 md:p-10 hover:bg-[#111111] transition-colors group text-center"
                  >
                    <div
                      className="font-black text-xs tracking-[0.3em] uppercase mb-3 md:mb-4"
                      style={{ color: t.color }}
                    >
                      {t.day}
                    </div>
                    <div className="text-2xl md:text-3xl font-black uppercase">
                      {t.label}
                    </div>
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
                Rapid Prototyping
              </div>
              <h2 className="text-[clamp(30px,6vw,72px)] font-black uppercase tracking-tighter leading-none text-black">
                Need a Part Fast?
              </h2>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote-prototyping"
              className="shrink-0 bg-black text-white border-2 border-black px-8 md:px-12 py-5 md:py-6 font-black tracking-[0.2em] uppercase text-base md:text-lg hover:bg-transparent hover:text-black transition-all"
            >
              Upload CAD →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
