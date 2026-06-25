import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-[#0D0D0D] border-b-2 border-border">
      <div className="absolute top-0 right-0 text-[300px] font-black leading-none text-white/5 select-none pointer-events-none -translate-y-1/4 translate-x-1/4">
        01
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0"
        >
          <div className="lg:col-span-5 lg:pr-12">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-8">
              We Build<br/>
              <span className="text-accent">The Machine</span>
            </h2>
            <p className="text-xl text-secondary font-medium leading-relaxed border-l-4 border-accent pl-6">
              Clykur is a heavy-duty manufacturing powerhouse. We don't just assemble parts; we engineer scalable solutions for the world's most demanding industries.
            </p>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:border-l-2 lg:border-border lg:pl-12">
            <div className="border-2 border-border bg-card p-8">
              <h3 className="text-xl font-bold tracking-widest uppercase mb-4 text-[#FACC15]">Mission</h3>
              <p className="text-secondary">To deliver uncompromising precision and scale in industrial manufacturing, enabling our partners to dominate their sectors.</p>
            </div>
            
            <div className="border-2 border-border bg-card p-8">
              <h3 className="text-xl font-bold tracking-widest uppercase mb-4 text-[#FACC15]">Vision</h3>
              <p className="text-secondary">A future where complex engineering bottlenecks are solved seamlessly through intelligent, automated production.</p>
            </div>
            
            <div className="border-2 border-border bg-card p-8 sm:col-span-2">
              <h3 className="text-xl font-bold tracking-widest uppercase mb-4 text-[#FACC15]">Values</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="font-bold">01. Precision</div>
                <div className="font-bold">02. Scale</div>
                <div className="font-bold">03. Resilience</div>
                <div className="font-bold">04. Innovation</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
