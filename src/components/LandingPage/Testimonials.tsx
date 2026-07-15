import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data';

export default function Testimonials() {
  return (
    <section className="py-16 border-t border-[var(--border-color)] px-4 sm:px-6" id="landing-testimonials-section">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)] font-mono">Endorsements</span>
          <h2 className="text-3xl font-display font-bold text-[var(--text-primary)]">Voiced by the Fellowship</h2>
          <p className="text-sm text-[var(--text-secondary)] font-serif italic">
            Read testimonies from immortal wordsmiths and daily readers across our digital cosmos.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between relative"
              id={`testimonial-card-${test.author.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Background watermark quote */}
              <Quote className="absolute top-4 right-4 w-12 h-12 text-[var(--border-color)]/30 stroke-1 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Gold Stars */}
                <div className="flex gap-1 text-[var(--accent-gold)]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[var(--accent-gold)]" />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-serif italic leading-relaxed">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[var(--border-color)]/50 relative z-10">
                {/* Avatar circle with gold ring */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-purple)] to-indigo-900 border border-[var(--accent-gold)]/40 flex items-center justify-center text-white text-xs font-bold font-mono">
                  {test.avatar}
                </div>

                <div>
                  <h4 className="font-display font-bold text-xs text-[var(--text-primary)]">
                    {test.author}
                  </h4>
                  <p className="text-[10px] text-[var(--text-muted)] font-serif">
                    {test.role}
                  </p>
                  
                  {/* Tier badge */}
                  <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[8px] font-mono font-bold text-[var(--accent-gold)] uppercase tracking-wider">
                    {test.tier}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
