import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 flex items-center border-b-2 border-border overflow-hidden bg-[#050505]">
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            className="flex flex-col justify-center min-w-0 max-w-full"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <h1 className="max-w-[8ch] text-[clamp(42px,7vw,96px)] leading-[0.88] font-black uppercase tracking-tight text-primary mb-8">
              Engineering
              <br />
              The Future
              <br />
              Of Manufacturing
            </h1>

            <p className="max-w-xl text-base md:text-xl text-secondary leading-relaxed font-medium mb-10">
              Heavy-duty precision parts, industrial automation systems, and
              scalable engineering solutions for global businesses.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <a
                href="#contact"
                className="bg-accent text-white border-2 border-accent px-8 py-4 font-bold tracking-widest uppercase transition-all hover:bg-transparent hover:text-accent"
              >
                Get a Quote
              </a>

              <a
                href="#capabilities"
                className="border-2 border-primary text-primary px-8 py-4 font-bold tracking-widest uppercase transition-all hover:bg-primary hover:text-black"
              >
                View Capabilities
              </a>
            </div>

            <div className="flex flex-wrap gap-12 border-t-2 border-border/30 pt-8">
              <div>
                <div className="text-3xl font-black text-[#FACC15]">500+</div>
                <div className="mt-1 text-xs uppercase tracking-widest font-bold text-secondary">
                  Projects
                </div>
              </div>

              <div>
                <div className="text-3xl font-black text-[#FACC15]">100+</div>
                <div className="mt-1 text-xs uppercase tracking-widest font-bold text-secondary">
                  Clients
                </div>
              </div>

              <div>
                <div className="text-3xl font-black text-[#FACC15]">
                  99.8%
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest font-bold text-secondary">
                  Quality Rate
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Graphic */}
          <motion.div
            className="hidden lg:flex justify-end items-center mb-40"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.8 }}
          >
            <div className="relative w-full max-w-[560px] aspect-square border-2 border-border bg-[#0D0D0D] p-5">
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-accent" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-accent" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-accent" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-accent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 400 400"
                  className="w-[80%] h-[80%]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <motion.path
                    d="M50 200 L150 50 L350 50 L250 200 L350 350 L150 350 Z"
                    className="stroke-accent"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "linear",
                    }}
                  />

                  <motion.circle
                    cx="200"
                    cy="200"
                    r="80"
                    className="stroke-primary"
                    strokeDasharray="10 10"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "200px 200px" }}
                  />

                  <motion.rect
                    x="160"
                    y="160"
                    width="80"
                    height="80"
                    className="stroke-secondary"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      transformOrigin: "200px 200px",
                    }}
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}