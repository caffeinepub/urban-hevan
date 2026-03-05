import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-28 lg:py-36 bg-background"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Text */}
          <div>
            <motion.p
              className="section-label mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              About Urban Hevan
            </motion.p>

            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05] tracking-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              We Build the <span className="text-gold italic">Future</span>
              <br />
              of Urban Living
            </motion.h2>

            <motion.div
              className="space-y-5 text-text-secondary text-base leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              <p>
                Urban Hevan is a fresh architecture and interior design studio
                based in India, founded in 2026 with a bold vision to redefine
                how spaces are conceived and experienced. We bring together
                passionate architects and visionary interior designers under one
                roof.
              </p>
              <p>
                As a new studio, our energy is our advantage. Every project —
                from intimate residences to modern commercial spaces — receives
                fresh thinking, personal attention, and a commitment to design
                that is both timeless and deeply rooted in Indian context.
              </p>
              <p>
                We bridge the gap between bold architectural vision and the
                nuanced art of interior design, delivering integrated spaces
                that are as meaningful as they are beautiful.
              </p>
            </motion.div>

            <motion.div
              className="mt-10 flex items-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="gold-line w-12 flex-shrink-0" />
              <p className="text-xs text-text-muted font-heading uppercase tracking-widest">
                Excellence in every line, beauty in every space
              </p>
            </motion.div>
          </div>

          {/* Right: Image Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="img-zoom rounded-sm overflow-hidden aspect-[3/4] mt-10">
              <img
                src="/assets/generated/project-residential.dim_800x600.jpg"
                alt="Residential Architecture"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="img-zoom rounded-sm overflow-hidden aspect-[3/4] -mt-10">
              <img
                src="/assets/generated/project-interior.dim_800x600.jpg"
                alt="Interior Design"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
