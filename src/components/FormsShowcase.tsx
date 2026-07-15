import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Search, BookOpen, Sparkles, Check, AlertCircle, HelpCircle } from 'lucide-react';

export default function FormsShowcase() {
  // Mock form states
  const [novelTitle, setNovelTitle] = useState('');
  const [category, setCategory] = useState('Xianxia');
  const [coPilot, setCoPilot] = useState(true);
  const [fontSize, setFontSize] = useState(16);
  const [isAgreed, setIsAgreed] = useState(false);
  
  // Validation status
  const titleError = novelTitle.length > 0 && novelTitle.length < 5 
    ? 'Novel title must be at least 5 characters.' 
    : '';

  return (
    <div className="space-y-12" id="forms-showcase-section">
      {/* Header */}
      <div className="border-b pb-6 border-[var(--border-color)]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">Data Entry & Controls</span>
        <h2 className="text-2xl font-display font-bold mt-1 text-[var(--text-primary)]">Form Elements & Interactive Inputs</h2>
        <p className="text-[var(--text-secondary)] mt-1 text-sm max-w-2xl">
          Clean input containers styled with glowing purple and gold focal indicators. Features instant real-time accessibility validation cues.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Form Controls Showcase */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)]">
            Standard Input Fields
          </h3>

          <div className="space-y-4 p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
            {/* Simple Text Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]" htmlFor="text-input-demo">
                Draft Author Pseudonym
              </label>
              <input 
                id="text-input-demo"
                type="text" 
                placeholder="e.g. Er Gen, I Eat Tomatoes"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-hidden focus:border-[var(--accent-purple)] focus:ring-1 focus:ring-[var(--accent-purple)] transition-all"
              />
            </div>

            {/* Input with Icon */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]" htmlFor="icon-input-demo">
                Search Library / Sect Records
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-[var(--text-muted)]">
                  <Search className="w-4 h-4" />
                </span>
                <input 
                  id="icon-input-demo"
                  type="text" 
                  placeholder="Search novels, authors, or spiritual tags..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-hidden focus:border-[var(--accent-purple)] focus:ring-1 focus:ring-[var(--accent-purple)] transition-all"
                />
              </div>
            </div>

            {/* Select Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]" htmlFor="select-input-demo">
                Spiritual Dao Genre
              </label>
              <select 
                id="select-input-demo"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-[var(--accent-purple)] focus:ring-1 focus:ring-[var(--accent-purple)] transition-all cursor-pointer"
              >
                <option>Xianxia (Immortal Cultivation)</option>
                <option>Xuanhuan (Mystical Fantasy)</option>
                <option>Wuxia (Martial Heroes)</option>
                <option>Progression Fantasy (System / LitRPG)</option>
                <option>Kingdom Building (Strategy Wars)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Column: Reading & Custom Controls */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)]">
            E-Reader & Settings Switches
          </h3>

          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] space-y-6">
            {/* Custom Slider Indicator */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-[var(--text-secondary)]" htmlFor="reader-font-size">
                  Reader Font Size
                </label>
                <span className="font-mono text-xs font-bold text-[var(--accent-gold)]">{fontSize}px</span>
              </div>
              <input 
                id="reader-font-size"
                type="range" 
                min="12" 
                max="28" 
                value={fontSize} 
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="w-full accent-[var(--accent-purple)] cursor-ew-resize bg-[var(--bg-primary)] h-1.5 rounded-lg appearance-none"
              />
              <p className="text-[10px] text-[var(--text-muted)] font-serif italic text-center" style={{ fontSize: `${fontSize}px` }}>
                The Immortal paths are boundless.
              </p>
            </div>

            {/* Custom Toggle Switch (AI Assistant Toggles) */}
            <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4">
              <div className="space-y-0.5 pr-4">
                <span className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  Gemini Novel Co-Pilot
                </span>
                <p className="text-[10px] text-[var(--text-secondary)]">
                  Enable active structural feedback, automated name-checking, and cultivation progression auditing.
                </p>
              </div>

              <button 
                onClick={() => setCoPilot(!coPilot)}
                className={`w-12 h-6 flex items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                  coPilot ? 'bg-[var(--accent-purple)]' : 'bg-[var(--bg-primary)] border border-[var(--border-color)]'
                }`}
                id="toggle-co-pilot-assist"
              >
                <motion.div 
                  layout 
                  className="bg-white w-5 h-5 rounded-full shadow-md"
                  animate={{ x: coPilot ? 24 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* Custom Checkbox */}
            <div className="flex items-start gap-3 border-t border-[var(--border-color)] pt-4">
              <button 
                onClick={() => setIsAgreed(!isAgreed)}
                className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer transition-all ${
                  isAgreed 
                    ? 'bg-[var(--accent-purple)] border-[var(--accent-purple)] text-white' 
                    : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-transparent'
                }`}
                id="checkbox-agreement"
              >
                <Check className="w-3.5 h-3.5 stroke-[3px]" />
              </button>
              <div>
                <label className="text-xs font-semibold text-[var(--text-primary)] cursor-pointer" onClick={() => setIsAgreed(!isAgreed)}>
                  Agree to Author Dao Terms
                </label>
                <p className="text-[10px] text-[var(--text-secondary)]">
                  I promise not to plagiarize, follow the core Dao guidelines, and protect mortal secrets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Form with Live Validation Showcase */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)]">
          Interactive Validation Form Playground
        </h3>
        
        <div className="p-6 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]" htmlFor="interactive-novel-title">
                Sect Novel Title <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input 
                  id="interactive-novel-title"
                  type="text" 
                  value={novelTitle}
                  onChange={(e) => setNovelTitle(e.target.value)}
                  placeholder="e.g. Sage Ascension of the Infinite"
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border text-sm text-[var(--text-primary)] focus:outline-hidden transition-all ${
                    titleError 
                      ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                      : novelTitle.length >= 5 
                      ? 'border-emerald-500/50 focus:border-emerald-500' 
                      : 'border-[var(--border-color)] focus:border-[var(--accent-purple)]'
                  }`}
                />
                {novelTitle.length >= 5 && (
                  <span className="absolute right-3 top-3 text-emerald-500">
                    <Check className="w-4 h-4" />
                  </span>
                )}
              </div>
              {titleError && (
                <p className="text-[10px] text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {titleError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]" htmlFor="interactive-novel-category">
                Primary Cultivation Universe
              </label>
              <select 
                id="interactive-novel-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-[var(--accent-purple)] transition-all cursor-pointer"
              >
                <option>Xianxia (Immortal Sword cultivators)</option>
                <option>Wuxia (Internal Qi martial artists)</option>
                <option>Xuanhuan (Eastern Fantasy magic)</option>
                <option>Scifi Cultivation (Nanotech Qi)</option>
              </select>
            </div>
          </div>

          <div className="bg-[var(--bg-primary)] p-4 rounded-lg border border-[var(--border-color)] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)] block">LIVE METADATA PAYLOAD</span>
              <p className="text-xs font-serif italic text-[var(--text-secondary)]">
                {novelTitle ? `"${novelTitle}"` : 'Untitled Story'} • {category} • {coPilot ? 'Co-Pilot Engaged' : 'Mortal Quill Mode'} • Font: {fontSize}px
              </p>
            </div>
            
            <button 
              disabled={!!titleError || novelTitle.length === 0 || !isAgreed}
              className="px-5 py-2.5 bg-[var(--accent-gold)] hover:bg-[var(--accent-gold-hover)] disabled:bg-[var(--bg-tertiary)] text-[var(--bg-primary)] disabled:text-[var(--text-muted)] font-display font-bold text-xs uppercase tracking-wider rounded-lg transition-colors disabled:cursor-not-allowed"
              id="btn-interactive-form-submit"
            >
              Forge Script Structure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
