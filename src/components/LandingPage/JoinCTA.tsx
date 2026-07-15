import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, BookOpen, PenTool, CheckCircle } from 'lucide-react';

interface JoinCTAProps {
  onStartReading: () => void;
  onBecomeAuthor: () => void;
}

export default function JoinCTA({ onStartReading, onBecomeAuthor }: JoinCTAProps) {
  return (
    <section className="py-16 border-t border-[var(--border-color)] px-4 sm:px-6 relative overflow-hidden" id="landing-join-cta-section">
      {/* Background radial soft light highlight */}
      <div className="absolute inset-0 bg-radial-to-t from-[var(--accent-purple)]/5 to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-secondary)] to-[var(--bg-tertiary)] p-8 sm:p-12 rounded-3xl border border-[var(--border-color)] relative z-10 text-center space-y-8 shadow-xl shadow-purple-950/10">
        
        {/* Sparkle emblem */}
        <div className="inline-flex p-3 rounded-2xl bg-[var(--bg-tertiary)] border border-[var(--accent-gold)]/20 shadow-inner">
          <Sparkles className="w-6 h-6 text-[var(--accent-gold)] animate-pulse" />
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
            Begin Your Ascension Journey
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-serif italic max-w-xl mx-auto leading-relaxed">
            "Will you be the legendary reader devouring scriptures on the top tier seats, or the master scholar forging the path of millions?"
          </p>
        </div>

        {/* Benefits checklist */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] font-mono font-bold text-[var(--text-muted)] pt-2">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
            <span>Instant Sync Across Devices</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
            <span>Full Story Bible Access</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
            <span>No Intrusive Ads</span>
          </div>
        </div>

        {/* Dual button CTA split */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          
          {/* Reader CTA */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onStartReading}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[var(--accent-purple)] to-indigo-600 hover:brightness-110 text-white font-bold rounded-full shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            id="join-cta-reader"
          >
            <BookOpen className="w-4 h-4 fill-white/10" />
            Join as Reader
          </motion.button>

          {/* Author CTA */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onBecomeAuthor}
            className="w-full sm:w-auto px-8 py-3.5 bg-[var(--bg-tertiary)] hover:bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--accent-gold)] text-[var(--text-primary)] font-bold rounded-full transition-all cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            id="join-cta-author"
          >
            <PenTool className="w-4 h-4 text-[var(--accent-gold)]" />
            Publish Your Book
          </motion.button>

        </div>

      </div>
    </section>
  );
}
