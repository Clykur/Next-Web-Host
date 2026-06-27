import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 flex items-center border-b-2 border-border overflow-hidden bg-[#050505]">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative z-10 py-10 md:py-14">
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <h1 className="text-[clamp(38px,9vw,100px)] font-black leading-[0.9] uppercase tracking-tighter mb-6 md:mb-8 text-primary">
            Engineering
            <br />
            The Future
            <br />
            Of Manufacturing
          </h1>
          <p className="text-base md:text-xl text-secondary mb-8 md:mb-10 max-w-xl font-medium leading-relaxed">
            Heavy-duty precision parts, industrial automation systems, and
            scalable engineering solutions for global businesses.
          </p>

          <div className="flex flex-wrap gap-3 md:gap-4 mb-10 md:mb-16">
            <a
              href="#contact"
              className="bg-accent text-white border-2 border-accent px-6 md:px-8 py-3 md:py-4 font-bold tracking-widest text-sm md:text-base hover:bg-transparent hover:text-accent transition-all uppercase"
            >
              Get a Quote
            </a>
            <a
              href="#capabilities"
              className="bg-transparent text-primary border-2 border-primary px-6 md:px-8 py-3 md:py-4 font-bold tracking-widest text-sm md:text-base hover:bg-primary hover:text-black transition-all uppercase"
            >
              View Capabilities
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 md:gap-12 pt-6 md:pt-8 border-t-2 border-border/30">
            <div>
              <div className="text-2xl md:text-3xl font-black text-[#FACC15]">
                500+
              </div>
              <div className="text-xs tracking-widest font-bold text-secondary uppercase mt-1">
                Projects
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-[#FACC15]">
                100+
              </div>
              <div className="text-xs tracking-widest font-bold text-secondary uppercase mt-1">
                Clients
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-[#FACC15]">
                99.8%
              </div>
              <div className="text-xs tracking-widest font-bold text-secondary uppercase mt-1">
                Quality Rate
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hidden lg:flex items-center justify-center relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <div className="w-full aspect-square border-2 border-border p-4 relative bg-[#0D0D0D]">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full max-w-[80%] opacity-80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <motion.path
                  d="M50 200 L150 50 L350 50 L250 200 L350 350 L150 350 Z"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 3,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="stroke-accent"
                />
                <motion.circle
                  cx="200"
                  cy="200"
                  r="80"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 10,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  className="stroke-primary"
                  strokeDasharray="10 10"
                />
                <motion.rect
                  x="160"
                  y="160"
                  width="80"
                  height="80"
                  initial={{ rotate: 45 }}
                  animate={{ rotate: -315 }}
                  transition={{
                    duration: 10,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  className="stroke-secondary"
                />
              </svg>
            </div>
            <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-accent" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-accent" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-accent" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
