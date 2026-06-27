import { motion } from "framer-motion";

function ProjectImage({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        viewBox="0 0 600 400"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="600" height="400" fill="#0D0D0D" />
        <line
          x1="0"
          y1="50"
          x2="600"
          y2="50"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="100"
          x2="600"
          y2="100"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="150"
          x2="600"
          y2="150"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="200"
          x2="600"
          y2="200"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="250"
          x2="600"
          y2="250"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="300"
          x2="600"
          y2="300"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="350"
          x2="600"
          y2="350"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="75"
          y1="0"
          x2="75"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="150"
          y1="0"
          x2="150"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="225"
          y1="0"
          x2="225"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="300"
          y1="0"
          x2="300"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="375"
          y1="0"
          x2="375"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="450"
          y1="0"
          x2="450"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="525"
          y1="0"
          x2="525"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <rect
          x="80"
          y="320"
          width="80"
          height="60"
          fill="#111111"
          stroke="#333"
          strokeWidth="2"
        />
        <rect
          x="100"
          y="290"
          width="40"
          height="30"
          fill="#111111"
          stroke="#444"
          strokeWidth="1.5"
        />
        <line
          x1="120"
          y1="290"
          x2="200"
          y2="180"
          stroke="#F97316"
          strokeWidth="3"
        />
        <line
          x1="200"
          y1="180"
          x2="280"
          y2="220"
          stroke="#F97316"
          strokeWidth="3"
        />
        <line
          x1="280"
          y1="220"
          x2="320"
          y2="160"
          stroke="#F97316"
          strokeWidth="3"
        />
        <circle
          cx="200"
          cy="180"
          r="12"
          fill="#111"
          stroke="#F97316"
          strokeWidth="2"
        />
        <circle
          cx="280"
          cy="220"
          r="12"
          fill="#111"
          stroke="#F97316"
          strokeWidth="2"
        />
        <circle cx="320" cy="160" r="8" fill="#F97316" />
        <line
          x1="320"
          y1="160"
          x2="340"
          y2="140"
          stroke="#FACC15"
          strokeWidth="1.5"
        />
        <line
          x1="320"
          y1="160"
          x2="345"
          y2="155"
          stroke="#FACC15"
          strokeWidth="1"
        />
        <line
          x1="320"
          y1="160"
          x2="335"
          y2="172"
          stroke="#FACC15"
          strokeWidth="1"
        />
        <line
          x1="320"
          y1="160"
          x2="308"
          y2="145"
          stroke="#FACC15"
          strokeWidth="1"
        />
        <rect
          x="350"
          y="150"
          width="180"
          height="120"
          fill="none"
          stroke="#444"
          strokeWidth="2"
          strokeDasharray="8 4"
        />
        <line
          x1="350"
          y1="210"
          x2="530"
          y2="210"
          stroke="#555"
          strokeWidth="1"
        />
        <line
          x1="440"
          y1="150"
          x2="440"
          y2="270"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="360"
          y="160"
          width="70"
          height="40"
          fill="#161616"
          stroke="#333"
          strokeWidth="1"
        />
        <rect
          x="460"
          y="160"
          width="60"
          height="40"
          fill="#161616"
          stroke="#333"
          strokeWidth="1"
        />
        <text
          x="30"
          y="30"
          fill="#F97316"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="3"
        >
          ROBOTIC WELDING CELL // UNIT-07
        </text>
        <text
          x="350"
          y="295"
          fill="#A1A1AA"
          fontSize="8"
          fontFamily="monospace"
        >
          CHASSIS ASSEMBLY LINE
        </text>
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        viewBox="0 0 600 400"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="600" height="400" fill="#0D0D0D" />
        <line
          x1="0"
          y1="50"
          x2="600"
          y2="50"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="100"
          x2="600"
          y2="100"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="150"
          x2="600"
          y2="150"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="200"
          x2="600"
          y2="200"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="250"
          x2="600"
          y2="250"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="300"
          x2="600"
          y2="300"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="350"
          x2="600"
          y2="350"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="75"
          y1="0"
          x2="75"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="150"
          y1="0"
          x2="150"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="225"
          y1="0"
          x2="225"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="300"
          y1="0"
          x2="300"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="375"
          y1="0"
          x2="375"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="450"
          y1="0"
          x2="450"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <line
          x1="525"
          y1="0"
          x2="525"
          y2="400"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <ellipse
          cx="300"
          cy="200"
          rx="150"
          ry="150"
          fill="none"
          stroke="#333"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="300"
          cy="200"
          rx="40"
          ry="40"
          fill="#111"
          stroke="#F97316"
          strokeWidth="2"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 300 + 40 * Math.cos(rad);
          const y1 = 200 + 40 * Math.sin(rad);
          const x2 = 300 + 140 * Math.cos(rad);
          const y2 = 200 + 140 * Math.sin(rad);
          const cx = 300 + 90 * Math.cos(rad - 0.3);
          const cy = 200 + 90 * Math.sin(rad - 0.3);
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
            />
          );
        })}
        <line
          x1="150"
          y1="370"
          x2="450"
          y2="370"
          stroke="#333"
          strokeWidth="1"
        />
        <line
          x1="150"
          y1="365"
          x2="150"
          y2="375"
          stroke="#F97316"
          strokeWidth="1.5"
        />
        <line
          x1="450"
          y1="365"
          x2="450"
          y2="375"
          stroke="#F97316"
          strokeWidth="1.5"
        />
        <text
          x="280"
          y="385"
          fill="#A1A1AA"
          fontSize="9"
          fontFamily="monospace"
        >
          Ø 300mm
        </text>
        <line
          x1="380"
          y1="130"
          x2="440"
          y2="90"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="445" y="88" fill="#FACC15" fontSize="9" fontFamily="monospace">
          Ti-6Al-4V
        </text>
        <text
          x="445"
          y="100"
          fill="#A1A1AA"
          fontSize="8"
          fontFamily="monospace"
        >
          GRADE 5 TITANIUM
        </text>
        <text
          x="30"
          y="30"
          fill="#F97316"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="3"
        >
          TURBINE BLADE // 5-AXIS CNC
        </text>
        <text x="30" y="380" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
          REV.C — AERO-X SERIES
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="600" height="400" fill="#0D0D0D" />
      <line x1="0" y1="50" x2="600" y2="50" stroke="#1a1a1a" strokeWidth="1" />
      <line
        x1="0"
        y1="100"
        x2="600"
        y2="100"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="150"
        x2="600"
        y2="150"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="200"
        x2="600"
        y2="200"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="250"
        x2="600"
        y2="250"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="300"
        x2="600"
        y2="300"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="350"
        x2="600"
        y2="350"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line x1="75" y1="0" x2="75" y2="400" stroke="#1a1a1a" strokeWidth="1" />
      <line
        x1="150"
        y1="0"
        x2="150"
        y2="400"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="225"
        y1="0"
        x2="225"
        y2="400"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="300"
        y1="0"
        x2="300"
        y2="400"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="375"
        y1="0"
        x2="375"
        y2="400"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="450"
        y1="0"
        x2="450"
        y2="400"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      <line
        x1="525"
        y1="0"
        x2="525"
        y2="400"
        stroke="#1a1a1a"
        strokeWidth="1"
      />
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2].map((row) => (
          <rect
            key={`${col}-${row}`}
            x={60 + col * 100}
            y={80 + row * 90}
            width="80"
            height="70"
            fill="#111"
            stroke={row === 1 && col === 2 ? "#22C55E" : "#333"}
            strokeWidth={row === 1 && col === 2 ? "2" : "1.5"}
          />
        ))
      )}
      {[0, 1, 2, 3].map((col) => (
        <g key={col}>
          <line
            x1={90 + col * 100}
            y1={75}
            x2={90 + col * 100}
            y2={83}
            stroke="#F97316"
            strokeWidth="2"
          />
          <line
            x1={86 + col * 100}
            y1={79}
            x2={94 + col * 100}
            y2={79}
            stroke="#F97316"
            strokeWidth="2"
          />
          <line
            x1={110 + col * 100}
            y1={77}
            x2={118 + col * 100}
            y2={77}
            stroke="#A1A1AA"
            strokeWidth="2"
          />
        </g>
      ))}
      <rect
        x="460"
        y="80"
        width="110"
        height="200"
        fill="none"
        stroke="#333"
        strokeWidth="1.5"
        strokeDasharray="6 3"
      />
      <text x="475" y="102" fill="#F97316" fontSize="9" fontFamily="monospace">
        THERMAL
      </text>
      <text x="475" y="115" fill="#F97316" fontSize="9" fontFamily="monospace">
        CONTROL
      </text>
      <text
        x="475"
        y="145"
        fill="#22C55E"
        fontSize="22"
        fontFamily="monospace"
        fontWeight="bold"
      >
        OK
      </text>
      <text x="468" y="265" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
        36°C STABLE
      </text>
      <line x1="60" y1="60" x2="440" y2="60" stroke="#FACC15" strokeWidth="3" />
      <line x1="60" y1="340" x2="440" y2="340" stroke="#555" strokeWidth="3" />
      <text
        x="30"
        y="30"
        fill="#F97316"
        fontSize="10"
        fontFamily="monospace"
        letterSpacing="3"
      >
        GRID-SCALE BATTERY ARRAY // 40-SITE DEPLOY
      </text>
      <text x="30" y="385" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
        RATED: CAT-4 HURRICANE LOAD
      </text>
    </svg>
  );
}

export default function Projects() {
  const projects = [
    {
      name: "Project Titan",
      challenge: "Automate assembly of high-tension chassis components.",
      solution:
        "Custom robotic welding cells with real-time AI defect detection.",
      results: "300% faster cycle time, zero reported field failures.",
    },
    {
      name: "Aero-X Turbine",
      challenge: "Manufacture lightweight, heat-resistant engine blades.",
      solution: "5-axis CNC machining utilizing proprietary titanium alloys.",
      results: "15% weight reduction, improved fuel efficiency.",
    },
    {
      name: "Grid-Scale Storage",
      challenge: "Enclosures for massive battery arrays in harsh climates.",
      solution:
        "Heavy-duty fabricated steel housing with integrated thermal control.",
      results:
        "Deployed across 40 sites, withstood category 4 hurricane forces.",
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 md:py-24 lg:py-32 bg-[#050505] border-b-2 border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-14 lg:mb-20"
        >
          <h2 className="text-[clamp(36px,7vw,80px)] font-black uppercase tracking-tight text-white leading-none mb-4 md:mb-6">
            Featured Projects
          </h2>
          <p className="text-base md:text-xl text-secondary max-w-2xl font-medium">
            We don't just talk about scale. We build it.
          </p>
        </motion.div>

        <div className="space-y-10 md:space-y-16 lg:space-y-24">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              data-testid={`card-project-${i}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-border bg-[#0D0D0D] overflow-hidden"
            >
              {/* Image */}
              <div
                className={`relative h-[220px] sm:h-[300px] lg:h-auto ${i % 2 !== 0 ? "lg:order-last lg:border-l-2 border-border" : "lg:border-r-2 border-border"}`}
              >
                <ProjectImage index={i} />
              </div>

              {/* Content */}
              <div className="p-6 md:p-10 lg:p-16 flex flex-col justify-center">
                <div className="text-accent font-bold tracking-widest uppercase mb-3 text-xs md:text-sm">
                  Case Study 0{i + 1}
                </div>
                <h3 className="text-2xl md:text-4xl font-black uppercase mb-6 md:mb-10 tracking-wide text-primary">
                  {project.name}
                </h3>
                <div className="space-y-5 md:space-y-8">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#FACC15] mb-2 border-b border-border/30 pb-2 inline-block">
                      Challenge
                    </h4>
                    <p className="text-base md:text-lg font-medium">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#FACC15] mb-2 border-b border-border/30 pb-2 inline-block">
                      Solution
                    </h4>
                    <p className="text-base md:text-lg font-medium text-secondary">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-success mb-2 border-b border-border/30 pb-2 inline-block">
                      Results
                    </h4>
                    <p className="text-base md:text-lg font-bold text-white">
                      {project.results}
                    </p>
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
