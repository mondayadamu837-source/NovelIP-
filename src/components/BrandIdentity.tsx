import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Info, LayoutGrid, Palette, Type, Space } from 'lucide-react';
import { AppTheme } from '../types';

interface BrandIdentityProps {
  theme: AppTheme;
}

export default function BrandIdentity({ theme }: BrandIdentityProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = {
    dark: [
      { name: 'Void Black', variable: 'var(--bg-primary)', hex: '#09070F', desc: 'Main canvas background, dark void theme.' },
      { name: 'Rich Obsidian', variable: 'var(--bg-secondary)', hex: '#120E1C', desc: 'Card/Sidebar container backgrounds.' },
      { name: 'Aura Violet', variable: 'var(--bg-tertiary)', hex: '#1B162A', desc: 'Interactive highlights and depth.' },
      { name: 'Mystic Purple', variable: 'var(--accent-purple)', hex: '#8B5CF6', desc: 'Primary core action color.' },
      { name: 'Celestial Gold', variable: 'var(--accent-gold)', hex: '#F59E0B', desc: 'Legendary, ratings, and divine assets.' },
      { name: 'Pure Frost', variable: 'var(--text-primary)', hex: '#F3F4F6', desc: 'High-contrast readable headers.' },
    ],
    light: [
      { name: 'Pure Frost', variable: 'var(--bg-primary)', hex: '#F9FAFB', desc: 'Bright mode outer body background.' },
      { name: 'Ethereal White', variable: 'var(--bg-secondary)', hex: '#FFFFFF', desc: 'Container cards, bright list rows.' },
      { name: 'Cloud Gray', variable: 'var(--bg-tertiary)', hex: '#F3F4F6', desc: 'Form fields and subtle borders.' },
      { name: 'Imperial Violet', variable: 'var(--accent-purple)', hex: '#6D28D9', desc: 'Primary control brand color.' },
      { name: 'Amber Bronze', variable: 'var(--accent-gold)', hex: '#B45309', desc: 'Rating fills, featured sections.' },
      { name: 'Deep Carbon', variable: 'var(--text-primary)', hex: '#111827', desc: 'Maximum legibility reading content.' },
    ],
    sepia: [
      { name: 'Parchment Silt', variable: 'var(--bg-primary)', hex: '#F4EFE6', desc: 'Eye-strain friendly vintage reader background.' },
      { name: 'Pressed Cream', variable: 'var(--bg-secondary)', hex: '#EAE0CE', desc: 'Card layers and sidebar lists.' },
      { name: 'Raw Hemp', variable: 'var(--bg-tertiary)', hex: '#DFD4BF', desc: 'Selected filters and row items.' },
      { name: 'Burnt Ochre', variable: 'var(--accent-purple)', hex: '#78350F', desc: 'Primary text tags and main headers.' },
      { name: 'Noble Bronze', variable: 'var(--accent-gold)', hex: '#92400E', desc: 'Interactive selections, badges.' },
      { name: 'Dark Espresso', variable: 'var(--text-primary)', hex: '#2F1E0E', desc: 'Extremely soft high-readability text.' },
    ],
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="space-y-12" id="brand-identity-section">
      {/* Brand Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b pb-8 border-[var(--border-color)]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">Visual Identity System</span>
          <h2 className="text-3xl font-display font-bold mt-1 text-[var(--text-primary)]">Brand Identity & Style</h2>
          <p className="text-[var(--text-secondary)] mt-2 max-w-2xl text-sm">
            NovelIP merges immersive dark fantasy mythology with crisp, modern web typography. The core architecture is designed to support intense multi-hour reading sessions while maintaining a high-fidelity epic aesthetic.
          </p>
        </div>

        {/* Dynamic Logo Block */}
        <motion.div 
          className="relative flex items-center gap-3 p-4 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] overflow-hidden min-w-[240px]"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
          id="logo-brand-block"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--accent-purple)] opacity-10 rounded-full blur-xl"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-[var(--accent-gold)] opacity-5 rounded-full blur-xl"></div>
          <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] relative shadow-lg">
            <span className="font-display font-black text-xl text-white">N</span>
            {/* Golden Forge Spark Orbit */}
            <div className="absolute inset-0 border border-white/20 rounded-lg animate-pulse"></div>
          </div>
          <div>
            <h3 className="font-display font-bold text-lg tracking-wide text-[var(--text-primary)] leading-tight">
              NOVEL<span className="text-[var(--accent-gold)] font-black text-shadow-gold">IP</span>
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Mythic Forge IP</span>
          </div>
        </motion.div>
      </div>

      {/* Grid: Color Swatches */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-[var(--text-primary)]">
          <Palette className="w-5 h-5 text-[var(--accent-purple)]" />
          Color Token Palette ({theme.toUpperCase()})
        </h3>
        <p className="text-xs text-[var(--text-secondary)] max-w-xl">
          Click any color token below to copy its HEX value. All components adapt dynamically when switching themes via CSS custom variables.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {colors[theme].map((col) => (
            <div 
              key={col.name} 
              onClick={() => copyToClipboard(col.hex)}
              className="group cursor-pointer p-4 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] hover:border-[var(--accent-purple)] transition-all duration-200 flex flex-col justify-between h-32 relative overflow-hidden"
              id={`color-swatch-${col.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-3 items-center">
                  <div 
                    className="w-10 h-10 rounded-lg border border-black/10 shadow-sm relative overflow-hidden"
                    style={{ backgroundColor: col.variable }}
                  >
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[var(--text-primary)]">{col.name}</h4>
                    <code className="text-xs font-mono text-[var(--text-muted)]">{col.variable}</code>
                  </div>
                </div>
                
                <button className="text-[var(--text-muted)] group-hover:text-[var(--accent-purple)] transition-colors p-1 rounded-md hover:bg-[var(--bg-tertiary)]">
                  {copiedColor === col.hex ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex justify-between items-end mt-4">
                <p className="text-[9px] text-[var(--text-secondary)] max-w-[180px] leading-snug">{col.desc}</p>
                <span className="text-[10px] font-mono font-bold bg-[var(--bg-tertiary)] px-2 py-0.5 rounded-sm text-[var(--text-secondary)]">
                  {col.hex}
                </span>
              </div>

              {/* Glowing highlight indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-purple)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography System */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-[var(--text-primary)]">
            <Type className="w-5 h-5 text-[var(--accent-purple)]" />
            Typography Hierarchy & Scales
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Designed for reading pleasure. Using modular line heights and tailored fonts for high narrative immersion.
          </p>

          <div className="space-y-4 p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
            {/* Display Font */}
            <div className="border-b border-[var(--border-color)] pb-3">
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] mb-1">
                <span>DISPLAY / HEADINGS (Cinzel)</span>
                <span>font-display font-bold</span>
              </div>
              <h1 className="font-display font-bold text-2xl tracking-wide text-[var(--text-primary)]">
                The Sovereign God Lord
              </h1>
            </div>

            {/* Sans Font */}
            <div className="border-b border-[var(--border-color)] pb-3">
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] mb-1">
                <span>UI / METADATA SANS (Inter)</span>
                <span>font-sans font-semibold</span>
              </div>
              <p className="font-sans font-semibold text-sm text-[var(--text-primary)]">
                Create Story, Track Character Progression & Bible Logs
              </p>
            </div>

            {/* Serif Reading Font */}
            <div className="border-b border-[var(--border-color)] pb-3">
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] mb-1">
                <span>READING IMMERSIVE SERIF (Lora)</span>
                <span>font-serif text-base leading-relaxed</span>
              </div>
              <p className="font-serif text-sm leading-relaxed text-[var(--text-secondary)] italic">
                "The storm clouds gathered above the Heavenly Dao Sect like massive coils of dark purple ink..."
              </p>
            </div>

            {/* Mono Font */}
            <div>
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] mb-1">
                <span>STATS / TELEMETRY MONO (JetBrains)</span>
                <span>font-mono text-xs</span>
              </div>
              <code className="font-mono text-xs text-[var(--accent-gold)]">
                CULTIVATION_STAGE: Core Formation [Tier 4]
              </code>
            </div>
          </div>
        </div>

        {/* Spacing & Layout Grid Visualizer */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-[var(--text-primary)]">
            <LayoutGrid className="w-5 h-5 text-[var(--accent-purple)]" />
            Grid Layout & Spacing Tokens
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Strict 8px base spacing grid (rem equivalents) ensuring pixel-perfect alignment and visual pacing.
          </p>

          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] space-y-4">
            {/* Grid display */}
            <div className="grid grid-cols-12 gap-2 h-10">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-[var(--accent-purple)]/10 border border-[var(--accent-purple)]/25 rounded flex items-center justify-center text-[10px] font-mono font-bold text-[var(--accent-purple)]">
                  C{i+1}
                </div>
              ))}
            </div>
            
            {/* Spacing strips */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-[var(--accent-gold)]/20 border border-[var(--accent-gold)] rounded flex items-center justify-center text-[8px] font-mono text-[var(--accent-gold)] font-black">4</div>
                <div className="flex-1 flex justify-between items-center text-xs">
                  <span className="font-mono text-[var(--text-secondary)]">p-1 / m-1 (4px)</span>
                  <span className="text-[var(--text-muted)]">Subtle padding between chips</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-4 bg-[var(--accent-gold)]/20 border border-[var(--accent-gold)] rounded flex items-center justify-center text-[8px] font-mono text-[var(--accent-gold)] font-black">8</div>
                <div className="flex-1 flex justify-between items-center text-xs">
                  <span className="font-mono text-[var(--text-secondary)]">p-2 / m-2 (8px)</span>
                  <span className="text-[var(--text-muted)]">Compact layouts, grid-gap elements</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-16 h-4 bg-[var(--accent-gold)]/20 border border-[var(--accent-gold)] rounded flex items-center justify-center text-[8px] font-mono text-[var(--accent-gold)] font-black">16</div>
                <div className="flex-1 flex justify-between items-center text-xs">
                  <span className="font-mono text-[var(--text-secondary)]">p-4 / m-4 (16px)</span>
                  <span className="text-[var(--text-muted)]">Standard card inner margin, desktop columns</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-24 h-4 bg-[var(--accent-gold)]/20 border border-[var(--accent-gold)] rounded flex items-center justify-center text-[8px] font-mono text-[var(--accent-gold)] font-black">24</div>
                <div className="flex-1 flex justify-between items-center text-xs">
                  <span className="font-mono text-[var(--text-secondary)]">p-6 / m-6 (24px)</span>
                  <span className="text-[var(--text-muted)]">Large block padding, section separations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
