"use client";

import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const allProjects = [
  {
    id: "01",
    name: "Project Titan",
    industry: "Automotive",
    desc: "Fully automated robotic chassis assembly system. 300% cycle time improvement, zero field failures.",
    result: "300% faster cycle time",
  },
  {
    id: "02",
    name: "Aero-X Turbine",
    industry: "Aerospace",
    desc: "5-axis CNC machining of heat-resistant titanium turbine blades. 15% weight reduction achieved.",
    result: "15% weight reduction",
  },
  {
    id: "03",
    name: "Grid-Scale Storage",
    industry: "Energy",
    desc: "Heavy-duty fabricated steel battery enclosures rated to withstand category 4 hurricane forces.",
    result: "40 sites deployed",
  },
  {
    id: "04",
    name: "MedFrame Pro",
    industry: "Healthcare",
    desc: "Surgical instrument housings manufactured to ISO 13485, cleanroom-validated tolerances.",
    result: "Zero contamination events",
  },
  {
    id: "05",
    name: "NovaDrive",
    industry: "Automotive",
    desc: "High-voltage EV powertrain components — precision housings, bus bars, and thermal plates.",
    result: "1.2M units produced",
  },
  {
    id: "06",
    name: "SolarRig",
    industry: "Energy",
    desc: "Precision-formed aluminium solar mounting systems for utility-scale installations.",
    result: "2.4GW installed capacity",
  },
];

const filters = ["ALL", "AUTOMOTIVE", "AEROSPACE", "ENERGY", "HEALTHCARE"];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
  const [active, setActive] = useState("ALL");
  const { scrollYProgress } = useScroll();

  const shown =
    active === "ALL"
      ? allProjects
      : allProjects.filter((p) => p.industry.toUpperCase() === active);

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
                  Case Studies
                </span>
              </div>
              <h1 className="text-[clamp(48px,10vw,120px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Projects
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                From the most demanding production environments on earth.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#FACC15]" />
        </section>

        {/* FILTER */}
        <section className="border-b-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex overflow-x-auto scrollbar-none">
              {filters.map((f) => (
                <button
                  key={f}
                  data-testid={`button-filter-${f.toLowerCase()}`}
                  onClick={() => setActive(f)}
                  className={`shrink-0 px-5 md:px-8 py-4 md:py-5 font-black tracking-[0.2em] uppercase text-xs md:text-sm border-r-2 border-white transition-all ${active === f ? "bg-[#F97316] text-white" : "text-[#A1A1AA] hover:text-white hover:bg-[#111111]"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* GRID */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {shown.map((proj, i) => (
                <motion.div
                  key={proj.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    data-testid={`card-project-${proj.id}`}
                    className="
              relative
              h-full
              bg-[#0D0D0D]
              p-6
              md:p-10
              flex
              flex-col
              justify-between
              group
              cursor-pointer
              transition-all
              duration-300
              border-2
              border-transparent
              hover:border-white
              hover:bg-[#111111]
              hover:-translate-y-2
            "
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6 md:mb-10">
                        <span className="text-[clamp(40px,6vw,72px)] font-black leading-none text-[#1a1a1a] group-hover:text-[#F97316] transition-colors duration-300">
                          {proj.id}
                        </span>

                        <span className="border-2 border-[#333] px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#A1A1AA] group-hover:border-[#F97316] group-hover:text-[#F97316] transition-colors duration-300">
                          {proj.industry}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide mb-4">
                        {proj.name}
                      </h3>

                      <p className="text-[#A1A1AA] font-medium leading-relaxed mb-8">
                        {proj.desc}
                      </p>

                      <div className="inline-flex items-center gap-2 border-l-4 border-[#22C55E] pl-4">
                        <span className="text-[#22C55E] font-bold text-sm tracking-wide">
                          {proj.result}
                        </span>
                      </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-[#222] group-hover:border-[#F97316] transition-colors duration-300 flex items-center justify-between">
                      <span className="text-[#F97316] font-bold tracking-[0.2em] uppercase text-xs">
                        View Case Study
                      </span>

                      <span className="text-[#F97316] text-xl font-black group-hover:translate-x-2 transition-transform duration-300">
                        →
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="border-t-2 border-white bg-[#050505]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 md:gap-12">
              <div>
                <div className="text-[#FACC15] font-bold tracking-[0.3em] uppercase text-xs mb-4 md:mb-6">
                  Ready to build?
                </div>
                <h2 className="text-[clamp(36px,7vw,96px)] font-black uppercase tracking-tighter leading-none">
                  Start Your
                  <br />
                  <span className="text-[#F97316]">Project.</span>
                </h2>
              </div>
              <div className="shrink-0">
                <Link
                  href="/contact"
                  data-testid="link-get-quote"
                  className="block border-2 border-white bg-[#F97316] px-8 md:px-12 py-5 md:py-6 text-lg md:text-xl font-black tracking-[0.2em] uppercase text-white hover:bg-white hover:text-[#050505] transition-all"
                >
                  Get a Quote →
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
