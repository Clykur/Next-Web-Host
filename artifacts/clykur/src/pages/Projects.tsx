import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

export default function Projects() {
  const projects = [
    { id: "01", name: "Project Titan", industry: "Automotive", desc: "Robotic chassis assembly" },
    { id: "02", name: "Aero-X Turbine", industry: "Aerospace", desc: "5-axis titanium blade machining" },
    { id: "03", name: "Grid-Scale Storage", industry: "Energy", desc: "Battery enclosure fabrication" },
    { id: "04", name: "MedFrame Pro", industry: "Healthcare", desc: "Surgical instrument housings" },
    { id: "05", name: "NovaDrive", industry: "Automotive", desc: "EV powertrain components" },
    { id: "06", name: "SolarRig", industry: "Energy", desc: "Precision solar mounting systems" },
  ];

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-32 px-6 container mx-auto flex flex-col items-center justify-center text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-black text-[#111111] z-0 select-none pointer-events-none">
            02
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              PROJECTS
            </h1>
            <p className="text-xl md:text-2xl text-[#F97316] font-bold tracking-widest">
              Case studies from the most demanding production environments.
            </p>
          </motion.div>
        </section>

        {/* Filter Bar */}
        <section className="py-8 border-y-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="border-2 border-[#F97316] text-[#F97316] px-6 py-2 font-bold tracking-widest uppercase">ALL</button>
              <button className="border-2 border-white text-white px-6 py-2 font-bold tracking-widest uppercase hover:border-[#F97316] hover:text-[#F97316] transition-colors">AUTOMOTIVE</button>
              <button className="border-2 border-white text-white px-6 py-2 font-bold tracking-widest uppercase hover:border-[#F97316] hover:text-[#F97316] transition-colors">AEROSPACE</button>
              <button className="border-2 border-white text-white px-6 py-2 font-bold tracking-widest uppercase hover:border-[#F97316] hover:text-[#F97316] transition-colors">ENERGY</button>
              <button className="border-2 border-white text-white px-6 py-2 font-bold tracking-widest uppercase hover:border-[#F97316] hover:text-[#F97316] transition-colors">HEALTHCARE</button>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((proj) => (
              <Link key={proj.id} href="#" className="block group">
                <div className="border-2 border-white bg-[#0D0D0D] p-8 h-full flex flex-col justify-between group-hover:border-[#F97316] group-hover:-translate-y-2 transition-all duration-300">
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <span className="text-5xl font-black text-gray-700 group-hover:text-[#F97316] transition-colors">{proj.id}</span>
                      <span className="px-3 py-1 border-2 border-white text-xs font-bold uppercase tracking-widest group-hover:border-[#F97316] transition-colors">{proj.industry}</span>
                    </div>
                    <h3 className="text-3xl font-black uppercase mb-4">{proj.name}</h3>
                    <p className="text-gray-400 font-medium mb-8">{proj.desc}</p>
                  </div>
                  <div className="text-[#F97316] font-bold tracking-widest uppercase flex items-center gap-2">
                    VIEW CASE STUDY <span className="text-xl">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </section>

        {/* CTA */}
        <section className="py-32 bg-[#F97316] text-[#000000] text-center border-t-2 border-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12">START YOUR PROJECT</h2>
              <Link href="/contact" className="inline-block border-4 border-[#000000] bg-[#000000] text-white px-12 py-5 text-xl font-black tracking-widest uppercase hover:bg-transparent hover:text-[#000000] transition-colors">
                GET A QUOTE
              </Link>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
