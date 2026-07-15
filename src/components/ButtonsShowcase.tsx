import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Loader2, Sparkles, Sword, Play, Layers, ShieldCheck, Heart } from 'lucide-react';

export default function ButtonsShowcase() {
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [clickedTimes, setClickedTimes] = useState(0);

  const triggerLoadingDemo = () => {
    setLoadingDemo(true);
    setTimeout(() => {
      setLoadingDemo(false);
      setClickedTimes(prev => prev + 1);
    }, 2000);
  };

  return (
    <div className="space-y-12" id="buttons-showcase-section">
      {/* Header */}
      <div className="border-b pb-6 border-[var(--border-color)]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">Interactive Controls</span>
        <h2 className="text-2xl font-display font-bold mt-1 text-[var(--text-primary)]">Buttons & Badges System</h2>
        <p className="text-[var(--text-secondary)] mt-1 text-sm max-w-2xl">
          Polished interactive elements built with tactile response. Designed to represent various narrative tiers, actions, and system states.
        </p>
      </div>

      {/* Grid for Core Button Variants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
            Core Button Variants
          </h3>
          
          <div className="flex flex-wrap gap-4 items-center p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
            {/* Primary Purple */}
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-colors flex items-center gap-2 text-sm cursor-pointer"
              id="btn-variant-primary"
            >
              Primary Cultivate
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* Legendary Gold */}
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 bg-gradient-to-r from-[var(--accent-gold)] to-amber-500 hover:from-[var(--accent-gold-hover)] hover:to-amber-600 text-[var(--bg-primary)] font-bold rounded-lg shadow-md hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all duration-200 flex items-center gap-2 text-sm cursor-pointer border border-amber-400/30"
              id="btn-variant-legendary"
            >
              <Sword className="w-4 h-4" />
              Divine Ascension
            </motion.button>

            {/* Secondary */}
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 bg-[var(--bg-tertiary)] hover:bg-[var(--text-muted)]/20 text-[var(--text-primary)] font-medium rounded-lg transition-colors text-sm border border-[var(--border-color)] cursor-pointer"
              id="btn-variant-secondary"
            >
              Secondary Draft
            </motion.button>

            {/* Outline */}
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 border border-[var(--border-color)] hover:border-[var(--accent-purple)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--accent-purple)]/5 transition-colors text-sm cursor-pointer"
              id="btn-variant-outline"
            >
              Outline Map
            </motion.button>

            {/* Ghost */}
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors text-sm cursor-pointer"
              id="btn-variant-ghost"
            >
              Ghost Dismiss
            </motion.button>

            {/* Danger */}
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 bg-red-600/10 hover:bg-red-600 border border-red-500/20 hover:border-red-600 text-red-500 hover:text-white font-medium rounded-lg transition-colors text-sm cursor-pointer"
              id="btn-variant-danger"
            >
              Sever Ties
            </motion.button>
          </div>
        </div>

        {/* Dynamic & State Buttons */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--accent-purple)]" />
            Active States & Sizes
          </h3>

          <div className="space-y-4 p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
            {/* Sizing display */}
            <div className="flex flex-wrap gap-2 items-end">
              <button className="px-2.5 py-1 text-[10px] font-bold font-mono bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded border border-[var(--border-color)]">
                XS CHIP
              </button>
              <button className="px-3.5 py-1.5 text-xs font-semibold bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-md border border-[var(--border-color)]">
                SM CAPTION
              </button>
              <button className="px-4 py-2 text-sm font-medium bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-lg border border-[var(--border-color)]">
                MD STANDARD
              </button>
              <button className="px-6 py-2.5 text-base font-semibold bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-xl border border-[var(--border-color)]">
                LG PROMPT
              </button>
            </div>

            {/* Interactive feedback & Disabled demo */}
            <div className="flex flex-wrap gap-4 pt-3 border-t border-[var(--border-color)]">
              {/* Dynamic Loader demo */}
              <motion.button 
                onClick={triggerLoadingDemo}
                disabled={loadingDemo}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] disabled:bg-[var(--bg-tertiary)] text-white disabled:text-[var(--text-muted)] font-medium rounded-lg shadow-md transition-all flex items-center gap-2 text-sm cursor-pointer border border-transparent disabled:border-[var(--border-color)]"
                id="btn-loading-trigger"
              >
                {loadingDemo ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-gold)]" />
                    Ascending Dao...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    Trigger 2s Cast
                  </>
                )}
              </motion.button>

              {/* Disabled state */}
              <button 
                disabled 
                className="px-5 py-2.5 bg-[var(--bg-tertiary)] text-[var(--text-muted)] font-medium rounded-lg border border-[var(--border-color)] text-sm cursor-not-allowed"
                id="btn-state-disabled"
              >
                Tribulation Locked
              </button>
            </div>

            {/* Clicking Counter display */}
            <p className="text-[10px] font-mono text-[var(--text-muted)]">
              * Interactive casts processed: <span className="text-[var(--accent-gold)] font-bold">{clickedTimes}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Badges / Tier Tags System */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[var(--accent-gold)]" />
          Rarity / Sect Tiers & Badges
        </h3>
        <p className="text-xs text-[var(--text-secondary)]">
          Badges utilized across character sheets, cultivation levels, novel tiers, and author status displays.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
          {/* Divine Gold Tier */}
          <div className="flex flex-col items-center gap-2 p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--accent-gold)]/30 text-center shadow-xs">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Legendary</span>
            <span className="px-3 py-1 bg-gradient-to-r from-amber-500/10 to-[var(--accent-gold)]/10 text-[var(--accent-gold)] border border-[var(--accent-gold)]/40 rounded-full font-display font-bold text-xs shadow-[0_0_8px_rgba(245,158,11,0.15)]">
              DIVINE TIER
            </span>
          </div>

          {/* Immortal Violet Tier */}
          <div className="flex flex-col items-center gap-2 p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--accent-purple)]/30 text-center shadow-xs">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Epic</span>
            <span className="px-3 py-1 bg-gradient-to-r from-violet-500/10 to-[var(--accent-purple)]/10 text-[var(--accent-purple)] border border-[var(--accent-purple)]/40 rounded-full font-sans font-semibold text-xs shadow-[0_0_8px_rgba(139,92,246,0.15)]">
              IMMORTAL
            </span>
          </div>

          {/* Core Formation Cyan Tier */}
          <div className="flex flex-col items-center gap-2 p-3 bg-[var(--bg-tertiary)] rounded-lg border-teal-500/20 text-center shadow-xs">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Rare</span>
            <span className="px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/30 rounded-full font-sans font-semibold text-xs">
              MIND HEALING
            </span>
          </div>

          {/* Common Tier */}
          <div className="flex flex-col items-center gap-2 p-3 bg-[var(--bg-tertiary)] rounded-lg border-[var(--border-color)] text-center shadow-xs">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Common</span>
            <span className="px-3 py-1 bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)] rounded-full font-sans text-xs">
              MORTAL ROW
            </span>
          </div>

          {/* WebNovel Status */}
          <div className="flex flex-col items-center gap-2 p-3 bg-[var(--bg-tertiary)] rounded-lg border-blue-500/20 text-center shadow-xs">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">System</span>
            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-full font-mono text-[10px] font-bold">
              SYS: RECRUIT
            </span>
          </div>

          {/* Custom Trend Badge */}
          <div className="flex flex-col items-center gap-2 p-3 bg-[var(--bg-tertiary)] rounded-lg border-rose-500/20 text-center shadow-xs">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Activity</span>
            <span className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-full font-sans text-xs flex items-center gap-1">
              <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
              HOT TREND
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
