import { Building2, MapPin as MapIcon, Sofa, Wrench } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const services = [
  {
    icon: Building2,
    title: "Architecture Design",
    description:
      "From concept to completion, we design structures that stand as testaments to innovation — pushing boundaries while respecting context and culture.",
    details: [
      "Residential & Commercial",
      "Feasibility Studies",
      "Building Information Modelling",
      "Construction Documentation",
    ],
  },
  {
    icon: Sofa,
    title: "Interior Design",
    description:
      "We craft interiors that tell your story — bespoke spaces where every material, texture, and light source is intentional and cohesive.",
    details: [
      "Space Planning & Layout",
      "Custom Furniture & Joinery",
      "Material & Finish Selection",
      "Art & Object Curation",
    ],
  },
  {
    icon: MapIcon,
    title: "Urban Planning",
    description:
      "Shaping the future of cities through thoughtful master planning that balances density, community, ecology, and enduring livability.",
    details: [
      "Master Planning",
      "Mixed-Use Development",
      "Public Space Design",
      "Environmental Strategy",
    ],
  },
  {
    icon: Wrench,
    title: "Renovation & Restoration",
    description:
      "Breathing new life into existing structures — whether heritage restoration or contemporary transformation, we honour the past while embracing the future.",
    details: [
      "Heritage Conservation",
      "Adaptive Reuse",
      "Structural Upgrades",
      "Sustainability Retrofits",
    ],
  },
];

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-28 lg:py-36 bg-surface-1">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              className="section-label mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              What We Do
            </motion.p>
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05] tracking-tight"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Our <span className="text-gold italic">Services</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-text-secondary text-sm max-w-sm leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Comprehensive design services from ground to sky — every discipline
            working in perfect synergy.
          </motion.p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-px bg-border">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                data-ocid={`services.card.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="group bg-surface-1 hover:bg-surface-2 p-8 lg:p-10 flex flex-col gap-6 transition-colors duration-400 cursor-default"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center border border-border group-hover:border-gold transition-colors duration-300">
                  <Icon
                    size={22}
                    className="text-gold-dark group-hover:text-gold transition-colors duration-300"
                  />
                </div>

                {/* Title */}
                <div>
                  <h3 className="font-heading font-semibold text-foreground text-lg mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Details list */}
                <ul className="mt-auto space-y-2">
                  {service.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2 text-xs text-text-muted"
                    >
                      <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>

                {/* Bottom line */}
                <div className="gold-line w-0 group-hover:w-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
