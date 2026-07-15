import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { GENRES } from '../../data';

interface GenreExplorerProps {
  onGenreSelect: (genreName: string) => void;
}

export default function GenreExplorer({ onGenreSelect }: GenreExplorerProps) {
  // Helper to resolve Lucide icons dynamically
  const renderIcon = (iconName: string) => {
    // Fallback if not found
    const IconComponent = (Icons as any)[iconName] || Icons.Sparkles;
    return <IconComponent className="w-5 h-5 text-[var(--accent-gold)]" />;
  };

  return (
    <section className="py-16 border-t border-[var(--border-color)] px-4 sm:px-6" id="landing-genres-section">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)] font-mono">Astral Gateways</span>
          <h2 className="text-3xl font-display font-bold text-[var(--text-primary)]">Infinite Realms of Imagination</h2>
          <p className="text-sm text-[var(--text-secondary)] font-serif italic">
            Ascend through your favorite universes. Select a spiritual gateway to begin filtering specific scriptures.
          </p>
        </div>

        {/* Genres Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GENRES.map((genre, idx) => (
            <motion.div
              key={genre.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ 
                scale: 1.03,
                borderColor: 'var(--accent-purple)',
                boxShadow: '0 12px 30px rgba(139,92,246,0.12)'
              }}
              onClick={() => onGenreSelect(genre.name)}
              className="p-5 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-color)] cursor-pointer transition-all flex flex-col justify-between group"
              id={`genre-card-${genre.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="space-y-3">
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-tertiary)] group-hover:bg-[var(--accent-purple)]/10 flex items-center justify-center transition-colors">
                  {renderIcon(genre.icon)}
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                    {genre.name}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                    {genre.desc}
                  </p>
                </div>
              </div>

              {/* Count Indicator */}
              <div className="mt-4 pt-3 border-t border-[var(--border-color)]/50 flex justify-between items-center text-[10px] font-mono text-[var(--text-muted)] group-hover:text-[var(--accent-purple)] transition-colors">
                <span>{genre.count}</span>
                <Icons.ArrowRight className="w-3 h-3 translate-x-[-4px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
