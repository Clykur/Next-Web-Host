import { motion } from "framer-motion";
import {
  Settings,
  Cpu,
  Microscope,
  Package,
  Box,
  Rotate3D,
} from "lucide-react";

export default function Capabilities() {
  const capabilities = [
    {
      icon: <Settings size={40} strokeWidth={1.5} />,
      title: "Precision Manufacturing",
      desc: "High-tolerance CNC machining and fabrication for mission-critical components.",
    },
    {
      icon: <Cpu size={40} strokeWidth={1.5} />,
      title: "Industrial Automation",
      desc: "Custom robotics and automated assembly lines designed for maximum throughput.",
    },
    {
      icon: <Box size={40} strokeWidth={1.5} />,
      title: "Product Engineering",
      desc: "End-to-end mechanical and structural engineering for complex hardware.",
    },
    {
      icon: <Rotate3D size={40} strokeWidth={1.5} />,
      title: "Rapid Prototyping",
      desc: "Iterative physical prototyping to accelerate go-to-market timelines.",
    },
    {
      icon: <Microscope size={40} strokeWidth={1.5} />,
      title: "Quality Control",
      desc: "Six Sigma methodologies and advanced metrology ensuring 99.8% yield rates.",
    },
    {
      icon: <Package size={40} strokeWidth={1.5} />,
      title: "Supply Chain Solutions",
      desc: "Resilient procurement and logistics management for global distribution.",
    },
  ];

  return (
    <section
      id="capabilities"
      className="py-20 md:py-32 bg-[#050505] border-b-2 border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tight text-white mb-4 md:mb-6">
            Capabilities
          </h2>
          <p className="text-lg md:text-xl text-secondary max-w-2xl font-medium">
            Engineered for scale. Built for reliability. We offer comprehensive
            solutions across the entire manufacturing lifecycle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-[#0D0D0D] border-2 border-border p-6 md:p-10 hover:-translate-y-2 hover:border-accent transition-all duration-300 relative overflow-hidden"
            >
              <div className="text-accent mb-6 md:mb-8 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                {cap.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold uppercase mb-3 md:mb-4">
                {cap.title}
              </h3>
              <p className="text-secondary font-medium text-sm md:text-base">
                {cap.desc}
              </p>
              <div className="absolute top-0 right-0 w-8 h-8 border-b-2 border-l-2 border-border group-hover:border-accent transition-colors bg-[#050505]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
