import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, AlertOctagon, RefreshCw, Layers, Sparkles, X, 
  Trash2, ShieldAlert, FileText, PlusCircle, RotateCcw
} from 'lucide-react';
import { ToastMessage } from '../types';

interface FeedbackShowcaseProps {
  onTriggerToast: (type: ToastMessage['type'], title: string, desc: string) => void;
}

export default function FeedbackShowcase({ onTriggerToast }: FeedbackShowcaseProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [characterName, setCharacterName] = useState('');
  const [characterRank, setCharacterRank] = useState('Qi Condensation');

  const triggerLoaderTimer = () => {
    setIsLoadingDemo(true);
    setTimeout(() => setIsLoadingDemo(false), 3000);
  };

  return (
    <div className="space-y-12" id="feedback-showcase-section">
      {/* Header */}
      <div className="border-b pb-6 border-[var(--border-color)]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">States & Overlays</span>
        <h2 className="text-2xl font-display font-bold mt-1 text-[var(--text-primary)]">Feedback Systems & Modals</h2>
        <p className="text-[var(--text-secondary)] mt-1 text-sm max-w-2xl">
          Complete user notification triggers, overlay modals, asynchronous loader shimmers, and beautifully spaced empty/error illustrations.
        </p>
      </div>

      {/* Grid: Toast triggers & Modal launcher */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Toast Launcher buttons */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
            <Bell className="w-4 h-4 text-[var(--accent-purple)]" />
            Interactive Toast Notifications
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Click any trigger below to test real-time custom screen notifications modeled for diverse systemic events.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTriggerToast('success', 'Sect Created Successfully', 'Your divine cultivation sect is now registered in the Heavenly Dao Registry.')}
              className="px-4 py-2.5 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold text-left flex items-center gap-2 cursor-pointer"
              id="toast-trigger-success"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Trigger Success Toast
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTriggerToast('error', 'Sovereign Core Shattered', 'Insufficient spiritual core power (Qi) detected to draft next chapter. Cultivate first.')}
              className="px-4 py-2.5 bg-red-600/10 hover:bg-red-600/20 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold text-left flex items-center gap-2 cursor-pointer"
              id="toast-trigger-error"
            >
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Trigger Error Toast
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTriggerToast('info', 'Tribulation Warning', 'Your current character relationship is approaching a dangerous Blood Oath.')}
              className="px-4 py-2.5 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 text-blue-400 rounded-lg text-xs font-semibold text-left flex items-center gap-2 cursor-pointer"
              id="toast-trigger-info"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Trigger Info Toast
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTriggerToast('gold', 'Legendary Insight Unlocked', 'An ancient Golden dragon scroll has inspired a new high-yielding plot twist!')}
              className="px-4 py-2.5 bg-amber-500/10 hover:bg-amber-500/20 border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] rounded-lg text-xs font-semibold text-left flex items-center gap-2 cursor-pointer text-shadow-gold"
              id="toast-trigger-gold"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)] shadow-[0_0_8px_rgba(245,158,11,1)]"></span>
              Trigger Legendary Toast
            </motion.button>
          </div>
        </div>

        {/* Modal Overlay controls */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--accent-gold)]" />
            Accessible Dialog Modals
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            A beautiful high-contrast centered modal overlay containing focus-trapping elements, close overrides, and premium gold corners.
          </p>

          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] flex flex-col justify-center items-center h-32">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] hover:brightness-110 text-white font-display font-semibold rounded-lg text-xs uppercase tracking-widest shadow-md cursor-pointer"
              id="btn-modal-open-trigger"
            >
              Launch Character Creator
            </motion.button>
          </div>
        </div>
      </div>

      {/* Loading Skeletons & Shimmer Animations */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[var(--accent-purple)]" />
            Asynchronous Loading Skeletons
          </h3>
          <button 
            onClick={triggerLoaderTimer}
            className="text-[10px] font-mono text-[var(--accent-purple)] border border-[var(--border-color)] px-2.5 py-1 rounded hover:bg-[var(--bg-tertiary)] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            {isLoadingDemo ? 'Pulsing...' : 'Trigger Shimmer State'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card Skeleton 1 */}
          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] space-y-4 relative overflow-hidden">
            <div className="flex gap-4">
              <div className={`w-16 h-20 bg-[var(--bg-tertiary)] rounded-lg ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
              <div className="flex-1 space-y-2 py-1">
                <div className={`h-4 bg-[var(--bg-tertiary)] rounded w-3/4 ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
                <div className={`h-3 bg-[var(--bg-tertiary)] rounded w-1/2 ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
                <div className={`h-3 bg-[var(--bg-tertiary)] rounded w-1/4 ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className={`h-3 bg-[var(--bg-tertiary)] rounded w-full ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
              <div className={`h-3 bg-[var(--bg-tertiary)] rounded w-5/6 ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
            </div>
          </div>

          {/* List Item Skeleton */}
          <div className="p-5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b last:border-0 border-[var(--border-color)]">
                <div className="flex items-center gap-3 w-1/2">
                  <div className={`w-3.5 h-3.5 rounded-full bg-[var(--bg-tertiary)] ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
                  <div className={`h-3 bg-[var(--bg-tertiary)] rounded w-3/4 ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
                </div>
                <div className={`h-3 bg-[var(--bg-tertiary)] rounded w-1/6 ${isLoadingDemo ? 'animate-pulse' : ''}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Empty & Error State Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        {/* Empty State Presentation */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Empty State Pattern</h4>
          
          <div className="p-8 bg-[var(--bg-secondary)] rounded-xl border border-dashed border-[var(--border-color)] text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center mx-auto border border-[var(--border-color)]">
              <FileText className="w-7 h-7 text-[var(--text-muted)]" />
            </div>
            
            <div className="max-w-xs mx-auto space-y-1.5">
              <h5 className="font-display font-semibold text-base text-[var(--text-primary)]">No Immortal Scriptures</h5>
              <p className="text-xs text-[var(--text-secondary)]">
                Your spiritual library is empty. Journey to the outer realms or create your first cultivation manuscript.
              </p>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-[var(--accent-gold)] hover:bg-[var(--accent-gold-hover)] text-[var(--bg-primary)] text-xs font-bold font-display uppercase tracking-wider rounded-lg shadow-sm cursor-pointer"
            >
              Forge First Novel
            </motion.button>
          </div>
        </div>

        {/* Error State Presentation */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Sect Error Boundary</h4>
          
          <div className="p-8 bg-red-600/5 rounded-xl border border-red-500/20 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto border border-red-500/20">
              <ShieldAlert className="w-7 h-7 text-red-400 animate-bounce" />
            </div>
            
            <div className="max-w-xs mx-auto space-y-1.5">
              <h5 className="font-display font-semibold text-base text-red-400">Dao Tribulation Interrupted</h5>
              <p className="text-xs text-[var(--text-secondary)]">
                Error Code: <span className="font-mono bg-[var(--bg-primary)] px-1.5 py-0.5 rounded text-red-400 border border-red-500/10 text-[10px]">DAO_MERIDIAN_BLOCKED</span>
              </p>
              <p className="text-[11px] text-[var(--text-secondary)]">
                Spiritual network node could not verify your Sect master key credentials. Please check your network connection.
              </p>
            </div>

            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold font-sans rounded-lg cursor-pointer transition-colors">
              Recast Formation Node
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Dialog Modal Presentation */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-md bg-[var(--bg-secondary)] rounded-2xl border border-[var(--accent-gold)]/40 p-6 shadow-[0_10px_50px_rgba(0,0,0,0.8)] overflow-hidden"
              id="character-creator-modal-body"
            >
              {/* Mythic Gold Accent corner flourishes */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--accent-gold)] rounded-tl-2xl"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--accent-gold)] rounded-tr-2xl"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[var(--accent-gold)] rounded-bl-2xl"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--accent-gold)] rounded-br-2xl"></div>

              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] p-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-5">
                {/* Header */}
                <div className="text-center pt-2">
                  <span className="text-[10px] uppercase tracking-widest text-[var(--accent-gold)] font-mono font-bold flex items-center justify-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Forge Character Sheet
                  </span>
                  <h4 className="font-display font-bold text-xl text-[var(--text-primary)] mt-1">
                    Ascend New Cultivator
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    Design a character template to align with your novel's core spiritual rules and faction hierarchies.
                  </p>
                </div>

                {/* Form fields */}
                <div className="space-y-4 py-2 border-t border-b border-[var(--border-color)]">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--text-secondary)]" htmlFor="modal-char-name">Cultivator Name</label>
                    <input 
                      id="modal-char-name"
                      type="text" 
                      value={characterName}
                      onChange={(e) => setCharacterName(e.target.value)}
                      placeholder="e.g. Fang Yuan, Han Li"
                      className="w-full px-3 py-2 text-sm bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-hidden focus:border-[var(--accent-purple)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--text-secondary)]" htmlFor="modal-char-rank">Cultivation Rank</label>
                    <select 
                      id="modal-char-rank"
                      value={characterRank}
                      onChange={(e) => setCharacterRank(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-hidden cursor-pointer"
                    >
                      <option>Qi Condensation</option>
                      <option>Foundation Establishment</option>
                      <option>Core Formation</option>
                      <option>Nascent Soul</option>
                      <option>Dao Ancestor</option>
                    </select>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 justify-end">
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-colors cursor-pointer"
                  >
                    Discard Formula
                  </button>
                  <button 
                    onClick={() => {
                      if (characterName) {
                        onTriggerToast('success', 'Cultivator Summoned', `${characterName} has entered the mortal realm at ${characterRank} stage!`);
                      } else {
                        onTriggerToast('success', 'Default Cultivator Summoned', `Mysterious Wanderer has ascended at ${characterRank} stage!`);
                      }
                      setIsModalOpen(false);
                    }}
                    className="px-4 py-2 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white text-xs font-bold rounded-lg shadow-md transition-colors cursor-pointer"
                  >
                    Carve Core Meridian
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
