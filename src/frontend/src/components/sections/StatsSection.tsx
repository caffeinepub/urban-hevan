import { useGetFirmStats } from "@/hooks/useQueries";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

function CountUp({
  target,
  suffix,
  isVisible,
}: {
  target: number;
  suffix: string;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

const defaultStats: StatItem[] = [
  {
    value: 2026,
    suffix: "",
    label: "Founded",
    description: "Born in India with a vision to redefine spaces",
  },
  {
    value: 10,
    suffix: "+",
    label: "Projects Underway",
    description: "From homes to modern commercial spaces",
  },
  {
    value: 8,
    suffix: "+",
    label: "Happy Clients",
    description: "Trust built through every detail",
  },
  {
    value: 3,
    suffix: "",
    label: "Design Disciplines",
    description: "Architecture, interiors & urban planning",
  },
];

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data: firmStats } = useGetFirmStats();

  const stats: StatItem[] = firmStats
    ? [
        {
          value: Number(firmStats.yearsOfExperience),
          suffix: "",
          label: "Founded",
          description: "Born in India with a vision to redefine spaces",
        },
        {
          value: Number(firmStats.projectsCompleted),
          suffix: "+",
          label: "Projects Underway",
          description: "From homes to modern commercial spaces",
        },
        {
          value: Number(firmStats.clientsCount),
          suffix: "+",
          label: "Happy Clients",
          description: "Trust built through every detail",
        },
        {
          value: Number(firmStats.awards),
          suffix: "",
          label: "Design Disciplines",
          description: "Architecture, interiors & urban planning",
        },
      ]
    : defaultStats;

  return (
    <section
      ref={ref}
      className="relative py-20 bg-surface-1 border-y border-border overflow-hidden"
    >
      {/* Decorative gold line */}
      <div className="gold-line w-full absolute top-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              data-ocid={`stats.item.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`flex flex-col items-center text-center py-10 px-6 ${
                i < 3 ? "border-r border-border" : ""
              } ${i < 2 ? "border-b border-border lg:border-b-0" : ""}`}
            >
              <p className="font-display text-5xl md:text-6xl font-light text-gold mb-2 tabular-nums">
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  isVisible={isInView}
                />
              </p>
              <p className="font-heading font-semibold text-sm text-foreground uppercase tracking-wider mb-1">
                {stat.label}
              </p>
              <p className="text-xs text-text-muted hidden lg:block mt-1">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="gold-line w-full absolute bottom-0" />
    </section>
  );
}
