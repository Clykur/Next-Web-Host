"use client";

import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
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
        <section className="relative min-h-[70vh] flex items-end border-b-2 border-white overflow-hidden bg-[#050505]">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute top-8 right-8 font-black text-[clamp(80px,18vw,260px)] leading-none text-[#0D0D0D] select-none pointer-events-none z-0">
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
                  Company
                </span>
              </div>
              <h1 className="text-[clamp(48px,10vw,120px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                About
                <br />
                <span className="text-[#F97316]">Clykur Manufacturing</span>
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                Built by engineers. Driven by precision. Scaled for the world.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#F97316]" />
          <div className="absolute top-24 right-0 w-8 h-8 border-t-2 border-r-2 border-[#FACC15]" />
        </section>

        {/* WHO WE ARE */}
        <section className="py-16 md:py-32 border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              {/* Sidebar label — desktop only */}
              <div className="lg:col-span-1 border-r-2 border-white mr-8 hidden lg:block">
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#A1A1AA] [writing-mode:vertical-rl] rotate-180 inline-block pt-4">
                  Who We Are
                </span>
              </div>

              {/* Left text */}
              <div className="lg:col-span-5 pr-0 pb-10 lg:pr-12 lg:pb-0 border-b-2 border-r-0 lg:border-b-0 lg:border-r-2 border-white">
                <div className="text-[#FACC15] font-bold tracking-[0.3em] uppercase text-xs mb-5">
                  — EST. 2004
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none mb-6 md:mb-8">
                  Founded on
                  <br />
                  precision.
                </h2>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed mb-5">
                  Clykur Manufacturing Manufacturing was founded in 2004 on a single premise:
                  the industrial sector deserved a new standard. Today, with
                  over 500 engineers deployed across 12 countries, we deliver
                  uncompromising precision to the most demanding sectors on
                  earth.
                </p>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  We don't build parts. We engineer the critical infrastructure
                  that keeps the modern world moving.
                </p>
              </div>

              {/* Right stats */}
              <div className="lg:col-span-6 pl-0 pt-10 lg:pl-12 lg:pt-0">
                <div className="grid grid-cols-1 gap-0 border-2 border-white divide-y-2 divide-white">
                  {[
                    {
                      val: "20+",
                      label: "Years of Operation",
                      color: "#F97316",
                    },
                    {
                      val: "500+",
                      label: "Engineers Worldwide",
                      color: "#FACC15",
                    },
                    { val: "12", label: "Countries", color: "#22C55E" },
                    { val: "99.8%", label: "Quality Rate", color: "#F97316" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between px-6 md:px-8 py-5 md:py-6 bg-[#0D0D0D] hover:bg-[#111111] transition-colors"
                    >
                      <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#A1A1AA]">
                        {s.label}
                      </span>
                      <span
                        className="text-3xl md:text-4xl font-black"
                        style={{ color: s.color }}
                      >
                        {s.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MISSION */}
        <section className="py-16 md:py-32 bg-[#F97316] border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="text-black/50 font-bold tracking-[0.3em] uppercase text-xs mb-6 md:mb-8">
                Our Mission
              </div>
              <h2 className="text-[clamp(28px,6vw,80px)] font-black uppercase tracking-tighter leading-none text-black max-w-5xl">
                To engineer manufacturing excellence that powers the world's
                most demanding industries.
              </h2>
            </motion.div>
          </div>
        </section>

        {/* VISION */}
        <section className="py-16 md:py-32 border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-0"
            >
              {/* Left */}
              <div className="pr-0 pb-12 lg:pr-16 lg:pb-0 border-b-2 border-r-0 lg:border-b-0 lg:border-r-2 border-white">
                <div className="text-[#FACC15] font-bold tracking-[0.3em] uppercase text-xs mb-5">
                  Our Vision
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-6 md:mb-8">
                  No limits.
                  <br />
                  Ever.
                </h2>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed mb-5">
                  We envision a future where manufacturing limitations no longer
                  exist. By aggressively investing in automation, advanced
                  materials, and human expertise, we are building the ultimate
                  production ecosystem.
                </p>
                <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-relaxed">
                  Every process, every system, every hire at Clykur Manufacturing is chosen
                  with this singular future in mind.
                </p>
              </div>
              {/* Right viz */}
              <div className="pl-0 pt-12 lg:pl-16 lg:pt-0 flex items-center justify-center">
                <div className="w-full max-w-sm md:max-w-full aspect-square border-2 border-white bg-[#0D0D0D] relative overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                      backgroundSize: "30px 30px",
                    }}
                  />
                  <svg
                    viewBox="0 0 400 400"
                    className="w-full h-full p-8 md:p-12"
                    fill="none"
                  >
                    <motion.rect
                      x="60"
                      y="60"
                      width="280"
                      height="280"
                      stroke="#ffffff"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 2 }}
                      viewport={{ once: true }}
                    />
                    <motion.circle
                      cx="200"
                      cy="200"
                      r="100"
                      stroke="#F97316"
                      strokeWidth="2"
                      strokeDasharray="8 4"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{ originX: "200px", originY: "200px" }}
                    />
                    <motion.circle
                      cx="200"
                      cy="200"
                      r="50"
                      stroke="#FACC15"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      viewport={{ once: true }}
                    />
                    <circle cx="200" cy="200" r="8" fill="#F97316" />
                    <line
                      x1="60"
                      y1="200"
                      x2="340"
                      y2="200"
                      stroke="#333"
                      strokeWidth="1"
                    />
                    <line
                      x1="200"
                      y1="60"
                      x2="200"
                      y2="340"
                      stroke="#333"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#F97316]" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#F97316]" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* VALUES */}
        <section className="py-16 md:py-32 bg-[#0D0D0D] border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                  Our Values
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  04 Principles
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white">
                {[
                  {
                    num: "01",
                    title: "Precision",
                    desc: "We measure success in microns. Absolute dimensional accuracy is our minimum acceptable standard, not a premium feature.",
                    color: "#F97316",
                  },
                  {
                    num: "02",
                    title: "Integrity",
                    desc: "Honest lead times, transparent processes, and unyielding quality commitments — even when they cost us.",
                    color: "#FACC15",
                  },
                  {
                    num: "03",
                    title: "Innovation",
                    desc: "Continuous improvement of every process, tool, and system. Complacency is the enemy of precision.",
                    color: "#22C55E",
                  },
                  {
                    num: "04",
                    title: "Scale",
                    desc: "Systems built to handle the most massive demands on earth, from one prototype to one million units.",
                    color: "#F97316",
                  },
                ].map((v) => (
                  <div
                    key={v.num}
                    className="bg-[#111111] p-6 md:p-12 hover:bg-[#050505] transition-colors group"
                  >
                    <div className="text-5xl md:text-7xl font-black mb-6 md:mb-8 text-[#1a1a1a] group-hover:text-[#2a2a2a] transition-colors">
                      {v.num}
                    </div>
                    <h3
                      className="text-2xl md:text-3xl font-black uppercase tracking-wide mb-3 md:mb-4"
                      style={{ color: v.color }}
                    >
                      {v.title}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-base md:text-lg leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="py-16 md:py-32 border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                  Leadership
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  Executive Team
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-white">
                {[
                  {
                    name: "Marcus Webb",
                    title: "Chief Executive Officer",
                    initials: "MW",
                    bio: "25 years driving industrial innovation across 4 continents.",
                  },
                  {
                    name: "Dr. Anika Roth",
                    title: "Chief Technology Officer",
                    initials: "AR",
                    bio: "Pioneer in adaptive CNC systems and precision robotics.",
                  },
                  {
                    name: "James Okafor",
                    title: "Chief Operating Officer",
                    initials: "JO",
                    bio: "Scaled Clykur Manufacturing from 3 facilities to a 40-country operation.",
                  },
                ].map((l) => (
                  <div
                    key={l.name}
                    className="bg-[#0D0D0D] group hover:bg-[#111111] transition-colors"
                  >
                    <div className="aspect-[4/3] border-b-2 border-white flex items-center justify-center relative overflow-hidden bg-[#111111]">
                      <div
                        className="absolute inset-0 opacity-5"
                        style={{
                          backgroundImage:
                            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                          backgroundSize: "20px 20px",
                        }}
                      />
                      <div className="relative z-10 text-6xl md:text-7xl font-black text-[#222] group-hover:text-[#2a2a2a] transition-colors">
                        {l.initials}
                      </div>
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#F97316] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-5 md:p-8">
                      <div className="text-[#F97316] font-bold text-xs tracking-[0.25em] uppercase mb-2 md:mb-3">
                        {l.title}
                      </div>
                      <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide mb-2 md:mb-3">
                        {l.name}
                      </h3>
                      <p className="text-[#A1A1AA] font-medium text-sm md:text-base">
                        {l.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
