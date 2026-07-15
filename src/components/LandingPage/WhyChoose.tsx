import React from 'react';
import { motion } from 'motion/react';
import { Eye, ShieldCheck, Cpu, Coins, Landmark, Sparkles } from 'lucide-react';

export default function WhyChoose() {
  const advantages = [
    {
      icon: <Eye className="w-6 h-6 text-[var(--accent-gold)]" />,
      title: "Premium Reader Sanctuary",
      desc: "Fully customized typography, line height adjustments, background colors (Light, Dark, and Sepia), fully native text sizing, and completely ad-free focus reading."
    },
    {
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      title: "The Mythic Story Forge",
      desc: "An integrated suite of author utilities: a full Story Bible, detailed Character Profile editors, Cultivation Power System configurers, and Dynastic Kingdom planners."
    },
    {
      icon: <Coins className="w-6 h-6 text-emerald-400" />,
      title: "Fair Tier Royalties",
      desc: "Authors retain up to 85% of reading subscription fees. Transparent contracts, real-time donation logs, and continuous system-wide support for rising novelists."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-sky-400" />,
      title: "Anti-Piracy Barrier",
      desc: "Advanced cryptographic narrative encoding that thwarts web crawlers and scraper bots, preserving your valuable intellectual property from plagiarist mirrors."
    },
    {
      icon: <Landmark className="w-6 h-6 text-rose-400" />,
      title: "The Cultivation Dao",
      desc: "Active reading stats feed into your personal 'Cultivation rank'. Readers gain spiritual karma points, level up, unlock high-rarity titles, and custom comment badges."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: "AI Co-Writer Copilot",
      desc: "Stuck on a bottle-neck scene? Leverage integrated Gemini-powered plot assistance to brainstorm cultivation realms, sect names, and dynamic conflict arcs."
    }
  ];

  return (
    <section className="py-16 border-t border-[var(--border-color)] px-4 sm:px-6" id="landing-why-choose-section">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)] font-mono">Platform Foundations</span>
          <h2 className="text-3xl font-display font-bold text-[var(--text-primary)]">The NovelIP Advancements</h2>
          <p className="text-sm text-[var(--text-secondary)] font-serif italic">
            Engineered from the spiritual mud specifically to heal the pain points of modern web fiction readers and creators.
          </p>
        </div>

        {/* Bento Grid Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, idx) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-[var(--accent-purple)]/50 transition-all flex flex-col gap-4 relative overflow-hidden"
              id={`why-choose-card-${adv.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Top ambient highlight glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--accent-purple)]/5 rounded-full blur-xl pointer-events-none"></div>

              {/* Icon Circle */}
              <div className="w-12 h-12 rounded-2xl bg-[var(--bg-tertiary)] flex items-center justify-center border border-[var(--border-color)] shadow-xs">
                {adv.icon}
              </div>

              {/* Typography */}
              <div className="space-y-2">
                <h4 className="font-display font-bold text-base text-[var(--text-primary)]">
                  {adv.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-serif">
                  {adv.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
