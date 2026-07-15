import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Award, Sparkles, Coins } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: <BookOpen className="w-5 h-5 text-[var(--accent-purple)]" />,
      label: "TOTAL CHAPTER READS",
      value: "42.8M",
      subText: "Across all high-mortal planes"
    },
    {
      icon: <Award className="w-5 h-5 text-[var(--accent-gold)]" />,
      label: "CULTIVATED AUTHORS",
      value: "1,240+",
      subText: "Writing active daily serials"
    },
    {
      icon: <Sparkles className="w-5 h-5 text-sky-400" />,
      label: "AI PLOTS GENERATED",
      value: "680K+",
      subText: "Helping authors break barriers"
    },
    {
      icon: <Coins className="w-5 h-5 text-emerald-400" />,
      label: "AUTHOR ROYALTIES",
      value: "$1.4M",
      subText: "Directly paid out to creators"
    }
  ];

  return (
    <section className="py-12 bg-linear-to-b from-[var(--bg-secondary)] to-[var(--bg-primary)] border-y border-[var(--border-color)] px-4 sm:px-6" id="landing-stats-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="text-center space-y-2 group"
              id={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Icon Container with hover animation */}
              <div className="inline-flex p-2 rounded-lg bg-[var(--bg-tertiary)] group-hover:scale-110 transition-transform duration-300 border border-[var(--border-color)]">
                {stat.icon}
              </div>

              {/* Number Value */}
              <div className="space-y-0.5">
                <div className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-tight text-[var(--text-primary)]">
                  {stat.value}
                </div>
                
                {/* Metric Label */}
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">
                  {stat.label}
                </div>
              </div>

              {/* Mini description subtext */}
              <p className="text-[10px] text-[var(--text-muted)] italic max-w-[150px] mx-auto">
                {stat.subText}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
