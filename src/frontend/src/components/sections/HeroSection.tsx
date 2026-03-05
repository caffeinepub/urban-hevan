import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex flex-col justify-end overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-building.dim_1600x900.jpg"
          alt="Urban Hevan Architecture"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-28 w-full">
        {/* Label */}
        <motion.p
          className="section-label mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Architecture &amp; Interior Design
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-foreground leading-[0.95] tracking-tight max-w-4xl mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          Designing <span className="text-gold italic">Spaces</span>
          <br />
          That Inspire
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="font-body text-base md:text-lg text-text-secondary max-w-2xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
        >
          Where Vision Meets Precision — Crafting timeless architecture and
          interiors that transcend the ordinary.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button
            data-ocid="hero.primary_button"
            onClick={() => scrollTo("#projects")}
            className="bg-gold hover:bg-gold-light text-background font-heading font-semibold text-xs tracking-widest uppercase px-8 py-6 rounded-none transition-all duration-300 hover:shadow-gold"
          >
            View Our Work
          </Button>
          <Button
            data-ocid="hero.secondary_button"
            onClick={() => scrollTo("#contact")}
            variant="outline"
            className="border-foreground/40 hover:border-gold text-foreground hover:text-gold font-heading font-semibold text-xs tracking-widest uppercase px-8 py-6 rounded-none bg-transparent transition-all duration-300"
          >
            Start a Project
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span className="section-label text-[0.6rem]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={18} className="text-gold" />
        </motion.div>
      </motion.div>

      {/* Corner decoration */}
      <div className="absolute top-28 right-10 hidden lg:flex flex-col items-end gap-1 opacity-40">
        <div className="gold-line w-16" />
        <p className="section-label text-[0.6rem] text-right">
          EST. 2026 — INDIA
        </p>
      </div>
    </section>
  );
}
