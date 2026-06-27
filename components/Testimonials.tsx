import { motion } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      quote:
        "Clykur Manufacturing redefined our production timeline. Their automated assembly system increased our throughput by 400% without sacrificing a single micro-tolerance.",
      name: "Marcus Vane",
      title: "VP Engineering, Apex Aerospace",
    },
    {
      quote:
        "The structural integrity of the parts they delivered for our offshore rigs is unmatched. They don't just build to spec; they engineer for survival.",
      name: "Sarah Jenkins",
      title: "Director of Operations, Titan Energy",
    },
    {
      quote:
        "In an industry where delays cost millions, Clykur Manufacturing's supply chain resilience and rapid prototyping kept us three steps ahead of the competition.",
      name: "David Chen",
      title: "CTO, NextGen Automotive",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#050505] border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tight text-white mb-12 md:mb-20 text-center"
        >
          Field <span className="text-secondary">Reports</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#0D0D0D] border-2 border-border p-6 md:p-10 relative flex flex-col justify-between hover:border-accent transition-colors"
            >
              <div className="text-5xl md:text-6xl font-black text-accent mb-4 md:mb-6 leading-none block h-7">
                &quot;
              </div>
              <p className="text-base md:text-xl font-medium leading-relaxed mb-8 md:mb-12 flex-grow">
                {review.quote}
              </p>
              <div className="border-t-2 border-border/50 pt-5 md:pt-6">
                <div className="font-black uppercase tracking-widest text-base md:text-lg">
                  {review.name}
                </div>
                <div className="text-secondary font-bold text-sm tracking-wide mt-1">
                  {review.title}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
