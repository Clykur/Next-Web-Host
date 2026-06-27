"use client";

import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Rocket, Globe2, Wallet, TrendingUp } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const jobs = [
  {
    title: "Senior Mechanical Engineer",
    dept: "Engineering",
    loc: "Munich, Germany",
    type: "Full-time",
  },
  {
    title: "Automation Specialist",
    dept: "Manufacturing",
    loc: "Detroit, USA",
    type: "Full-time",
  },
  {
    title: "CNC Machinist",
    dept: "Production",
    loc: "Seoul, South Korea",
    type: "Full-time",
  },
  {
    title: "Quality Assurance Lead",
    dept: "QA",
    loc: "Singapore",
    type: "Full-time",
  },
  {
    title: "Supply Chain Manager",
    dept: "Operations",
    loc: "London, UK",
    type: "Full-time",
  },
  {
    title: "Process Engineer",
    dept: "Engineering",
    loc: "Toronto, Canada",
    type: "Full-time",
  },
];

const benefits = [
  {
    icon: <Rocket size={28} />,
    title: "Cutting-Edge Tech",
    desc: "Work with the most advanced CNC, robotics, and automation systems in the industry.",
  },
  {
    icon: <Globe2 size={28} />,
    title: "Global Impact",
    desc: "Your work ships to aerospace, healthcare, energy, and automotive clients worldwide.",
  },
  {
    icon: <Wallet size={28} />,
    title: "Competitive Pay",
    desc: "Top-quartile compensation, performance bonuses, and equity participation at all levels.",
  },
  {
    icon: <TrendingUp size={28} />,
    title: "Growth Culture",
    desc: "Structured development paths, external conference budgets, and internal mobility.",
  },
];

export default function Careers() {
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
                  Now Hiring — 6 Open Roles
                </span>
              </div>
              <h1 className="text-[clamp(48px,10vw,120px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Careers
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                Join the engineers building infrastructure the world depends on.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#22C55E]" />
        </section>

        {/* BENEFITS */}
        <section className="border-b-2 border-white">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                  Why Clykur Manufacturing
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  04 Reasons
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white border-2 border-white">
                {benefits.map((b, i) => (
                  <div
                    key={i}
                    className="bg-[#0D0D0D] p-6 md:p-10 flex flex-col gap-5 md:gap-6 hover:bg-[#111111] transition-colors group"
                  >
                    <div className="text-[#F97316] group-hover:scale-110 transition-transform w-fit">
                      {b.icon}
                    </div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-wide">
                      {b.title}
                    </h3>
                    <p className="text-[#A1A1AA] font-medium text-sm leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* OPEN POSITIONS */}
        <section className="border-b-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                  Open Positions
                </h2>
                <span className="text-[#22C55E] font-bold tracking-[0.2em] uppercase text-xs">
                  {jobs.length} Roles
                </span>
              </div>
              <div className="flex flex-col gap-0 border-2 border-white divide-y-2 divide-white">
                {jobs.map((job, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 md:gap-6 px-5 md:px-8 py-6 md:py-8 bg-[#111111] hover:bg-[#050505] transition-colors group"
                  >
                    <div className="flex flex-col gap-2 md:gap-3">
                      <div className="flex flex-wrap gap-2 md:gap-3">
                        <span className="border-2 border-[#F97316] text-[#F97316] px-3 py-1 text-xs font-black uppercase tracking-[0.2em]">
                          {job.dept}
                        </span>
                        <span className="border-2 border-[#333] text-[#A1A1AA] px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide">
                        {job.title}
                      </h3>
                      <p className="text-[#A1A1AA] font-medium text-sm">
                        {job.loc}
                      </p>
                    </div>
                    <button
                      data-testid={`button-apply-${i}`}
                      className="shrink-0 border-2 border-white px-6 md:px-8 py-3 md:py-4 font-black tracking-[0.2em] uppercase text-sm hover:bg-white hover:text-[#050505] transition-all group-hover:border-[#F97316] group-hover:text-[#F97316] group-hover:hover:bg-[#F97316] group-hover:hover:text-white"
                    >
                      Apply Now →
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CULTURE QUOTE */}
        <section className="py-24 md:py-40 border-b-2 border-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="text-[clamp(60px,12vw,160px)] font-black text-[#111111] leading-none select-none mb-6 md:mb-8">
                "
              </div>
              <h2 className="text-[clamp(24px,5vw,64px)] font-black uppercase tracking-tighter leading-tight max-w-4xl -mt-12 md:-mt-16">
                We don't hire for roles.
                <br />
                <span className="text-[#F97316]">We hire for the future.</span>
              </h2>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
