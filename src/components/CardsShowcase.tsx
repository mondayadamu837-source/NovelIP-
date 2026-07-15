import React from 'react';
import { motion } from 'motion/react';
import { Star, Eye, BookOpen, Clock, Heart, Award, ChevronRight, MessageSquare, TrendingUp } from 'lucide-react';
import { NovelCardMock } from '../types';

export default function CardsShowcase() {
  const mockNovels: NovelCardMock[] = [
    {
      title: 'A Sage Rising from the Mud',
      author: 'Grandmaster Void',
      category: 'Xianxia',
      rating: 4.9,
      wordCount: '840k',
      chapters: 342,
      views: '1.2M',
      synopsis: 'Born with a severed meridian in the lowest mortal realm, Lu Chen stumbles upon an ancient bronze cauldron that refines spiritual mud into Sovereign Pills...',
      coverImage: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
      tags: ['Reincarnation', 'Alchemy', 'Sect Wars'],
      tier: 'Legendary',
    },
    {
      title: 'Nanotech Sword Sovereign',
      author: 'Cyber Quill',
      category: 'Sci-Fi Cultivation',
      rating: 4.7,
      wordCount: '450k',
      chapters: 180,
      views: '640K',
      synopsis: 'In a neon-drenched cyberpunk metropolis, a low-level data courier inherits an ancient AI chip simulating 10,000 years of immortal sword techniques...',
      coverImage: 'bg-gradient-to-br from-slate-900 via-zinc-800 to-indigo-950',
      tags: ['Cyberpunk', 'System', 'Overpowered'],
      tier: 'Epic',
    },
    {
      title: 'My Sect is Full of Gods',
      author: 'Spiritual Ink',
      category: 'Kingdom Building',
      rating: 4.8,
      wordCount: '1.5M',
      chapters: 610,
      views: '3.4M',
      synopsis: 'Transported to a dying mountain temple with a system that recruits cosmic deities as low-level disciples, Ye Xuan must govern the world’s most dangerous school.',
      coverImage: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900',
      tags: ['Sect Building', 'Comedy', 'Strategy'],
      tier: 'Legendary',
    },
  ];

  return (
    <div className="space-y-12" id="cards-showcase-section">
      {/* Header */}
      <div className="border-b pb-6 border-[var(--border-color)]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">Visual Containment</span>
        <h2 className="text-2xl font-display font-bold mt-1 text-[var(--text-primary)]">Cards & Bento Content Containers</h2>
        <p className="text-[var(--text-secondary)] mt-1 text-sm max-w-2xl">
          Multi-layer containers styled with custom borders, gold accents, and subtle layout depths. Features responsive hover scaling.
        </p>
      </div>

      {/* Grid for Books Covers / Cards */}
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[var(--accent-purple)]" />
          Interactive Novel Cover Cards
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockNovels.map((novel) => (
            <motion.div 
              key={novel.title}
              whileHover={{ y: -6 }}
              className="group bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-color)] hover:border-[var(--accent-purple)] transition-all duration-300 overflow-hidden flex flex-col justify-between h-[440px] relative glow-border/5 hover:shadow-[0_4px_30px_rgba(139,92,246,0.15)]"
              id={`novel-card-${novel.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Cover Header Graphic */}
              <div className={`h-40 ${novel.coverImage} relative p-4 flex flex-col justify-between overflow-hidden`}>
                {/* Gloss Glass Overlay */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
                
                {/* Rarity Star badge */}
                <div className="z-10 flex justify-between items-start">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
                    novel.tier === 'Legendary' 
                      ? 'bg-amber-500 text-black border border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.4)]' 
                      : 'bg-[var(--accent-purple)] text-white border border-purple-400'
                  }`}>
                    {novel.tier}
                  </span>
                  
                  <div className="flex items-center gap-1 bg-black/50 px-2 py-0.5 rounded-full text-xs font-semibold text-[var(--accent-gold)] backdrop-blur-md">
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
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-black/80 to-transparent"></div>
              </div>

              {/* Content Area */}
              <div className="p-4 flex-1 flex flex-col justify-between">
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
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-purple)]" />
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
        </div>
      </div>

      {/* Bento-style Stats Grid / Dashboard metrics */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[var(--accent-gold)]" />
          Bento Dashboard Metric Layouts
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Stat 1 */}
          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] flex justify-between items-center relative overflow-hidden">
            <div className="space-y-1 z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Weekly Spiritual Power</span>
              <p className="text-2xl font-display font-bold text-[var(--text-primary)]">34,180</p>
              <span className="text-[9px] text-emerald-500 font-mono font-bold">+18.4% vs last week</span>
            </div>
            <div className="w-12 h-12 rounded-lg bg-[var(--accent-gold)]/10 flex items-center justify-center text-[var(--accent-gold)] border border-[var(--accent-gold)]/20">
              <Award className="w-6 h-6" />
            </div>
          </div>

          {/* Stat 2 */}
          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] flex justify-between items-center relative overflow-hidden">
            <div className="space-y-1 z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Active Realm Cultivators</span>
              <p className="text-2xl font-display font-bold text-[var(--text-primary)]">1,842</p>
              <span className="text-[9px] text-indigo-400 font-mono font-bold">42 writing sessions live</span>
            </div>
            <div className="w-12 h-12 rounded-lg bg-[var(--accent-purple)]/10 flex items-center justify-center text-[var(--accent-purple)] border border-[var(--accent-purple)]/20">
              <Eye className="w-6 h-6" />
            </div>
          </div>

          {/* Stat 3 */}
          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] flex justify-between items-center relative overflow-hidden">
            <div className="space-y-1 z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Active Reviews & Qi Coins</span>
              <p className="text-2xl font-display font-bold text-[var(--text-primary)]">4,810</p>
              <span className="text-[9px] text-amber-500 font-mono font-bold">Level 4 Sect unlocks</span>
            </div>
            <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20">
              <MessageSquare className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
