import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Eye, Clock, Award, BookOpen, ChevronRight, Sparkles, TrendingUp, Calendar, Heart } from 'lucide-react';
import { FEATURED_NOVELS } from '../../data';
import { NovelCardMock } from '../../types';

interface FeaturedNovelsProps {
  onNovelSelect: (novel: NovelCardMock) => void;
}

export default function FeaturedNovels({ onNovelSelect }: FeaturedNovelsProps) {
  const [activeTab, setActiveTab] = useState<'trending' | 'new' | 'picks' | 'popular'>('trending');

  const filteredNovels = () => {
    switch (activeTab) {
      case 'trending':
        return FEATURED_NOVELS.slice(0, 3);
      case 'new':
        return FEATURED_NOVELS.filter(n => n.tier === 'Epic' || n.tier === 'Rare').slice(0, 3);
      case 'picks':
        return FEATURED_NOVELS.filter(n => n.tier === 'Legendary').slice(0, 3);
      case 'popular':
        return FEATURED_NOVELS.sort((a, b) => b.ranking - a.ranking).slice(0, 3);
      default:
        return FEATURED_NOVELS.slice(0, 3);
    }
  };

  return (
    <section className="py-16 border-t border-[var(--border-color)] px-4 sm:px-6" id="landing-featured-section">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)] font-mono">Pavilion Shelf</span>
            <h2 className="text-3xl font-display font-bold text-[var(--text-primary)]">Featured Scriptures & Novels</h2>
            <p className="text-sm text-[var(--text-secondary)] font-serif italic max-w-xl">
              Hand-picked stories and system trends ascending through the high mortal databases.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex bg-[var(--bg-secondary)] p-1 rounded-full border border-[var(--border-color)] self-start md:self-auto text-xs font-semibold">
            <button 
              onClick={() => setActiveTab('trending')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'trending' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              Trending
            </button>
            <button 
              onClick={() => setActiveTab('new')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'new' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              New Releases
            </button>
            <button 
              onClick={() => setActiveTab('picks')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'picks' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Editor's Picks
            </button>
            <button 
              onClick={() => setActiveTab('popular')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'popular' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              Popular
            </button>
          </div>
        </div>

        {/* Dynamic Shelf Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredNovels().map((novel) => (
              <motion.div 
                key={novel.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                onClick={() => onNovelSelect(novel)}
                className="group cursor-pointer bg-[var(--bg-secondary)] rounded-3xl border border-[var(--border-color)] hover:border-[var(--accent-purple)] transition-all duration-300 overflow-hidden flex flex-col justify-between h-[420px] relative hover:shadow-[0_12px_40px_rgba(139,92,246,0.18)]"
                id={`featured-novel-card-${novel.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {/* Cover Header Graphic */}
                <div className={`h-40 ${novel.coverImage} relative p-4 flex flex-col justify-between overflow-hidden`}>
                  {/* Gloss Glass Overlay */}
                  <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"></div>
                  
                  {/* Rarity Star badge */}
                  <div className="z-10 flex justify-between items-start">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
                      novel.tier === 'Legendary' 
                        ? 'bg-amber-500 text-black border border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.4)]' 
                        : 'bg-[var(--accent-purple)] text-white border border-purple-400'
                    }`}>
                      {novel.tier}
                    </span>
                    
                    <div className="flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-full text-xs font-semibold text-[var(--accent-gold)] backdrop-blur-md">
                      <Star className="w-3 h-3 fill-[var(--accent-gold)]" />
                      {novel.rating}
                    </div>
                  </div>

                  {/* Cover Book Name Overlay */}
                  <div className="z-10 space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 font-mono">
                      {novel.category}
                    </span>
                    <h4 className="font-display font-bold text-lg text-white leading-tight drop-shadow-md line-clamp-2">
                      {novel.title}
                    </h4>
                  </div>

                  {/* Bottom dark shade gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>

                {/* Content Area */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-linear-to-b from-transparent to-[var(--bg-primary)]/10">
                  <div>
                    <span className="text-xs text-[var(--text-muted)] font-mono">
                      By <span className="text-[var(--text-secondary)] font-sans font-semibold">{novel.author}</span>
                    </span>
                    <p className="text-xs text-[var(--text-secondary)] mt-2 line-clamp-3 font-serif leading-relaxed">
                      {novel.synopsis}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {novel.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-[var(--bg-tertiary)] hover:bg-[var(--accent-purple)]/10 border border-[var(--border-color)] text-[10px] text-[var(--text-secondary)] rounded transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Statistics Row */}
                <div className="border-t border-[var(--border-color)] px-4 py-3 bg-[var(--bg-primary)] flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[var(--accent-purple)]" />
                    {novel.chapters} Chs
                  </span>
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                    {novel.wordCount} Words
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-sky-400" />
                    {novel.views} Reads
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Global Library CTA */}
        <div className="text-center pt-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-purple)] hover:text-[var(--accent-purple)] rounded-full cursor-pointer transition-all"
            id="featured-load-more"
          >
            Explore Complete Pavilion Library
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}
