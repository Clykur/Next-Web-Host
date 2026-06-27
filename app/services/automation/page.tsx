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
  { label: "Cycle Time Reduction", value: "Up to 300%", color: "#F97316" },
  { label: "Uptime Guarantee", value: "99.5%", color: "#22C55E" },
  { label: "Systems Deployed", value: "80+", color: "#FACC15" },
  { label: "Average ROI Timeline", value: "18 Months", color: "#F97316" },
];

const automationTypes = [
  {
    num: "01",
    name: "Robotic Welding",
    desc: "Custom welding cells with AI-driven weld quality monitoring and adaptive path correction.",
  },
  {
    num: "02",
    name: "Vision Systems",
    desc: "Machine-vision quality gates operating at line speed — zero manual inspection required.",
  },
  {
    num: "03",
    name: "Conveyor Systems",
    desc: "Intelligent material handling with dynamic routing and real-time throughput optimisation.",
  },
  {
    num: "04",
    name: "PLC Programming",
    desc: "Siemens, Allen-Bradley, and Mitsubishi PLC configuration and custom HMI design.",
  },
  {
    num: "05",
    name: "SCADA Integration",
    desc: "Full-plant supervisory control and data acquisition with live OEE dashboards.",
  },
  {
    num: "06",
    name: "Cobots",
    desc: "Collaborative robot deployment for mixed human-machine workstations.",
  },
];

const steps = [
  {
    num: "01",
    label: "Audit",
    desc: "Operational deep-dive. We map every bottleneck.",
  },
  { num: "02", label: "Design", desc: "System architecture and simulation." },
  {
    num: "03",
    label: "Deploy",
    desc: "On-site installation and commissioning.",
  },
  {
    num: "04",
    label: "Optimise",
    desc: "Ongoing performance tracking and tuning.",
  },
];

export default function Automation() {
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
            02
          </div>
          <div className="relative z-10 container mx-auto px-4 md:px-6 pb-12 md:pb-16 pt-36 md:pt-40">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 border-2 border-[#FACC15] px-4 py-2 mb-6 md:mb-8">
                <div className="w-2 h-2 bg-[#FACC15]" />
                <span className="text-[#FACC15] font-bold text-xs tracking-[0.3em] uppercase">
                  Services / Industrial Automation
                </span>
              </div>
              <h1 className="text-[clamp(36px,8vw,100px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Industrial
                <br />
                <span className="text-[#F97316]">Automation</span>
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                From concept to running line — engineered end to end.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#FACC15]" />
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
                  Lines that run.
                  <br />
                  Results that show.
                </h2>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed mb-5">
                  Our automation engineering teams design, install, and
                  commission complete production line systems. We start with a
                  deep operational audit, identify the highest-leverage
                  bottlenecks, and engineer targeted solutions that deliver
                  measurable cycle-time improvements from day one.
                </p>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  Whether deploying robotic welding cells, machine-vision
                  quality gates, or full SCADA-controlled facilities, our teams
                  remain on-site through commissioning and provide ongoing
                  performance optimisation contracts.
                </p>
              </div>
              <div className="bg-[#050505]">
                <div className="border-b-2 border-white px-6 md:px-12 py-5 md:py-6">
                  <span className="text-xs font-black tracking-[0.3em] uppercase text-[#A1A1AA]">
                    Performance Metrics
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

        {/* AUTOMATION TYPES */}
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
                  Automation Types
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  06 Systems
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white border-2 border-white">
                {automationTypes.map((a) => (
                  <div
                    key={a.num}
                    className="bg-[#111111] p-6 md:p-10 hover:bg-[#050505] transition-colors group flex flex-col gap-3 md:gap-4"
                  >
                    <div className="text-[clamp(40px,5vw,72px)] font-black leading-none text-[#1a1a1a] group-hover:text-[#F97316] transition-colors">
                      {a.num}
                    </div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-wide">
                      {a.name}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-sm leading-relaxed">
                      {a.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROCESS */}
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
                  Our Process
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  04 Stages
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white border-2 border-white">
                {steps.map((s, i) => (
                  <div
                    key={s.num}
                    className="bg-[#0D0D0D] p-6 md:p-10 hover:bg-[#111111] transition-colors group"
                  >
                    <div className="text-[#F97316] text-4xl md:text-5xl font-black mb-4 md:mb-6">
                      {s.num}
                    </div>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide mb-3 md:mb-4">
                      {s.label}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-sm leading-relaxed">
                      {s.desc}
                    </p>
                    {i < steps.length - 1 && (
                      <div className="mt-6 text-[#333] font-black text-2xl hidden lg:block">
                        →
                      </div>
                    )}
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
                Industrial Automation
              </div>
              <h2 className="text-[clamp(30px,6vw,72px)] font-black uppercase tracking-tighter leading-none text-black">
                Automate Your Line.
              </h2>
            </div>
            <Link
              href="/contact"
              data-testid="link-get-quote-automation"
              className="shrink-0 bg-black text-white border-2 border-black px-8 md:px-12 py-5 md:py-6 font-black tracking-[0.2em] uppercase text-base md:text-lg hover:bg-transparent hover:text-black transition-all"
            >
              Book an Audit →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
