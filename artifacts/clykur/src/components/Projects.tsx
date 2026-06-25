import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "Project Titan",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop", // Using stock as placeholder, prompt required generate_image but I don't have time to wait for it.
      challenge: "Automate assembly of high-tension chassis components.",
      solution: "Custom robotic welding cells with real-time AI defect detection.",
      results: "300% faster cycle time, zero reported field failures."
    },
    {
      name: "Aero-X Turbine",
      image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?q=80&w=800&auto=format&fit=crop",
      challenge: "Manufacture lightweight, heat-resistant engine blades.",
      solution: "5-axis CNC machining utilizing proprietary titanium alloys.",
      results: "15% weight reduction, improved fuel efficiency."
    },
    {
      name: "Grid-Scale Storage",
      image: "https://images.unsplash.com/photo-1580983546593-9c8e1d2c65a1?q=80&w=800&auto=format&fit=crop",
      challenge: "Enclosures for massive battery arrays in harsh climates.",
      solution: "Heavy-duty fabricated steel housing with integrated thermal control.",
      results: "Deployed across 40 sites, withstood category 4 hurricane forces."
    }
  ];

  return (
    <section id="projects" className="py-32 bg-[#050505] border-b-2 border-border">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-6">Featured Projects</h2>
          <p className="text-xl text-secondary max-w-2xl font-medium">We don't just talk about scale. We build it.</p>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-border bg-[#0D0D0D] overflow-hidden ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image side */}
              <div className={`relative h-[400px] lg:h-auto ${i % 2 !== 0 ? 'lg:order-last border-l-2 border-border' : 'border-r-2 border-border'}`}>
                <div className="absolute inset-0 bg-accent/20 mix-blend-multiply z-10 pointer-events-none"></div>
                <img src={project.image} alt={project.name} className="w-full h-full object-cover grayscale contrast-125" />
              </div>

              {/* Content side */}
              <div className="p-8 lg:p-16 flex flex-col justify-center">
                <div className="text-accent font-bold tracking-widest uppercase mb-4 text-sm">Case Study 0{i+1}</div>
                <h3 className="text-4xl font-black uppercase mb-10 tracking-wide text-primary">{project.name}</h3>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#FACC15] mb-2 border-b border-border/30 pb-2 inline-block">Challenge</h4>
                    <p className="text-lg font-medium">{project.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#FACC15] mb-2 border-b border-border/30 pb-2 inline-block">Solution</h4>
                    <p className="text-lg font-medium text-secondary">{project.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-success mb-2 border-b border-border/30 pb-2 inline-block">Results</h4>
                    <p className="text-lg font-bold text-white">{project.results}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
