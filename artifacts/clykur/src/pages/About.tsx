import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-32 px-6 container mx-auto flex flex-col items-center justify-center text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-black text-[#111111] z-0 select-none pointer-events-none">
            01
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              ABOUT US
            </h1>
            <p className="text-xl md:text-2xl text-[#F97316] font-bold tracking-widest">
              Built by engineers. Driven by precision.
            </p>
          </motion.div>
        </section>

        {/* WHO WE ARE */}
        <section className="py-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          >
            <div>
              <h2 className="text-3xl font-black uppercase tracking-widest mb-8 border-b-2 border-white pb-4">
                WHO WE ARE
              </h2>
              <p className="text-xl leading-relaxed text-gray-300 font-medium">
                Founded in 2004, Clykur Manufacturing was built on a simple premise: industrial engineering needs a new standard. Today, with over 500 engineers and global operations across 12 countries, we deliver uncompromising precision to the most demanding sectors on earth. We don't just build parts; we engineer the critical infrastructure that keeps the modern world moving.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="border-2 border-white p-8 bg-[#0D0D0D]">
                <div className="text-5xl font-black text-[#F97316] mb-2">20+ YEARS</div>
                <div className="text-lg font-bold tracking-widest uppercase">Of Excellence</div>
              </div>
              <div className="border-2 border-white p-8 bg-[#0D0D0D]">
                <div className="text-5xl font-black text-[#F97316] mb-2">500+</div>
                <div className="text-lg font-bold tracking-widest uppercase">Engineers</div>
              </div>
              <div className="border-2 border-white p-8 bg-[#0D0D0D]">
                <div className="text-5xl font-black text-[#F97316] mb-2">12</div>
                <div className="text-lg font-bold tracking-widest uppercase">Countries</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* OUR MISSION */}
        <section className="py-32 bg-[#0D0D0D] border-y-2 border-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto border-l-4 border-[#F97316] pl-8 md:pl-12"
            >
              <h2 className="text-2xl font-black uppercase tracking-widest mb-6 text-[#F97316]">Our Mission</h2>
              <p className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight">
                To engineer manufacturing excellence that powers the world's most demanding industries.
              </p>
            </motion.div>
          </div>
        </section>

        {/* OUR VISION */}
        <section className="py-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div className="border-2 border-white bg-[#111111] p-8 aspect-square flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full stroke-white fill-none stroke-2">
                <rect x="10" y="10" width="80" height="80" />
                <circle cx="50" cy="50" r="20" />
                <path d="M10 10 L90 90 M10 90 L90 10" />
                <circle cx="50" cy="50" r="5" className="fill-[#F97316] stroke-none" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-black uppercase tracking-widest mb-8 border-b-2 border-white pb-4">
                OUR VISION
              </h2>
              <p className="text-xl leading-relaxed text-gray-300 font-medium">
                We envision a future where manufacturing limitations no longer exist. By aggressively investing in automation, advanced materials, and human expertise, we are building the ultimate production ecosystem.
              </p>
            </div>
          </motion.div>
        </section>

        {/* OUR VALUES */}
        <section className="py-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12 text-center">
              OUR VALUES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { num: "01", title: "Precision", desc: "We measure success in microns. Absolute accuracy is our baseline." },
                { num: "02", title: "Integrity", desc: "Honest timelines, transparent processes, and unyielding quality." },
                { num: "03", title: "Innovation", desc: "Continuous improvement of every process, every single day." },
                { num: "04", title: "Scale", desc: "Building systems capable of handling the most massive demands." }
              ].map((val) => (
                <div key={val.num} className="bg-[#0D0D0D] border-2 border-white p-10 hover:border-[#F97316] transition-colors">
                  <div className="text-4xl font-black text-gray-700 mb-6">{val.num}</div>
                  <h3 className="text-2xl font-black uppercase tracking-widest mb-4">{val.title}</h3>
                  <p className="text-gray-400 font-medium">{val.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* LEADERSHIP */}
        <section className="py-24 px-6 container mx-auto border-t-2 border-white">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12">
              LEADERSHIP TEAM
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Marcus Webb", title: "Chief Executive Officer", initials: "MW" },
                { name: "Dr. Anika Roth", title: "Chief Technology Officer", initials: "AR" },
                { name: "James Okafor", title: "Chief Operating Officer", initials: "JO" }
              ].map((leader) => (
                <div key={leader.name} className="border-2 border-white bg-[#0D0D0D]">
                  <div className="aspect-square border-b-2 border-white bg-[#111111] flex items-center justify-center">
                    <div className="text-6xl font-black text-gray-700 tracking-tighter">{leader.initials}</div>
                  </div>
                  <div className="p-6">
                    <div className="text-[#F97316] font-bold text-sm tracking-widest uppercase mb-2">{leader.title}</div>
                    <h3 className="text-2xl font-black uppercase">{leader.name}</h3>
                    <p className="text-gray-400 mt-4 text-sm font-medium">Driving industrial innovation forward.</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
