import { motion } from "framer-motion";

export default function Stats() {
  return (
    <section className="py-24 bg-accent border-b-2 border-border text-black overflow-hidden relative">
      {/* Background text texture */}
      <div className="absolute inset-0 opacity-10 font-black text-[20vw] leading-none overflow-hidden whitespace-nowrap select-none pointer-events-none flex items-center justify-center mix-blend-overlay">
        METRICS
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2">500+</div>
            <div className="text-xl font-bold uppercase tracking-widest">Projects<br/>Delivered</div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2">100+</div>
            <div className="text-xl font-bold uppercase tracking-widest">Clients<br/>Served</div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2">99.8%</div>
            <div className="text-xl font-bold uppercase tracking-widest">Quality<br/>Rate</div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2">24/7</div>
            <div className="text-xl font-bold uppercase tracking-widest">Facility<br/>Support</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
