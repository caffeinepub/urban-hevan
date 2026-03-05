import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";

const projects = [
  {
    title: "The Vertex Tower",
    category: "Commercial",
    year: "2026",
    location: "Mumbai, India",
    image: "/assets/generated/project-commercial.dim_800x600.jpg",
    span: "col-span-1 row-span-2",
  },
  {
    title: "Serene Residence",
    category: "Residential",
    year: "2026",
    location: "Bangalore, India",
    image: "/assets/generated/project-residential.dim_800x600.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    title: "The Loft Edit",
    category: "Interior Design",
    year: "2026",
    location: "Pune, India",
    image: "/assets/generated/project-interior.dim_800x600.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    title: "Haven Kitchen",
    category: "Interior Design",
    year: "2026",
    location: "Delhi, India",
    image: "/assets/generated/project-kitchen.dim_800x600.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    title: "Sky Suite",
    category: "Interior Design",
    year: "2026",
    location: "Hyderabad, India",
    image: "/assets/generated/project-bedroom.dim_800x600.jpg",
    span: "col-span-1 row-span-1",
  },
];

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
  isInView: boolean;
}

function ProjectCard({ project, index, isInView }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      data-ocid={`projects.item.${index + 1}`}
      className={`relative img-zoom cursor-pointer overflow-hidden rounded-sm ${project.span}`}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        aspectRatio: project.span.includes("row-span-2") ? "3/4" : "4/3",
      }}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover"
        loading="lazy"
      />

      {/* Hover overlay */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col justify-end p-6"
          >
            <div className="gold-line w-10 mb-4" />
            <p className="section-label text-gold mb-2">{project.category}</p>
            <h3 className="font-display text-2xl font-light text-foreground mb-1">
              {project.title}
            </h3>
            <p className="text-text-muted text-xs font-heading">
              {project.location} · {project.year}
            </p>
            <div className="mt-4 flex items-center gap-2 text-gold text-xs font-heading font-semibold uppercase tracking-wider">
              View Project
              <ArrowUpRight size={14} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Default label - always visible */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/80 to-transparent pointer-events-none">
        <p className="section-label text-[0.6rem] text-gold-light">
          {project.category}
        </p>
        <p className="font-heading text-sm font-semibold text-foreground">
          {project.title}
        </p>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-28 lg:py-36 bg-background">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p
              className="section-label mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Portfolio
            </motion.p>
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05] tracking-tight"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Our Featured <span className="text-gold italic">Work</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-text-secondary text-sm max-w-xs leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            A curated selection of projects that exemplify our commitment to
            excellence across architecture and interiors.
          </motion.p>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px] lg:auto-rows-[300px]">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
