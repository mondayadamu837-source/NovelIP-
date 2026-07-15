import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, PenTool, Sparkles, Flame, Users, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onStartReading: () => void;
  onBecomeAuthor: () => void;
}

export default function HeroSection({ onStartReading, onBecomeAuthor }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32 px-4 sm:px-6" id="landing-hero-section">
      {/* Background Magical Atmospheric Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[var(--accent-purple)] opacity-15 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 right-1/10 w-80 h-80 bg-[var(--accent-gold)] opacity-10 rounded-full blur-3xl" style={{ animationDelay: '3s' }}></div>
      
      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        {/* Divine Sparkle Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--accent-gold)]/30 rounded-full text-[var(--accent-gold)] shadow-sm shadow-[var(--accent-gold)]/5 hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer text-xs font-semibold text-shadow-gold"
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>The Next Generation Web Fiction Forge</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-[var(--text-primary)] leading-tight tracking-wide"
        >
          Forge Your Path. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-purple)] via-[var(--accent-gold)] to-[var(--accent-purple)] bg-[length:200%_auto] animate-pulse">
            Read & Write Divine Chronicles.
          </span>
        </motion.h1>

        {/* Supporting subtext */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-sm sm:text-base md:text-lg text-[var(--text-secondary)] font-serif italic max-w-2xl mx-auto leading-relaxed"
        >
          "Whether you seek to ascend the peak of immortal cultivation, control celestial battle fleets, or forge world-building scriptures, NovelIP offers a premium, lag-free narrative universe."
        </motion.p>

        {/* Action CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {/* Start Reading */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartReading}
            className="px-8 py-4 bg-gradient-to-r from-[var(--accent-purple)] to-indigo-600 hover:brightness-110 text-white font-bold rounded-xl shadow-lg hover:shadow-[var(--accent-purple)]/20 transition-all cursor-pointer flex items-center gap-2.5 text-sm"
            id="hero-cta-start-reading"
          >
            <BookOpen className="w-5 h-5 fill-white/20" />
            Start Reading
            <ChevronRight className="w-4 h-4" />
          </motion.button>

          {/* Become an Author */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBecomeAuthor}
            className="px-8 py-4 bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] font-bold rounded-xl border border-[var(--border-color)] hover:border-[var(--accent-gold)]/50 transition-all cursor-pointer flex items-center gap-2.5 text-sm"
            id="hero-cta-become-author"
          >
            <PenTool className="w-5 h-5 text-[var(--accent-gold)]" />
            Become an Author
          </motion.button>
        </motion.div>

        {/* Feature quick flags */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="pt-10 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-xs font-semibold text-[var(--text-muted)]"
        >
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-500" />
            <span>Zero Ad Disruption</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
            <span>AI-Driven Discovery</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--accent-purple)]" />
            <span>Active Author Royalties</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
