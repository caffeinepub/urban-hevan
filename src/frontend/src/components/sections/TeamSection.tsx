import { Linkedin } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const team = [
  {
    name: "Arjun Sharma",
    role: "Principal Architect",
    bio: "A graduate of the School of Planning and Architecture, Arjun brings a deep understanding of Indian spatial culture combined with a passion for clean, contemporary architecture that resonates with its surroundings.",
    initials: "AS",
    gradientFrom: "#c9a96e",
    gradientTo: "#8a6a3a",
    expertise: ["Residential", "Commercial", "Cultural Spaces"],
  },
  {
    name: "Priya Mehta",
    role: "Lead Interior Designer",
    bio: "Trained in Mumbai and inspired by India's rich material heritage, Priya crafts interiors that blend modern sensibility with the warmth of traditional craft — spaces that feel both fresh and deeply familiar.",
    initials: "PM",
    gradientFrom: "#8a7560",
    gradientTo: "#c9a96e",
    expertise: ["Luxury Residences", "Hospitality", "Retail"],
  },
  {
    name: "Rohan Kapoor",
    role: "Urban Design Director",
    bio: "Rohan approaches urban design as a social act — weaving ecology, community, and livability into master plans that feel natural to the Indian city. He is committed to building places that people are proud to call home.",
    initials: "RK",
    gradientFrom: "#6a7a5a",
    gradientTo: "#c9a96e",
    expertise: ["Master Planning", "Mixed-Use", "Public Realm"],
  },
];

export function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="team" className="py-28 lg:py-36 bg-background">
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
              The People
            </motion.p>
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05] tracking-tight"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Meet the <span className="text-gold italic">Team</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-text-secondary text-sm max-w-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Three disciplines, one shared vision — crafting spaces rooted in
            India that endure and inspire for generations.
          </motion.p>
        </div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              data-ocid={`team.card.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group bg-surface-1 border border-border hover:border-gold/30 p-8 flex flex-col gap-6 transition-all duration-400"
            >
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})`,
                  }}
                >
                  <span className="font-heading font-bold text-background text-lg">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-foreground group-hover:text-gold transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="section-label text-[0.65rem] mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-text-secondary text-sm leading-[1.7]">
                {member.bio}
              </p>

              {/* Expertise tags */}
              <div className="flex flex-wrap gap-2">
                {member.expertise.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.65rem] px-2.5 py-1 border border-border text-text-muted font-heading uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Social */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="gold-line w-6 group-hover:w-12 transition-all duration-500" />
                <button
                  type="button"
                  className="text-text-muted hover:text-gold transition-colors"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
