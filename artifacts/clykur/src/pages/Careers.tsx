import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Rocket, Globe2, Wallet, TrendingUp } from "lucide-react";

export default function Careers() {
  const jobs = [
    { title: "Senior Mechanical Engineer", dept: "Engineering", loc: "Munich, Germany" },
    { title: "Automation Specialist", dept: "Manufacturing", loc: "Detroit, USA" },
    { title: "CNC Machinist", dept: "Production", loc: "Seoul, South Korea" },
    { title: "Quality Assurance Lead", dept: "QA", loc: "Singapore" },
    { title: "Supply Chain Manager", dept: "Operations", loc: "London, UK" },
    { title: "Process Engineer", dept: "Engineering", loc: "Toronto, Canada" }
  ];

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-32 px-6 container mx-auto flex flex-col items-center justify-center text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-black text-[#111111] z-0 select-none pointer-events-none">
            03
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              CAREERS
            </h1>
            <p className="text-xl md:text-2xl text-[#F97316] font-bold tracking-widest">
              Join the engineers building the future.
            </p>
          </motion.div>
        </section>

        {/* WHY CLYKUR */}
        <section className="py-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12 border-b-2 border-white pb-4">
              WHY CLYKUR
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <Rocket size={40} />, title: "Cutting-Edge Tech" },
                { icon: <Globe2 size={40} />, title: "Global Impact" },
                { icon: <Wallet size={40} />, title: "Competitive Pay" },
                { icon: <TrendingUp size={40} />, title: "Growth Culture" }
              ].map((benefit, idx) => (
                <div key={idx} className="bg-[#0D0D0D] border-2 border-white p-8 hover:border-[#F97316] transition-colors text-center flex flex-col items-center">
                  <div className="text-[#F97316] mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-black uppercase tracking-widest">{benefit.title}</h3>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* OPEN POSITIONS */}
        <section className="py-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12 border-b-2 border-white pb-4">
              OPEN POSITIONS
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {jobs.map((job, idx) => (
                <div key={idx} className="bg-[#0D0D0D] border-2 border-white p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-[#F97316] transition-colors">
                  <div>
                    <div className="flex gap-3 mb-4">
                      <span className="px-3 py-1 border-2 border-[#F97316] text-[#F97316] text-xs font-bold uppercase tracking-widest">{job.dept}</span>
                      <span className="px-3 py-1 border-2 border-white text-xs font-bold uppercase tracking-widest">Full-time</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-wide mb-2">{job.title}</h3>
                    <p className="text-gray-400 font-medium">{job.loc}</p>
                  </div>
                  <button className="border-2 border-white px-8 py-3 font-bold tracking-widest uppercase hover:bg-white hover:text-[#000000] transition-colors whitespace-nowrap">
                    APPLY NOW →
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Culture Quote */}
        <section className="py-32 bg-[#111111] border-y-2 border-white text-center">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-[#F97316]">
                "We don't hire for roles. We hire for the future."
              </h2>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
