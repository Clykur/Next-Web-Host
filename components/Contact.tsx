import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 lg:py-32 bg-[#050505] border-b-2 border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[clamp(36px,7vw,80px)] font-black uppercase tracking-tight leading-none mb-8 md:mb-12 lg:mb-16"
        >
          Command <span className="text-accent">Center</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-2 border-border">
          {/* Left Form */}
          <div className="p-6 md:p-10 lg:p-12 bg-[#0D0D0D]">
            <h3 className="text-xl md:text-2xl font-bold uppercase mb-6 md:mb-8 tracking-widest border-b-2 border-border pb-4">
              Initiate Protocol
            </h3>
            <form
              className="space-y-5 md:space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-[#050505] border-2 border-border p-3 md:p-4 text-white outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    className="w-full bg-[#050505] border-2 border-border p-3 md:p-4 text-white outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full bg-[#050505] border-2 border-border p-3 md:p-4 text-white outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-[#050505] border-2 border-border p-3 md:p-4 text-white outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                  Project Requirements
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-[#050505] border-2 border-border p-3 md:p-4 text-white outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent text-white font-black uppercase tracking-widest py-4 md:py-5 border-2 border-accent hover:bg-transparent hover:text-accent transition-colors text-sm md:text-base"
              >
                Transmit Request
              </button>
            </form>
          </div>

          {/* Right Info */}
          <div className="p-6 md:p-10 lg:p-12 bg-card border-t-2 lg:border-t-0 lg:border-l-2 border-border flex flex-col justify-between gap-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold uppercase mb-6 md:mb-8 tracking-widest border-b-2 border-border pb-4 text-[#FACC15]">
                Headquarters
              </h3>
              <div className="space-y-6 md:space-y-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Location
                  </div>
                  <div className="text-base md:text-lg font-medium leading-relaxed">
                    100 Industrial Parkway
                    <br />
                    Sector 7, Detroit, MI 48201
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Comm Channels
                  </div>
                  <div className="text-base md:text-lg font-medium space-y-1">
                    <div>T: +1 (800) 555-0199</div>
                    <div>E: operations@nexara.com</div>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">
                    Operating Hours
                  </div>
                  <div className="text-base md:text-lg font-medium space-y-1">
                    <div>Mon – Fri: 24 Hours</div>
                    <div>Sat – Sun: 0600–1800 EST</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-6 border-2 border-border bg-[#050505]">
              <div className="text-xs md:text-sm font-bold uppercase tracking-widest text-accent mb-2">
                System Status
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-[#22C55E] shadow-[0_0_10px_#22C55E] shrink-0" />
                <div className="font-mono text-secondary text-sm md:text-base">
                  All facilities fully operational
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
