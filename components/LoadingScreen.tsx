import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#050505] flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="text-center relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, ease: "linear", repeat: Infinity }}
          className="w-32 h-32 border-4 border-border border-t-accent rounded-full mx-auto mb-8"
          style={{ borderRadius: "0" }} // overriding rounded-full for brutalist feel
        />
        <div className="text-4xl font-black tracking-widest text-primary uppercase">
          Clykur Manufacturing
        </div>
        <div className="text-sm font-bold tracking-[0.3em] text-accent mt-4">
          SYSTEM INITIALIZATION
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-card border border-border mt-8 mx-auto relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-accent"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
