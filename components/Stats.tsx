import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Projects\nDelivered" },
  { value: "100+", label: "Clients\nServed" },
  { value: "99.8%", label: "Quality\nRate" },
  { value: "24/7", label: "Facility\nSupport" },
];

export default function Stats() {
  return (
    <section className="py-16 md:py-24 bg-accent border-b-2 border-border text-black overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 font-black text-[20vw] leading-none overflow-hidden whitespace-nowrap select-none pointer-events-none flex items-center justify-center mix-blend-overlay">
        METRICS
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border-2 border-black/10">
          {stats.map((s, i) => (
            <motion.div
              key={s.value}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-accent p-6 md:p-10 text-center"
            >
              <div className="text-[clamp(40px,7vw,96px)] font-black tracking-tighter leading-none mb-2">
                {s.value}
              </div>
              <div className="text-sm md:text-xl font-bold uppercase tracking-widest whitespace-pre-line leading-tight">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
