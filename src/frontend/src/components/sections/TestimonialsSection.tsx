import { Quote } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const testimonials = [
  {
    text: "Urban Hevan transformed our vision into a home that surpasses everything we imagined. Their architects listened deeply, their designers brought a sophistication that is truly rare. The result is a space that feels timeless.",
    name: "Neha Singhania",
    role: "Homeowner, Bangalore",
    initials: "NS",
  },
  {
    text: "Working with Urban Hevan on our new office was a revelation. They understood that architecture is more than aesthetics — it is about culture, workflow, and identity. The space they designed has become our most powerful brand asset.",
    name: "Vikram Agarwal",
    role: "CEO, Agarwal Ventures",
    initials: "VA",
  },
  {
    text: "The Urban Hevan team brought fresh thinking and incredible attention to detail to our retail space. Every square meter was considered with precision. Our customers love the space and keep coming back.",
    name: "Sneha Patel",
    role: "Founder, Studio Patel",
    initials: "SP",
  },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 bg-surface-1 relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <p className="font-display text-[18vw] font-light text-foreground/[0.02] whitespace-nowrap">
          TESTIMONIALS
        </p>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            className="section-label mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Client Stories
          </motion.p>
          <motion.h2
            className="font-display text-4xl md:text-5xl font-light text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            What Our Clients <span className="text-gold italic">Say</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              data-ocid={`testimonials.item.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="bg-surface-2 border border-border hover:border-gold/30 p-8 flex flex-col gap-6 transition-all duration-400 group"
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-gold/40 group-hover:text-gold/60 transition-colors duration-300"
                fill="currentColor"
              />

              {/* Text */}
              <p className="text-text-secondary text-sm leading-[1.8] flex-1 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-dark to-gold flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-background text-xs">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-text-muted text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
