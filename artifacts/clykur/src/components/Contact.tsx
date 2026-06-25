import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#050505] border-b-2 border-border">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-16"
        >
          Command <span className="text-accent">Center</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-2 border-border">
          {/* Left Form */}
          <div className="p-8 lg:p-12 bg-[#0D0D0D]">
            <h3 className="text-2xl font-bold uppercase mb-8 tracking-widest border-b-2 border-border pb-4">Initiate Protocol</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Name</label>
                  <input type="text" className="w-full bg-[#050505] border-2 border-border p-4 text-white outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Company</label>
                  <input type="text" className="w-full bg-[#050505] border-2 border-border p-4 text-white outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Email</label>
                  <input type="email" className="w-full bg-[#050505] border-2 border-border p-4 text-white outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Phone</label>
                  <input type="tel" className="w-full bg-[#050505] border-2 border-border p-4 text-white outline-none focus:border-accent transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Project Requirements</label>
                <textarea rows={4} className="w-full bg-[#050505] border-2 border-border p-4 text-white outline-none focus:border-accent transition-colors resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-accent text-white font-black uppercase tracking-widest py-5 border-2 border-accent hover:bg-transparent hover:text-accent transition-colors text-lg">
                Transmit Request
              </button>
            </form>
          </div>

          {/* Right Info */}
          <div className="p-8 lg:p-12 bg-card border-t-2 lg:border-t-0 lg:border-l-2 border-border flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold uppercase mb-8 tracking-widest border-b-2 border-border pb-4 text-[#FACC15]">Headquarters</h3>
              
              <div className="space-y-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Location</div>
                  <div className="text-lg font-medium">
                    100 Industrial Parkway<br/>
                    Sector 7, Detroit, MI 48201
                  </div>
                </div>
                
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Comm Channels</div>
                  <div className="text-lg font-medium space-y-1">
                    <div>T: +1 (800) 555-0199</div>
                    <div>E: operations@clykur.com</div>
                  </div>
                </div>
                
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Operating Hours</div>
                  <div className="text-lg font-medium space-y-1">
                    <div>Mon - Fri: 24 Hours</div>
                    <div>Sat - Sun: 0600 - 1800 EST</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 border-2 border-border bg-[#050505]">
              <div className="text-sm font-bold uppercase tracking-widest text-accent mb-2">System Status</div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-[#22C55E] shadow-[0_0_10px_#22C55E]"></div>
                <div className="font-mono text-secondary">All facilities fully operational</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
