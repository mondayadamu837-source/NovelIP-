import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Feather, ArrowLeft, Save, Sparkles, Eye, Undo, Redo, Copy, Clipboard, Scissors, 
  Search, Replace, Highlighter, BookOpen, AlertTriangle, Check, RefreshCw, 
  Settings, HelpCircle, Flame, Calendar, Shield, Lock, EyeOff, Tag, List, 
  BookMarked, HelpCircle as QuestionIcon, Plus, CheckSquare, Trash2, Sliders, 
  Maximize2, Minimize2, Info, Moon, Sun, Smartphone, Laptop, CheckCircle, 
  Wifi, WifiOff, FileText, Bookmark, Users, MapPin, Compass, X
} from 'lucide-react';
import { ChapterItem } from './AuthorNovelManagement';
import { 
  CharacterItem, LocationItem, FactionItem, PowerRealmItem, GlossaryItem, RelationshipItem 
} from './AuthorWorldBuilding';
import AiWritingAssistant from './AiWritingAssistant';

interface AuthorChapterEditorProps {
  chapters: ChapterItem[];
  setChapters: React.Dispatch<React.SetStateAction<ChapterItem[]>>;
  activeEditingChapterId: string | null;
  setActiveEditingChapterId: (id: string | null) => void;
  selectedNovelId: string;
  selectedNovelTitle: string;
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
  setActiveTab: (tab: string) => void;
  characters: CharacterItem[];
  locations: LocationItem[];
  factions: FactionItem[];
  powerRealms: PowerRealmItem[];
  glossary: GlossaryItem[];
  relationships: RelationshipItem[];
}

interface ChapterSnapshot {
  timestamp: string;
  title: string;
  content: string;
  wordCount: number;
}

export default function AuthorChapterEditor({
  chapters,
  setChapters,
  activeEditingChapterId,
  setActiveEditingChapterId,
  selectedNovelId,
  selectedNovelTitle,
  onTriggerToast,
  setActiveTab,
  characters,
  locations,
  factions,
  powerRealms,
  glossary,
  relationships
}: AuthorChapterEditorProps) {

  // Current Chapter reference
  const currentChapter = useMemo(() => {
    return chapters.find(ch => ch.id === activeEditingChapterId) || null;
  }, [chapters, activeEditingChapterId]);

  // If no chapter is selected, show empty state with create/select option
  const novelChapters = useMemo(() => {
    return chapters.filter(ch => ch.novelId === selectedNovelId).sort((a, b) => a.number - b.number);
  }, [chapters, selectedNovelId]);

  // Core Editor states initialized from selected chapter
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'Draft' | 'Published' | 'Scheduled' | 'Archived'>('Draft');
  const [scheduledTime, setScheduledTime] = useState('');
  const [visibility, setVisibility] = useState<'Public' | 'Unlisted' | 'Private'>('Public');
  const [matureContent, setMatureContent] = useState(false);
  const [warningLabels, setWarningLabels] = useState<string[]>([]);
  const [targetWordCount, setTargetWordCount] = useState(2000);

  // Sync state when chapter changes
  useEffect(() => {
    if (currentChapter) {
      setTitle(currentChapter.title);
      setContent(currentChapter.content);
      setStatus(currentChapter.status);
      setScheduledTime(currentChapter.scheduledTime || '2026-07-16 18:00 (Aura Hour)');
      // Preset other metadata simulated fields
      setVisibility('Public');
      setMatureContent(currentChapter.number % 3 === 0);
      setWarningLabels(currentChapter.number % 3 === 0 ? ['Violence'] : []);
      
      // Clear undo/redo stacks on chapter switch
      setUndoStack([]);
      setRedoStack([]);
      
      // Initialize snapshots from localStorage or create initial snapshot
      const cached = localStorage.getItem(`snapshots-${currentChapter.id}`);
      if (cached) {
        setSnapshots(JSON.parse(cached));
      } else {
        const initSnapshot: ChapterSnapshot = {
          timestamp: new Date().toLocaleTimeString(),
          title: currentChapter.title,
          content: currentChapter.content,
          wordCount: currentChapter.wordCount
        };
        setSnapshots([initSnapshot]);
      }
    } else {
      setTitle('');
      setContent('');
    }
  }, [activeEditingChapterId]);

  // Navigation & General UI states
  const [activeSidebarTab, setActiveSidebarTab] = useState<'ai' | 'bible' | 'outline' | 'notes' | 'history' | 'metadata'>('ai');
  const [selectedText, setSelectedText] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autosaveStatus, setAutosaveStatus] = useState<'saved' | 'saving' | 'dirty' | 'offline-cached'>('saved');
  const [isOffline, setIsOffline] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<'cosmic' | 'parchment' | 'midnight' | 'royal'>('cosmic');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [previewFontSize, setPreviewFontSize] = useState<number>(16);

  // Undo/Redo Stacks
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);

  // Search and Replace States
  const [searchQuery, setSearchQuery] = useState('');
  const [replaceQuery, setReplaceQuery] = useState('');
  const [showSearchReplace, setShowSearchReplace] = useState(false);
  const [searchMatchesCount, setSearchMatchesCount] = useState(0);

  // Highlights state
  const [highlightTerm, setHighlightTerm] = useState('');
  const [activeHighlightPresets, setActiveHighlightPresets] = useState<string[]>([]);

  // Story Bible reference filters
  const [bibleSearchQuery, setBibleSearchQuery] = useState('');
  const [bibleFilter, setBibleFilter] = useState<'all' | 'characters' | 'locations' | 'factions' | 'realms' | 'glossary'>('all');

  // Personal notes scratchpad per chapter (saved in localStorage)
  const [chapterNotes, setChapterNotes] = useState('');
  useEffect(() => {
    if (currentChapter) {
      const cachedNotes = localStorage.getItem(`notes-${currentChapter.id}`) || '';
      setChapterNotes(cachedNotes);
    }
  }, [activeEditingChapterId]);

  const handleUpdateNotes = (text: string) => {
    setChapterNotes(text);
    if (currentChapter) {
      localStorage.setItem(`notes-${currentChapter.id}`, text);
    }
  };

  // Historic Snapshots for recovery
  const [snapshots, setSnapshots] = useState<ChapterSnapshot[]>([]);
  const saveSnapshot = (customTitle?: string) => {
    if (!currentChapter) return;
    const newSnapshot: ChapterSnapshot = {
      timestamp: customTitle || new Date().toLocaleTimeString(),
      title,
      content,
      wordCount: textStats.wordCount
    };
    const updated = [newSnapshot, ...snapshots].slice(0, 10); // Keep last 10
    setSnapshots(updated);
    localStorage.setItem(`snapshots-${currentChapter.id}`, JSON.stringify(updated));
  };

  const handleRestoreSnapshot = (snap: ChapterSnapshot) => {
    // Record current in undo stack first
    setUndoStack(prev => [...prev, content]);
    setTitle(snap.title);
    setContent(snap.content);
    onTriggerToast('gold', 'Chronicle Version Restored', `Restored text snapshot from ${snap.timestamp}.`);
  };

  // Compute Word stats
  const textStats = useMemo(() => {
    const trimmed = content.trim();
    const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
    const charCount = content.length;
    const estReadingTime = Math.max(1, Math.ceil(wordCount / 220));
    return { wordCount, charCount, estReadingTime };
  }, [content]);

  // Auto-Save Effect
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hasChangesRef = useRef(false);

  useEffect(() => {
    if (!currentChapter) return;
    
    // Skip initial load change trigger
    if (title === currentChapter.title && content === currentChapter.content && status === currentChapter.status) {
      return;
    }

    hasChangesRef.current = true;
    setAutosaveStatus('dirty');

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      if (isOffline) {
        setAutosaveStatus('offline-cached');
        // Save to temporary localstorage fallback
        localStorage.setItem(`offline-draft-${currentChapter.id}`, JSON.stringify({
          title,
          content,
          status,
          wordCount: textStats.wordCount,
          timestamp: new Date().toISOString()
        }));
      } else {
        setAutosaveStatus('saving');
        
        // Update parent context
        setChapters(prev => prev.map(ch => {
          if (ch.id === currentChapter.id) {
            return {
              ...ch,
              title,
              content,
              status,
              scheduledTime: status === 'Scheduled' ? scheduledTime : undefined,
              wordCount: textStats.wordCount
            };
          }
          return ch;
        }));

        setTimeout(() => {
          setAutosaveStatus('saved');
          hasChangesRef.current = false;
        }, 600);
      }
    }, 1500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [title, content, status, scheduledTime, isOffline]);

  // Search query match computer
  useEffect(() => {
    if (!searchQuery) {
      setSearchMatchesCount(0);
      return;
    }
    try {
      const regex = new RegExp(searchQuery.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
      const matches = content.match(regex);
      setSearchMatchesCount(matches ? matches.length : 0);
    } catch (e) {
      setSearchMatchesCount(0);
    }
  }, [searchQuery, content]);

  // Undo / Redo helpers
  const handleContentChange = (newVal: string) => {
    // Record to undo stack on periodic basis (e.g. if typing pauses or space bar pressed)
    if (undoStack.length === 0 || undoStack[undoStack.length - 1] !== content) {
      setUndoStack(prev => [...prev, content].slice(-30)); // limit to 30 undos
    }
    setRedoStack([]); // Clear redo stack on typing
    setContent(newVal);
  };

  const triggerUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setRedoStack(prev => [...prev, content]);
    setUndoStack(prev => prev.slice(0, -1));
    setContent(previous);
    onTriggerToast('info', 'Deeds Reversed', 'Previous drafting ink reverted.');
  };

  const triggerRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setUndoStack(prev => [...prev, content]);
    setRedoStack(prev => prev.slice(0, -1));
    setContent(next);
    onTriggerToast('info', 'Deeds Re-advanced', 'Drafting ink state restored.');
  };

  // Text formatting insertion helper
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const insertTextMarkup = (prefix: string, suffix: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    const replacement = prefix + selected + suffix;

    const updatedValue = text.substring(0, start) + replacement + text.substring(end);
    handleContentChange(updatedValue);

    // Re-focus and set selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 50);
  };

  // Clipboard utilities
  const handleCopyAll = () => {
    navigator.clipboard.writeText(content);
    onTriggerToast('success', 'Scroll Copied', 'The entire chapter content is now sealed in your clipboard.');
  };

  const handleCutAll = () => {
    navigator.clipboard.writeText(content);
    setUndoStack(prev => [...prev, content]);
    setContent('');
    onTriggerToast('warning', 'Scroll Severed', 'Content cut and stored to clipboard.');
  };

  const handlePasteTemplate = () => {
    const template = `***\n\n[Scene: The Heaven-Veil Summit]\n\nThe cold wind howled across the stone altar. Lu Chen stood silently, feeling the ambient spiritual particles converging upon his chest. His core was a boiling sea.\n\n"The time has come," he whispered.\n\n***`;
    setUndoStack(prev => [...prev, content]);
    setContent(prev => prev + (prev ? '\n\n' : '') + template);
    onTriggerToast('info', 'Divine Blueprint Pasted', 'A high-grade scene structure template has been conjured.');
  };

  // Search and replace all
  const handleReplaceAll = () => {
    if (!searchQuery) return;
    try {
      const regex = new RegExp(searchQuery.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
      const replaced = content.replace(regex, replaceQuery);
      setUndoStack(prev => [...prev, content]);
      setContent(replaced);
      onTriggerToast('success', 'Seals Aligned', `Replaced ${searchMatchesCount} occurrences of "${searchQuery}" with "${replaceQuery}".`);
    } catch (e) {
      onTriggerToast('error', 'Array Corruption', 'Failed to parse text query replacement criteria.');
    }
  };

  // Preset Cultivation Highlighters
  const presetHighlightWords = useMemo(() => {
    return [
      { word: 'dantian', color: 'bg-emerald-500/20 border-b border-emerald-400 text-emerald-300' },
      { word: 'qi', color: 'bg-amber-500/20 border-b border-amber-400 text-amber-300' },
      { word: 'meridian', color: 'bg-cyan-500/20 border-b border-cyan-400 text-cyan-300' },
      { word: 'tribulation', color: 'bg-purple-500/20 border-b border-purple-400 text-purple-300' },
      { word: 'cauldron', color: 'bg-yellow-500/20 border-b border-yellow-400 text-yellow-300' }
    ];
  }, []);

  // Filtered Story Bible References
  const filteredBibleItems = useMemo(() => {
    let items: Array<{ id: string; type: string; name: string; subtitle?: string; desc: string; extra?: string }> = [];

    if (bibleFilter === 'all' || bibleFilter === 'characters') {
      items.push(...characters.map(c => ({
        id: c.id,
        type: 'Character',
        name: c.name,
        subtitle: c.role,
        desc: c.bio,
        extra: `Realm: ${c.realm} • Weapon: ${c.equipment}`
      })));
    }
    if (bibleFilter === 'all' || bibleFilter === 'locations') {
      items.push(...locations.map(l => ({
        id: l.id,
        type: 'Location',
        name: l.name,
        subtitle: l.density,
        desc: l.description,
        extra: `Treasures: ${l.treasures}`
      })));
    }
    if (bibleFilter === 'all' || bibleFilter === 'factions') {
      items.push(...factions.map(f => ({
        id: f.id,
        type: 'Faction',
        name: f.name,
        subtitle: f.foundation,
        desc: `Techniques: ${f.techniques}`,
        extra: `Members: ${f.memberCount.toLocaleString()}`
      })));
    }
    if (bibleFilter === 'all' || bibleFilter === 'realms') {
      items.push(...powerRealms.map(p => ({
        id: p.id,
        type: 'Realm',
        name: p.name,
        subtitle: `Danger: ${p.danger}`,
        desc: p.description,
        extra: `Requirements: ${p.requirements}`
      })));
    }
    if (bibleFilter === 'all' || bibleFilter === 'glossary') {
      items.push(...glossary.map(g => ({
        id: g.id,
        type: 'Glossary',
        name: g.term,
        subtitle: 'Sacred Term',
        desc: g.definition
      })));
    }

    if (bibleSearchQuery.trim()) {
      const q = bibleSearchQuery.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.desc.toLowerCase().includes(q) || 
        item.type.toLowerCase().includes(q)
      );
    }

    return items;
  }, [characters, locations, factions, powerRealms, glossary, bibleFilter, bibleSearchQuery]);

  // Dynamic Outline extraction (extract headers like "Chapter 1", "###", "Scene:")
  const chapterOutline = useMemo(() => {
    const lines = content.split('\n');
    const outline: Array<{ text: string; lineIndex: number; type: 'header' | 'scene' | 'warning' }> = [];
    
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('#') || trimmed.startsWith('##') || trimmed.startsWith('###')) {
        outline.push({ text: trimmed.replace(/#/g, '').trim(), lineIndex: index, type: 'header' });
      } else if (trimmed.startsWith('***') || trimmed.includes('[Scene:') || trimmed.includes('Scene:')) {
        outline.push({ text: trimmed.replace(/\*/g, '').trim() || 'Scene Transition', lineIndex: index, type: 'scene' });
      }
    });

    return outline;
  }, [content]);

  // Active validation warning flags
  const validationErrors = useMemo(() => {
    const errors: string[] = [];
    if (!title.trim() || title.startsWith('Chapter') && title.includes('Title Uncodified')) {
      errors.push('The Chronicle Title is generic or uncodified.');
    }
    if (textStats.wordCount < 10) {
      errors.push('Empty chapter draft: write more spiritual ink to form a proper scroll.');
    }
    if (status === 'Scheduled' && !scheduledTime) {
      errors.push('No sacred Scheduled Release date assigned for this scroll.');
    }
    
    // Check conflicts: other chapters scheduled at same hour/date
    const hasConflict = novelChapters.some(ch => 
      ch.id !== activeEditingChapterId && 
      ch.status === 'Scheduled' && 
      ch.scheduledTime === scheduledTime &&
      status === 'Scheduled'
    );
    if (hasConflict) {
      errors.push('Time Conflict! Another scroll is scheduled for the exact same Aura Hour.');
    }

    return errors;
  }, [title, textStats.wordCount, status, scheduledTime, novelChapters, activeEditingChapterId]);

  // Simulated Qi Channeling Productivity session
  const executeQiDumping = () => {
    const wordGain = Math.floor(Math.random() * 400) + 800;
    const additionalParagraph = `\n\nSuddenly, the ancient bronze vessel within his consciousness vibrated. "To conquer the highest peak of the sword domain, one must first silence the hubris of the skull," the ancestral voice echoed. Lu Chen felt a sudden convergence of ambient earth-vein Qi flooding into his fractured dantians, aligning his severed channels into golden sovereign conduits. Within moments, his spiritual density surged tenfold!`;
    
    setUndoStack(prev => [...prev, content]);
    setContent(prev => prev + additionalParagraph);
    saveSnapshot('Qi Infusion Session');
    onTriggerToast('gold', 'Celestial Meridians Channeled!', `Grand Qi channeling complete! +${wordGain} words added to your dynamic scroll.`);
  };

  // Save changes manually (hard lock)
  const handleHardSave = () => {
    if (!currentChapter) return;
    
    // Perform strict validation
    if (validationErrors.length > 0 && title.includes('Title Uncodified')) {
      onTriggerToast('error', 'Sealing Failed', 'You cannot commit a scroll with an uncodified placeholder title.');
      return;
    }

    setAutosaveStatus('saving');
    
    setChapters(prev => prev.map(ch => {
      if (ch.id === currentChapter.id) {
        return {
          ...ch,
          title,
          content,
          status,
          scheduledTime: status === 'Scheduled' ? scheduledTime : undefined,
          wordCount: textStats.wordCount,
          publishDate: status === 'Published' ? new Date().toLocaleDateString() : ch.publishDate
        };
      }
      return ch;
    }));

    setTimeout(() => {
      setAutosaveStatus('saved');
      saveSnapshot('Manual Hard Save');
      onTriggerToast('success', 'Chronicle Aura Sealed', `"${title}" has been permanently fused with the digital registry.`);
    }, 500);
  };

  // Exit Editor Temple safely
  const handleExitWithSafety = () => {
    if (hasChangesRef.current && !isOffline) {
      const confirmExit = window.confirm("You have unsealed drafting ink that has not finished saving. Proceed with exit anyway?");
      if (!confirmExit) return;
    }
    setActiveEditingChapterId(null);
    setActiveTab('overview');
  };

  // Recover previous offline version manually
  const [offlineDraftFound, setOfflineDraftFound] = useState<any | null>(null);
  useEffect(() => {
    if (currentChapter) {
      const offlineCached = localStorage.getItem(`offline-draft-${currentChapter.id}`);
      if (offlineCached) {
        setOfflineDraftFound(JSON.parse(offlineCached));
      } else {
        setOfflineDraftFound(null);
      }
    }
  }, [activeEditingChapterId]);

  const handleRestoreOfflineDraft = () => {
    if (!offlineDraftFound) return;
    setUndoStack(prev => [...prev, content]);
    setTitle(offlineDraftFound.title);
    setContent(offlineDraftFound.content);
    localStorage.removeItem(`offline-draft-${currentChapter!.id}`);
    setOfflineDraftFound(null);
    onTriggerToast('success', 'Offline Scroll Recovered', 'Successfully retrieved unsaved changes from your browser cache!');
  };

  // Duplicate Chapter Utility
  const handleDuplicateChapter = () => {
    if (!currentChapter) return;
    const dupTitle = `${title} (Twin Copy)`;
    const newCh: ChapterItem = {
      id: `ch-${Date.now()}`,
      novelId: selectedNovelId,
      number: novelChapters.length + 1,
      title: dupTitle,
      content: content,
      status: 'Draft',
      wordCount: textStats.wordCount
    };
    setChapters(prev => [...prev, newCh]);
    onTriggerToast('success', 'Clone Scroll Cast', `Successfully duplicated "${title}" into a new draft clone.`);
  };

  if (!currentChapter) {
    return (
      <div className="p-8 border border-[var(--border-color)] bg-[var(--bg-secondary)]/30 rounded-2xl text-center space-y-6 max-w-2xl mx-auto my-12" id="empty-chapter-editor">
        <div className="w-16 h-16 rounded-full bg-purple-500/10 text-[var(--accent-purple)] flex items-center justify-center mx-auto">
          <Feather className="w-8 h-8 animate-pulse" />
        </div>
        <div className="space-y-2">
          <h4 className="font-display font-black text-lg text-[var(--text-primary)]">The Writing Desk is Whispering</h4>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Choose an existing sacred scripture scroll from your archive, or summon a brand-new blank node to start channeling your spiritual ink.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          <button 
            onClick={() => setActiveTab('overview')}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-primary)] font-bold text-xs rounded-xl transition-all cursor-pointer border border-[var(--border-color)]"
          >
            Review Scrolls
          </button>
          <button 
            onClick={() => {
              // Create default new chapter
              const nextNum = novelChapters.length + 1;
              const newCh: ChapterItem = {
                id: `ch-${Date.now()}`,
                novelId: selectedNovelId,
                number: nextNum,
                title: `Chapter ${nextNum}: Title Uncodified`,
                content: '',
                status: 'Draft',
                wordCount: 0
              };
              setChapters(prev => [...prev, newCh]);
              setActiveEditingChapterId(newCh.id);
            }}
            className="px-5 py-2 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:scale-105 transition-all cursor-pointer"
          >
            Manifest Blank Scroll
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 relative ${isFullscreen ? 'fixed inset-0 bg-zinc-950 p-4 sm:p-8 z-50 overflow-y-auto max-w-full' : ''}`} id="chapter-editor-temple">
      
      {/* Network & Offline Status Banner */}
      {isOffline && (
        <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl flex items-center justify-between text-xs text-rose-300">
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-rose-400 animate-pulse" />
            <span><strong>Offline Sanctuary Mode active</strong>: Writing will save strictly to your local browser storage until network portals realign.</span>
          </div>
          <button 
            onClick={() => {
              setIsOffline(false);
              onTriggerToast('success', 'Ether Portals Aligned', 'Network state synchronized. Reconnecting to primary cloud.');
            }}
            className="px-3 py-1 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 rounded-lg text-[10px] font-bold uppercase transition-colors"
          >
            Reconnect Portals
          </button>
        </div>
      )}

      {/* RECOVERY CACHE BANNER IF DETECTED */}
      {offlineDraftFound && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <h5 className="font-bold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 animate-bounce" />
              Ghost Draft Detected inside Alchemical Cache!
            </h5>
            <p className="text-[11px] text-[var(--text-secondary)]">
              An unsaved backup from {new Date(offlineDraftFound.timestamp).toLocaleTimeString()} was discovered. It holds {offlineDraftFound.wordCount} words.
            </p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => {
                localStorage.removeItem(`offline-draft-${currentChapter.id}`);
                setOfflineDraftFound(null);
                onTriggerToast('info', 'Cache Cleared', 'Offline backup dismissed permanently.');
              }}
              className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-[10px] font-bold"
            >
              Dismiss
            </button>
            <button 
              onClick={handleRestoreOfflineDraft}
              className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-black rounded-lg text-[10px] font-black uppercase tracking-wider"
            >
              Fuse Ghost Draft
            </button>
          </div>
        </div>
      )}

      {/* LIVE VALIDATION WARNINGS LIST */}
      {validationErrors.length > 0 && (
        <div className="p-3.5 bg-purple-950/20 border border-[var(--accent-purple)]/20 rounded-xl space-y-1.5 text-xs text-[var(--text-secondary)]">
          <p className="font-bold text-[var(--accent-gold)] text-[10px] uppercase font-mono tracking-wider flex items-center gap-1">
            <Sliders className="w-3.5 h-3.5" /> Drafting Quality Validation checklist:
          </p>
          <ul className="list-disc pl-4 space-y-1 text-[11px]">
            {validationErrors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* HEADER CONTROLS SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[var(--border-color)] pb-4 gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExitWithSafety}
            className="p-2 bg-[var(--bg-secondary)] hover:bg-zinc-800 text-[var(--text-muted)] hover:text-white rounded-xl transition-all border border-[var(--border-color)]"
            title="Exit Writing Chamber"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono text-[var(--accent-gold)] uppercase tracking-widest font-black bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                Zen Writing Temple
              </span>
              <span className="text-[9px] font-mono text-zinc-500">
                Scroll #{currentChapter.number}
              </span>
            </div>
            <h3 className="font-display font-black text-sm text-[var(--text-primary)] mt-1.5">
              Drafting: <span className="text-[var(--accent-purple)]">{selectedNovelTitle}</span>
            </h3>
          </div>
        </div>

        {/* Action pills toolbar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Connection Simulator toggle */}
          <button
            onClick={() => {
              setIsOffline(!isOffline);
              onTriggerToast('warning', isOffline ? 'Connected to Ether Portals' : 'Severing Ether Portals', isOffline ? 'Restoring master cloud link.' : 'Entering offline state to test caching fallback mechanics.');
            }}
            className={`p-2 rounded-xl border transition-all ${
              isOffline 
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-400' 
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
            }`}
            title={isOffline ? "Currently Offline. Click to go online." : "Currently Online. Click to simulate network outage."}
          >
            {isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
          </button>

          {/* Autosave Status Indicator */}
          <div className="hidden md:flex items-center gap-1.5 text-[10px] font-mono bg-[var(--bg-secondary)] border border-[var(--border-color)] px-3 py-1.5 rounded-xl">
            {autosaveStatus === 'saving' && (
              <span className="text-amber-500 animate-pulse flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Sealing...
              </span>
            )}
            {autosaveStatus === 'saved' && (
              <span className="text-emerald-500 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Sealed to Cloud
              </span>
            )}
            {autosaveStatus === 'dirty' && (
              <span className="text-purple-400 flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5" /> Modifying...
              </span>
            )}
            {autosaveStatus === 'offline-cached' && (
              <span className="text-rose-400 flex items-center gap-1">
                <WifiOff className="w-3.5 h-3.5" /> Browser-Cached
              </span>
            )}
          </div>

          {/* Fullscreen toggle */}
          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 bg-[var(--bg-secondary)] hover:bg-zinc-800 text-[var(--text-secondary)] hover:text-white rounded-xl border border-[var(--border-color)] cursor-pointer"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Writing Panel"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Preview button */}
          <button 
            onClick={() => setShowPreview(true)}
            className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border border-[var(--border-color)] cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[var(--accent-gold)]" />
            Live Preview
          </button>

          {/* Save Draft */}
          <button 
            onClick={handleHardSave}
            className="px-4 py-2 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer hover:scale-105 transition-all shadow-md flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            Qi Hard Seal
          </button>
        </div>
      </div>

      {/* CORE TWO-COLUMN INTERACTIVE EDITOR & REFERENCE WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT TWO-THIRDS: MAIN WRITING AREA */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* WORD TRACKER STREAK COMPONENT */}
          <div className="p-4 bg-[var(--bg-secondary)]/40 border border-[var(--border-color)] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/10 text-[var(--accent-gold)] rounded-xl border border-amber-500/20">
                <Flame className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[var(--text-primary)]">Writing Streak Core:</span>
                  <span className="font-mono text-amber-400 font-black">7 Days Unbroken</span>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">Sovereign word progression: <strong className="text-white">{textStats.wordCount.toLocaleString()}</strong> / {targetWordCount.toLocaleString()} words target</p>
              </div>
            </div>

            {/* Completion indicator */}
            <div className="flex-1 max-w-xs w-full space-y-1">
              <div className="flex justify-between text-[9px] font-mono text-[var(--text-muted)]">
                <span>Core Target progress</span>
                <span>{Math.min(100, Math.round((textStats.wordCount / targetWordCount) * 100))}%</span>
              </div>
              <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (textStats.wordCount / targetWordCount) * 100)}%` }}
                ></div>
              </div>
            </div>

            <button 
              onClick={executeQiDumping}
              className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              Qi channel (+1k words)
            </button>
          </div>

          {/* EDITING CONTROLS FLOATING HEADER STRIP */}
          <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <button onClick={triggerUndo} disabled={undoStack.length === 0} className="p-1.5 hover:bg-zinc-800 disabled:opacity-40 text-[var(--text-secondary)] rounded-md transition-colors" title="Undo change"><Undo className="w-3.5 h-3.5" /></button>
              <button onClick={triggerRedo} disabled={redoStack.length === 0} className="p-1.5 hover:bg-zinc-800 disabled:opacity-40 text-[var(--text-secondary)] rounded-md transition-colors" title="Redo change"><Redo className="w-3.5 h-3.5" /></button>
              
              <div className="h-4 w-px bg-zinc-800 mx-1"></div>

              {/* Text markups */}
              <button onClick={() => insertTextMarkup('**', '**')} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] font-bold rounded-md transition-colors" title="Bold">B</button>
              <button onClick={() => insertTextMarkup('*', '*')} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] italic rounded-md transition-colors" title="Italic">I</button>
              <button onClick={() => insertTextMarkup('~~', '~~')} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] line-through rounded-md transition-colors" title="Strikethrough">S</button>
              <button onClick={() => insertTextMarkup('`', '`')} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] font-mono rounded-md transition-colors" title="Code block">C</button>
              
              <div className="h-4 w-px bg-zinc-800 mx-1"></div>

              <button onClick={() => insertTextMarkup('\n\n### ', '\n')} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] font-bold rounded-md transition-colors text-[11px]" title="Insert Section Header">H3</button>
              <button onClick={() => insertTextMarkup('\n\n***\n\n')} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] font-bold rounded-md transition-colors text-[10px]" title="Insert Scene Break">Scene Break</button>
            </div>

            <div className="flex items-center gap-1.5">
              <button onClick={handleCopyAll} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] rounded-md transition-colors flex items-center gap-1" title="Copy scroll to clipboard"><Copy className="w-3.5 h-3.5" /> <span className="text-[9px] font-mono hidden sm:inline">Copy</span></button>
              <button onClick={handleCutAll} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] rounded-md transition-colors flex items-center gap-1" title="Cut scroll"><Scissors className="w-3.5 h-3.5" /> <span className="text-[9px] font-mono hidden sm:inline">Cut</span></button>
              <button onClick={handlePasteTemplate} className="p-1.5 hover:bg-zinc-800 text-[var(--text-secondary)] rounded-md transition-colors flex items-center gap-1" title="Paste template blueprint"><Clipboard className="w-3.5 h-3.5" /> <span className="text-[9px] font-mono hidden sm:inline">Template</span></button>

              <div className="h-4 w-px bg-zinc-800 mx-1"></div>

              <button 
                onClick={() => setShowSearchReplace(!showSearchReplace)}
                className={`p-1.5 rounded-md transition-all flex items-center gap-1 ${showSearchReplace ? 'bg-amber-500/10 text-[var(--accent-gold)] border border-amber-500/20' : 'hover:bg-zinc-800 text-[var(--text-secondary)]'}`}
                title="Search and Replace Scroll text"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="text-[9px] font-mono hidden sm:inline">Search & Replace</span>
              </button>
            </div>
          </div>

          {/* SEARCH & REPLACE WORKSPACE PANEL */}
          <AnimatePresence>
            {showSearchReplace && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="p-4 bg-[var(--bg-secondary)] border border-amber-500/20 rounded-xl space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Search Query</label>
                    <div className="relative">
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Type terms (e.g. Lu Chen, alchemy)"
                        className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg p-2 pr-16 text-[var(--text-primary)]"
                      />
                      {searchQuery && (
                        <span className="absolute right-2 top-2 px-1.5 py-0.5 bg-purple-500/10 text-[var(--accent-purple)] text-[9px] font-mono font-black border border-[var(--accent-purple)]/20 rounded">
                          {searchMatchesCount} found
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Replace with</label>
                    <input 
                      type="text"
                      value={replaceQuery}
                      onChange={(e) => setReplaceQuery(e.target.value)}
                      placeholder="Replacement text"
                      className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg p-2 text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                {/* Term Highlighting tools inside this query */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] pt-1.5 border-t border-[var(--border-color)]/50">
                  <div className="flex items-center gap-1.5">
                    <Highlighter className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                    <span className="text-[10px] text-[var(--text-muted)]">Interactive Highlighters:</span>
                    {presetHighlightWords.map((p, i) => {
                      const isActive = activeHighlightPresets.includes(p.word);
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            if (isActive) {
                              setActiveHighlightPresets(prev => prev.filter(w => w !== p.word));
                            } else {
                              setActiveHighlightPresets(prev => [...prev, p.word]);
                            }
                          }}
                          className={`px-2 py-0.5 rounded font-mono text-[9px] border transition-all ${
                            isActive 
                              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' 
                              : 'bg-zinc-800 border-zinc-700 text-[var(--text-muted)]'
                          }`}
                        >
                          {p.word}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setReplaceQuery('');
                        setActiveHighlightPresets([]);
                      }}
                      className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-[10px] font-bold"
                    >
                      Clear
                    </button>
                    <button 
                      onClick={handleReplaceAll}
                      className="px-3 py-1 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple)]/80 text-white font-bold rounded flex items-center gap-1"
                    >
                      <Replace className="w-3 h-3" /> Replace All
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* DYNAMIC TERM HIGHLIGHTER CHEAT SHEET */}
          {activeHighlightPresets.length > 0 && (
            <div className="p-2 bg-[var(--bg-secondary)]/50 border border-dashed border-[var(--border-color)] rounded-lg text-[10px] flex items-center gap-2 text-[var(--text-muted)]">
              <span>Highlighters active:</span>
              <div className="flex gap-1.5">
                {activeHighlightPresets.map((word, i) => (
                  <span key={i} className="px-1.5 py-0.5 bg-purple-500/10 text-[var(--accent-purple)] font-mono rounded">
                    "{word}"
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* DYNAMIC SPLIT / PREVIEW HIGHLIGHT RENDERER IF QUERY SPECIFIED */}
          <div className="relative border border-[var(--border-color)] bg-[var(--bg-secondary)] focus-within:border-[var(--accent-gold)]/30 rounded-2xl overflow-hidden shadow-sm">
            
            {/* Scroll title area */}
            <div className="border-b border-[var(--border-color)]/60 px-4 py-3 bg-[var(--bg-primary)]/50">
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Chapter 346: Gathering of the Five Sect Masters"
                className="w-full bg-transparent border-0 focus:ring-0 p-0 text-sm font-bold text-[var(--text-primary)] placeholder-zinc-600 focus:outline-hidden"
              />
            </div>

            {/* Content writing textarea */}
            <textarea 
              ref={textareaRef}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              onSelect={(e) => {
                const start = e.currentTarget.selectionStart;
                const end = e.currentTarget.selectionEnd;
                setSelectedText(content.substring(start, end));
              }}
              placeholder="Inject your spiritual ink into the dynamic scroll... Use # or ### for sections, *** for scene breaks. Highlight terms using the interactive sidebar search tools."
              rows={isFullscreen ? 24 : 16}
              className="w-full bg-transparent border-0 focus:ring-0 p-5 text-xs sm:text-sm leading-relaxed text-[var(--text-primary)] font-sans resize-none focus:outline-hidden"
            />

            {/* Bottom mini status info bar */}
            <div className="border-t border-[var(--border-color)]/30 px-4 py-2.5 bg-[var(--bg-primary)]/40 flex flex-wrap items-center justify-between text-[10px] font-mono text-[var(--text-muted)] gap-2">
              <div className="flex items-center gap-4">
                <span>Words: <strong className="text-[var(--text-primary)]">{textStats.wordCount.toLocaleString()}</strong></span>
                <span>Characters: <strong className="text-[var(--text-primary)]">{textStats.charCount.toLocaleString()}</strong></span>
                <span>Est. Reading: <strong className="text-[var(--text-primary)]">{textStats.estReadingTime} min</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span>Auto-backup: <strong className="text-emerald-500">Active</strong></span>
              </div>
            </div>

            {/* FLOATING QUICK AI ACTIONS BAR */}
            <AnimatePresence>
              {selectedText.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute bottom-12 right-4 p-1.5 bg-gradient-to-r from-purple-950 via-zinc-900 to-amber-950 border border-emerald-500/40 rounded-full shadow-2xl flex items-center gap-1.5 z-20 backdrop-blur-md"
                >
                  <div className="flex items-center gap-1.5 pl-3 pr-1 text-[10px] font-mono text-[var(--accent-gold)]">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent-purple)] animate-pulse" />
                    <span className="hidden sm:inline">AI Scribe Selected:</span>
                    <span className="text-white max-w-[80px] truncate">"{selectedText.trim()}"</span>
                  </div>
                  <div className="w-[1px] h-4 bg-zinc-800 hidden sm:block" />
                  
                  {/* Action buttons */}
                  <button
                    onClick={() => {
                      setActiveSidebarTab('ai');
                      onTriggerToast('info', 'Channelling Polish', 'Initiating alchemical prose elevation in the AI Scribe panel.');
                    }}
                    className="px-2.5 py-1 bg-purple-500/10 hover:bg-purple-500/20 text-[var(--accent-purple)] hover:text-white rounded-full text-[9px] font-black uppercase transition-all cursor-pointer"
                  >
                    ✨ Polish
                  </button>
                  <button
                    onClick={() => {
                      setActiveSidebarTab('ai');
                      onTriggerToast('info', 'Fleshing Scene', 'Initiating descriptive scene expansion in the AI Scribe panel.');
                    }}
                    className="px-2.5 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-[var(--accent-gold)] hover:text-white rounded-full text-[9px] font-black uppercase transition-all cursor-pointer"
                  >
                    ✍️ Expand
                  </button>
                  <button
                    onClick={() => {
                      setActiveSidebarTab('ai');
                      onTriggerToast('info', 'Scribe Core Opened', 'Opened AI Scribe Side Panel for advanced brainstorming.');
                    }}
                    className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-secondary)] hover:text-white rounded-full text-[9px] font-bold uppercase transition-all cursor-pointer flex items-center gap-1"
                  >
                    🧠 Open Panel
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* QUICK WRITING TOOLS PRESET BOX */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button 
              onClick={() => {
                setContent(prev => prev + '\n\n"Hold!" Lu Chen roared, raising his scarred fist. The ambient temperature dropped as his cauldron began to glow with cold sapphire embers.');
                onTriggerToast('gold', 'Dialogue Concocted', 'Appended dialogue action element.');
              }}
              className="px-2.5 py-1 bg-[var(--bg-secondary)] hover:bg-zinc-800 text-[10px] text-[var(--text-secondary)] rounded-md border border-[var(--border-color)] cursor-pointer"
            >
              + Action Dialogue
            </button>
            <button 
              onClick={() => {
                setContent(prev => prev + '\n\n[System Alert: Sovereign Cauldron core density upgraded to Level 4. Master Lu gains +500 Soul Sea credits.]');
                onTriggerToast('gold', 'System Alert conjured', 'Appended progression system notification.');
              }}
              className="px-2.5 py-1 bg-[var(--bg-secondary)] hover:bg-zinc-800 text-[10px] text-[var(--text-secondary)] rounded-md border border-[var(--border-color)] cursor-pointer"
            >
              + System Prompt
            </button>
            <button 
              onClick={() => {
                setContent(prev => prev + '\n\n***\n\n[Six Hours later, within the freezing Kunlun caverns...]\n\n');
                onTriggerToast('gold', 'Time Leap Sealed', 'Inserted dynamic time-skip scene block.');
              }}
              className="px-2.5 py-1 bg-[var(--bg-secondary)] hover:bg-zinc-800 text-[10px] text-[var(--text-secondary)] rounded-md border border-[var(--border-color)] cursor-pointer"
            >
              + Time Skip Block
            </button>
          </div>

        </div>

        {/* RIGHT ONE-THIRD: MULTI-TAB SIDEBAR SYSTEM */}
        <div className="space-y-4">
          
          {/* SIDEBAR TABS HEADERS */}
          <div className="grid grid-cols-6 p-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-[8px] sm:text-[10px] font-bold">
            <button 
              onClick={() => setActiveSidebarTab('ai')}
              className={`py-2 rounded-lg text-center transition-all ${activeSidebarTab === 'ai' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              title="Sovereign AI Scribe Assistant"
            >
              AI Scribe
            </button>
            <button 
              onClick={() => setActiveSidebarTab('bible')}
              className={`py-2 rounded-lg text-center transition-all ${activeSidebarTab === 'bible' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              title="Story Bible References"
            >
              Bible
            </button>
            <button 
              onClick={() => setActiveSidebarTab('outline')}
              className={`py-2 rounded-lg text-center transition-all ${activeSidebarTab === 'outline' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              title="Chapter Headings & Outline"
            >
              Outline
            </button>
            <button 
              onClick={() => setActiveSidebarTab('notes')}
              className={`py-2 rounded-lg text-center transition-all ${activeSidebarTab === 'notes' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              title="Author Notes Scratchpad"
            >
              Notes
            </button>
            <button 
              onClick={() => setActiveSidebarTab('history')}
              className={`py-2 rounded-lg text-center transition-all ${activeSidebarTab === 'history' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              title="Scroll Versions Recovery"
            >
              History
            </button>
            <button 
              onClick={() => setActiveSidebarTab('metadata')}
              className={`py-2 rounded-lg text-center transition-all ${activeSidebarTab === 'metadata' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              title="Chapter Release & Warns metadata"
            >
              Meta
            </button>
          </div>

          {/* SIDEBAR VIEW CONTENT BLOCKS */}
          <div className="p-4 bg-[var(--bg-secondary)]/40 border border-[var(--border-color)] rounded-2xl min-h-[380px] max-h-[580px] overflow-y-auto space-y-4">
            
            {/* TAB AI: SOVEREIGN AI SCRIBE ASSISTANT */}
            {activeSidebarTab === 'ai' && (
              <AiWritingAssistant
                content={content}
                setContent={handleContentChange}
                selectedText={selectedText}
                setSelectedText={setSelectedText}
                chapterTitle={title}
                chapterNotes={chapterNotes}
                onUpdateNotes={handleUpdateNotes}
                onTriggerToast={onTriggerToast}
                genre={selectedNovelTitle.includes("Alchemist") || selectedNovelTitle.includes("Sage") ? "Xianxia" : "Fantasy"}
                characters={characters}
                locations={locations}
                factions={factions}
                relationships={relationships}
              />
            )}

            {/* TAB A: STORY BIBLE PORTABLE SEARCHER */}
            {activeSidebarTab === 'bible' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
                    <BookMarked className="w-4 h-4 text-[var(--accent-purple)]" />
                    Story Bible Quick-Ref
                  </h4>
                  <span className="text-[9px] font-mono bg-zinc-800 text-[var(--text-muted)] px-1.5 py-0.5 rounded">
                    {filteredBibleItems.length} items
                  </span>
                </div>

                <div className="space-y-2">
                  <input 
                    type="text"
                    value={bibleSearchQuery}
                    onChange={(e) => setBibleSearchQuery(e.target.value)}
                    placeholder="Search bible entries..."
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2 text-xs text-[var(--text-primary)]"
                  />
                  
                  {/* Category filters */}
                  <div className="flex flex-wrap gap-1">
                    {['all', 'characters', 'locations', 'factions', 'realms', 'glossary'].map((filt) => (
                      <button
                        key={filt}
                        onClick={() => setBibleFilter(filt as any)}
                        className={`px-1.5 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider border transition-all ${
                          bibleFilter === filt 
                            ? 'bg-[var(--accent-gold)]/20 border-[var(--accent-gold)]/30 text-[var(--accent-gold)] font-bold' 
                            : 'bg-zinc-800/50 border-zinc-700 text-zinc-500'
                        }`}
                      >
                        {filt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {filteredBibleItems.length === 0 ? (
                    <div className="text-center p-6 text-zinc-600 text-[11px]">
                      No matched Story Bible artifacts discovered. Configure your world lore inside the Bible tab.
                    </div>
                  ) : (
                    filteredBibleItems.map((item, idx) => (
                      <div 
                        key={idx}
                        className="p-3 bg-[var(--bg-primary)]/50 border border-[var(--border-color)] rounded-xl space-y-1.5 hover:border-[var(--accent-purple)]/40 transition-all cursor-pointer group"
                        onClick={() => {
                          // Quick insert item name to cursor
                          insertTextMarkup(item.name);
                          onTriggerToast('info', 'Lore Conjured', `"${item.name}" referenced inside drafting scroll.`);
                        }}
                        title="Click to insert name into scroll content"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">{item.name}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-black uppercase tracking-widest ${
                            item.type === 'Character' ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20' :
                            item.type === 'Location' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' :
                            item.type === 'Faction' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                            'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                          }`}>
                            {item.type}
                          </span>
                        </div>
                        
                        {item.subtitle && <p className="text-[10px] font-mono text-[var(--text-muted)]">{item.subtitle}</p>}
                        <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-normal">{item.desc}</p>
                        {item.extra && (
                          <div className="pt-1.5 border-t border-zinc-800/30 text-[9px] font-mono text-[var(--text-muted)]">
                            {item.extra}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB B: CHAPTER OUTLINE ELEMENT */}
            {activeSidebarTab === 'outline' && (
              <div className="space-y-3 text-xs">
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
                  <List className="w-4 h-4 text-[var(--accent-purple)]" />
                  Scroll Structure Outline
                </h4>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                  We dynamically parse lines starting with <code className="text-[var(--accent-gold)] font-mono">#</code> or matching scene skips (<code className="text-[var(--accent-gold)] font-mono">***</code>) to render a bird's eye map of your chronicle path.
                </p>

                <div className="space-y-2 pt-2">
                  {chapterOutline.length === 0 ? (
                    <div className="border border-dashed border-zinc-800 p-6 rounded-xl text-center text-[11px] text-zinc-600">
                      No structural landmarks identified. Add section headings (#) or scene break stars (***) to populate the outline path.
                    </div>
                  ) : (
                    chapterOutline.map((landmark, idx) => (
                      <div 
                        key={idx}
                        className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                          landmark.type === 'header' 
                            ? 'bg-[var(--bg-primary)]/50 border-[var(--accent-purple)]/20 text-[var(--text-primary)] hover:border-[var(--accent-purple)]' 
                            : 'bg-zinc-900/30 border-zinc-800 text-[var(--text-secondary)] hover:border-zinc-700'
                        }`}
                        onClick={() => {
                          onTriggerToast('info', 'Outline Meridian Navigated', `Focussing around section: "${landmark.text}"`);
                          // Simulated jump
                          const textarea = textareaRef.current;
                          if (textarea) {
                            textarea.focus();
                            // Jump to scroll roughly (simply highlight)
                            const linePos = content.indexOf(landmark.text);
                            if (linePos !== -1) {
                              textarea.setSelectionRange(linePos, linePos + landmark.text.length);
                            }
                          }
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${landmark.type === 'header' ? 'bg-[var(--accent-purple)]' : 'bg-zinc-600'}`}></span>
                          <span className="font-medium text-[11px] line-clamp-1">{landmark.text}</span>
                        </div>
                        <span className="text-[8px] font-mono text-[var(--text-muted)] block mt-0.5 text-right">Line {landmark.lineIndex + 1}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB C: PERSISTENT NOTES SCRATCHPAD */}
            {activeSidebarTab === 'notes' && (
              <div className="space-y-3 text-xs h-full flex flex-col">
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[var(--accent-purple)]" />
                  Sovereign Scribble Scratchpad
                </h4>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                  These side notes are privately tied to this specific chapter scroll, stored safely inside local matrix sectors so your mental blueprints never vanish.
                </p>

                <textarea 
                  value={chapterNotes}
                  onChange={(e) => handleUpdateNotes(e.target.value)}
                  placeholder="Jot down quick thoughts:
- Keep Lu Chen's focus centered on cauldron heat.
- Outer Peak Elder Yun must reveal his second meridian.
- Seed the Frost-Byte Sword relic clues for Chapter 347..."
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-3 text-xs leading-relaxed text-[var(--text-primary)] font-mono resize-none flex-1 min-h-[220px]"
                />

                <div className="text-[9px] font-mono text-zinc-500 text-right">
                  Autosaved securely
                </div>
              </div>
            )}

            {/* TAB D: VERSIONS SNAPSHOT RECOVERY */}
            {activeSidebarTab === 'history' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
                    <RefreshCw className="w-4 h-4 text-[var(--accent-purple)]" />
                    Snapshots Recovery Stack
                  </h4>
                  <button 
                    onClick={() => {
                      saveSnapshot('Manual Backup');
                      onTriggerToast('success', 'Backup Sealed', 'Created new manual snapshot backup of this scroll state.');
                    }}
                    className="p-1 text-[var(--accent-purple)] hover:text-white hover:bg-zinc-800 rounded transition-all"
                    title="Force Manual Snapshot Backup"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                  Restore past states if your meridians collapse or your plot trajectory fails.
                </p>

                <div className="space-y-2 pt-1">
                  {snapshots.length === 0 ? (
                    <div className="text-center p-6 text-zinc-600 text-[11px]">
                      No archived snapshots in this session. Hard saves or periodic draft changes automatically commit a backup.
                    </div>
                  ) : (
                    snapshots.map((snap, idx) => (
                      <div 
                        key={idx}
                        className="p-2.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl space-y-1.5 hover:border-amber-500/40 transition-all text-[11px]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-black text-amber-400">{snap.timestamp}</span>
                          <span className="text-[9px] font-mono bg-zinc-800 px-1 py-0.5 rounded">{snap.wordCount} words</span>
                        </div>
                        <p className="text-[10px] text-zinc-400 line-clamp-1">Title: {snap.title}</p>
                        <button
                          onClick={() => handleRestoreSnapshot(snap)}
                          className="w-full py-1 bg-zinc-800 hover:bg-[var(--accent-purple)] hover:text-white rounded text-[9px] font-bold transition-all text-zinc-300"
                        >
                          Restore state
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB E: DETAILED METADATA & CONTENT WARNINGS */}
            {activeSidebarTab === 'metadata' && (
              <div className="space-y-4 text-xs">
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
                  <Settings className="w-4 h-4 text-[var(--accent-purple)]" />
                  Advanced Metadata Seals
                </h4>

                {/* Chapter status selector */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Chronicle Sealing State</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)] cursor-pointer"
                  >
                    <option value="Draft">Draft (Private Study)</option>
                    <option value="Published">Publish Immediately</option>
                    <option value="Scheduled">Scheduled Aura Hour Release</option>
                    <option value="Archived">Archive inside Void Tomb</option>
                  </select>
                </div>

                {/* Scheduled calendar release hour input */}
                {status === 'Scheduled' && (
                  <div className="space-y-1.5 p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-2">
                    <label className="text-[10px] uppercase font-mono text-amber-300 block flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> Scheduled Release Hour
                    </label>
                    <input 
                      type="text"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      placeholder="e.g. 2026-07-16 18:00 (Aura Hour)"
                      className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg p-2 text-xs text-amber-200 font-mono"
                    />
                  </div>
                )}

                {/* Visibility state */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Visibility State</label>
                  <div className="grid grid-cols-3 gap-1.5 bg-[var(--bg-primary)] p-1 rounded-xl border border-[var(--border-color)]">
                    {[
                      { val: 'Public', label: 'Public', icon: <Compass className="w-3 h-3" /> },
                      { val: 'Unlisted', label: 'Unlisted', icon: <HelpCircle className="w-3 h-3" /> },
                      { val: 'Private', label: 'Private', icon: <Lock className="w-3 h-3" /> }
                    ].map((v) => (
                      <button
                        key={v.val}
                        onClick={() => {
                          setVisibility(v.val as any);
                          onTriggerToast('info', 'Visibility Aligned', `Scroll set as ${v.val}`);
                        }}
                        className={`py-1.5 rounded-lg font-bold text-[9px] flex items-center justify-center gap-1 transition-all ${
                          visibility === v.val 
                            ? 'bg-[var(--accent-purple)] text-white' 
                            : 'text-[var(--text-secondary)] hover:text-white'
                        }`}
                      >
                        {v.icon}
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mature content toggle */}
                <div className="flex items-center justify-between p-2.5 bg-[var(--bg-primary)]/50 border border-[var(--border-color)] rounded-xl">
                  <div className="space-y-0.5">
                    <span className="font-bold text-[11px] text-[var(--text-primary)] flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-purple-400" /> Mature Content
                    </span>
                    <span className="text-[9px] text-[var(--text-muted)] block">Require cultivator confirmation?</span>
                  </div>
                  <input 
                    type="checkbox"
                    checked={matureContent}
                    onChange={(e) => {
                      setMatureContent(e.target.checked);
                      onTriggerToast('info', 'Seals Shifted', e.target.checked ? 'Scroll mature filter activated.' : 'Scroll mature filter deactivated.');
                    }}
                    className="w-4 h-4 text-[var(--accent-purple)] bg-zinc-950 rounded border-zinc-800 focus:ring-0 cursor-pointer"
                  />
                </div>

                {/* Warning Checklist */}
                {matureContent && (
                  <div className="p-3 bg-purple-950/15 border border-[var(--accent-purple)]/20 rounded-xl space-y-2 text-[11px]">
                    <span className="font-bold text-[var(--accent-gold)] uppercase font-mono text-[9px] tracking-wider block">Select Warning Labels</span>
                    <div className="grid grid-cols-2 gap-2 text-zinc-400">
                      {['Violence', 'Gore/Blood', 'Profanity', 'Sexual Themes'].map((lbl) => {
                        const isChecked = warningLabels.includes(lbl);
                        return (
                          <label key={lbl} className="flex items-center gap-1.5 cursor-pointer hover:text-white">
                            <input 
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                if (isChecked) {
                                  setWarningLabels(prev => prev.filter(w => w !== lbl));
                                } else {
                                  setWarningLabels(prev => [...prev, lbl]);
                                }
                              }}
                              className="w-3 h-3 bg-zinc-950 border-zinc-800 rounded focus:ring-0 cursor-pointer"
                            />
                            <span>{lbl}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Adjust word target */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Chamber Target (Words)</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      value={targetWordCount}
                      onChange={(e) => setTargetWordCount(Math.max(500, parseInt(e.target.value) || 2000))}
                      className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg p-2 text-xs text-[var(--text-primary)] font-mono"
                    />
                    <span className="text-[10px] text-zinc-500 font-mono">words</span>
                  </div>
                </div>

                {/* Advanced actions */}
                <div className="pt-2 border-t border-zinc-800/40">
                  <button 
                    onClick={handleDuplicateChapter}
                    className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-primary)] rounded-xl font-bold transition-all border border-zinc-700/50 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                    Duplicate This Scroll
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* QUICK CHAPTER NAVIGATION SWITCHER COMPONENT */}
          <div className="p-4 bg-[var(--bg-secondary)]/40 border border-[var(--border-color)] rounded-2xl space-y-2 text-xs">
            <h4 className="font-display font-black text-xs uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-[var(--accent-purple)]" />
              Chronicle Node Switcher
            </h4>
            <p className="text-[9px] text-[var(--text-secondary)] leading-relaxed">
              Instantly hop between sibling chapter scrolls of this novel without stepping out of the writer sanctuary.
            </p>

            <div className="space-y-1.5 pt-1.5 max-h-[140px] overflow-y-auto pr-1">
              {novelChapters.map((ch) => {
                const isSelected = ch.id === currentChapter.id;
                return (
                  <div 
                    key={ch.id}
                    onClick={() => {
                      if (hasChangesRef.current) {
                        const leave = window.confirm("You have unsaved text modifications. Skip to next scroll anyway?");
                        if (!leave) return;
                      }
                      setActiveEditingChapterId(ch.id);
                    }}
                    className={`p-2 rounded-lg cursor-pointer transition-all flex items-center justify-between border ${
                      isSelected 
                        ? 'bg-[var(--accent-purple)]/10 border-[var(--accent-purple)]/55 text-white font-bold' 
                        : 'bg-[var(--bg-primary)]/50 border-[var(--border-color)] hover:border-zinc-700 text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="truncate max-w-[140px] text-[11px]">{ch.title}</span>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-[8px] font-mono bg-zinc-800 px-1 py-0.5 rounded text-zinc-500">{ch.wordCount} w</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${ch.status === 'Published' ? 'bg-emerald-400' : 'bg-purple-400'}`}></span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* FULL READER VIEW SIMULATOR MODAL PREVIEW */}
      <AnimatePresence>
        {showPreview && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 z-50 overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-4xl w-full p-6 space-y-6 flex flex-col max-h-[90vh]"
            >
              
              {/* Preview upper controls */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-zinc-800 gap-4">
                <div>
                  <h4 className="font-display font-black text-sm text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[var(--accent-purple)]" />
                    Telepathic Reader Previewer
                  </h4>
                  <p className="text-[10px] text-zinc-500 mt-1">Audit the spatial visual layout exactly as the disciples of the mortal domains see it.</p>
                </div>

                {/* Device viewport switchers */}
                <div className="flex items-center gap-3">
                  <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-[10px] font-bold">
                    <button 
                      onClick={() => setPreviewDevice('desktop')}
                      className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${previewDevice === 'desktop' ? 'bg-amber-500/20 text-[var(--accent-gold)]' : 'text-zinc-500 hover:text-white'}`}
                    >
                      <Laptop className="w-3 h-3" /> Desktop
                    </button>
                    <button 
                      onClick={() => setPreviewDevice('mobile')}
                      className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${previewDevice === 'mobile' ? 'bg-amber-500/20 text-[var(--accent-gold)]' : 'text-zinc-500 hover:text-white'}`}
                    >
                      <Smartphone className="w-3 h-3" /> Mobile
                    </button>
                  </div>

                  <button 
                    onClick={() => setShowPreview(false)}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Reader Theme and Font Size Adjusters */}
              <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">Reader Theme:</span>
                  <div className="flex gap-1.5">
                    {[
                      { id: 'cosmic', name: 'Cosmic Slates', bg: 'bg-zinc-950 text-slate-100 border border-zinc-800' },
                      { id: 'parchment', name: 'Ancient Parchment', bg: 'bg-[#f4ebd0] text-zinc-900 border border-amber-900/20' },
                      { id: 'midnight', name: 'Sovereign Abyss', bg: 'bg-black text-stone-200 border border-stone-900' },
                      { id: 'royal', name: 'Lotus Purple', bg: 'bg-purple-950 text-amber-100 border border-amber-500/20' }
                    ].map((th) => (
                      <button
                        key={th.id}
                        onClick={() => setPreviewTheme(th.id as any)}
                        className={`px-2.5 py-1 text-[9px] rounded-lg font-bold border ${th.bg} ${previewTheme === th.id ? 'ring-2 ring-amber-500/40 scale-105' : 'opacity-70 hover:opacity-100'}`}
                      >
                        {th.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
                  <span>Font:</span>
                  <button onClick={() => setPreviewFontSize(Math.max(12, previewFontSize - 2))} className="px-2 py-1 bg-zinc-800 rounded text-white">-</button>
                  <span className="text-white text-xs">{previewFontSize}px</span>
                  <button onClick={() => setPreviewFontSize(Math.min(24, previewFontSize + 2))} className="px-2 py-1 bg-zinc-800 rounded text-white">+</button>
                </div>
              </div>

              {/* LIVE VIEWPORT CANVAS AREA */}
              <div className="flex-1 overflow-y-auto flex justify-center bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                <div 
                  className={`transition-all duration-300 rounded-xl p-6 overflow-y-auto max-h-[50vh] ${
                    previewDevice === 'mobile' 
                      ? 'w-[360px] border-4 border-zinc-800 shadow-xl relative ring-8 ring-zinc-900' 
                      : 'w-full max-w-2xl'
                  } ${
                    previewTheme === 'cosmic' ? 'bg-zinc-950 text-slate-200 font-sans' :
                    previewTheme === 'parchment' ? 'bg-[#fdfbf7] text-[#2c2415] font-serif border border-[#f0e6d2]' :
                    previewTheme === 'midnight' ? 'bg-black text-stone-300 font-sans' :
                    'bg-gradient-to-b from-purple-950 to-slate-950 text-amber-100/90 font-serif'
                  }`}
                  style={{ fontSize: `${previewFontSize}px` }}
                >
                  
                  {/* Title of chapter in reader mode */}
                  <div className="space-y-2 pb-6 border-b border-dashed border-current/20 text-center">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent-gold)]">
                      Chapter {currentChapter.number}
                    </span>
                    <h1 className="font-display font-black tracking-tight leading-tight text-xl sm:text-2xl">
                      {title}
                    </h1>
                    <p className="text-[10px] font-mono opacity-60">
                      Published by {currentChapter.novelId === 'nov-1' ? 'Grandmaster Void' : 'Divine Scribe'} • {textStats.wordCount} words
                    </p>
                  </div>

                  {/* Body Text */}
                  <div className="pt-6 space-y-4 leading-relaxed whitespace-pre-wrap text-justify">
                    {content || (
                      <em className="opacity-50 block text-center py-10 font-mono text-xs">
                        This scripture scroll body is vacant. Feed spiritual ink to begin channeling.
                      </em>
                    )}
                  </div>

                  {/* Scene Break / End of scroll indicator */}
                  <div className="py-10 text-center space-y-3">
                    <span className="text-sm tracking-widest opacity-40 font-bold block">✦ ✦ ✦</span>
                    <span className="text-[10px] font-mono uppercase tracking-wider opacity-50 block">End of Scroll Node</span>
                  </div>

                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-zinc-800 text-xs">
                <button 
                  onClick={() => setShowPreview(false)}
                  className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-bold cursor-pointer"
                >
                  Return to Sanctuary
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
