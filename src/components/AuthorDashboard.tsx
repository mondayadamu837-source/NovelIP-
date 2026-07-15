import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, BookOpen, Compass, Heart, Clock, Flame, Trophy, Library, 
  FolderPlus, Bell, Search, Share2, History, User, Folder, Plus, 
  Trash2, CheckCircle, Calendar, ChevronRight, TrendingUp, Star, 
  MessageSquare, Check, Activity, Grid, LogOut, Filter, ArrowUpRight, 
  ShieldAlert, BookMarked, Award, Coins, Eye, Layers, Settings, ChevronDown, CheckSquare,
  Edit, Feather, PenTool, LayoutDashboard, Database, HelpCircle, ArrowUp, ArrowDown,
  Shield, ChevronLeft, Save, RefreshCw, Send, Lock
} from 'lucide-react';

import AuthorWorldBuilding, { 
  CharacterItem, LocationItem, FactionItem, PowerRealmItem, GlossaryItem, RelationshipItem 
} from './AuthorWorldBuilding';
import AuthorAnalytics from './AuthorAnalytics';
import AuthorNovelManagement, { NovelItem, ChapterItem } from './AuthorNovelManagement';
import AuthorChapterEditor from './AuthorChapterEditor';
import SovereignErrorBoundary from './SovereignErrorBoundary';

interface AuthorDashboardProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

interface ReaderComment {
  id: string;
  novelTitle: string;
  chapterNum: number;
  user: string;
  rating: number;
  text: string;
  time: string;
  replies: { author: string; text: string; time: string }[];
}

export default function AuthorDashboard({ onTriggerToast }: AuthorDashboardProps) {
  // Profiles: Celestial Divine Scribe vs New Mortal Aspirant
  const [activeProfileType, setActiveProfileType] = useState<'scribe' | 'aspirant'>('scribe');

  // Interactive profile stats
  const [profileName, setProfileName] = useState("Grandmaster Void");
  const [streakCount, setStreakCount] = useState(21);
  const [dailyWordsWritten, setDailyWordsWritten] = useState(3200);
  const dailyTarget = 5000;

  // Active Tab: Overview, Chapter Writing, World Building, Analytics & Income, Engagement
  const [activeTab, setActiveTab] = useState<'overview' | 'editor' | 'world' | 'analytics' | 'comments'>('overview');

  // Novel Data state
  const [novels, setNovels] = useState<NovelItem[]>([
    {
      id: 'nov-1',
      title: 'A Sage Rising from the Mud',
      subtitle: 'Sovereignty of the Mud Cauldron',
      author: 'Grandmaster Void',
      category: 'Xianxia',
      rating: 4.9,
      wordCount: '840k',
      chaptersCount: 342,
      views: '1.2M',
      uniqueReaders: '24.2k',
      followers: 12800,
      bookmarks: 8400,
      commentsCount: 1420,
      readingProgressAvg: '74%',
      conversionRate: '18.4%',
      synopsis: 'Born with a severed meridian in the lowest mortal realm, Lu Chen stumbles upon an ancient bronze cauldron that refines spiritual mud into Sovereign Pills...',
      description: 'Lu Chen was just a lowly herb-gathering disciple of the Outer Summit with a completely severed dantian meridian block. When the Heavenly Tribulation descended, he stumbled upon a rusted cauldron that would redefine alchemical history throughout the primary cultivator sectors.',
      coverImage: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
      tags: ['Reincarnation', 'Alchemy', 'Sect Wars', 'Overpowered'],
      tier: 'Legendary',
      status: 'Published',
      visibility: 'Public',
      matureContent: false,
      targetAudience: 'Teens',
      contentRating: 'PG-13',
      seriesName: 'The Mud Cauldron Sage',
      language: 'Eastern Original',
      translationStatus: 'Original text',
      regionRestrictions: ['Mortal Continents'],
      warningLabels: ['Violence'],
      readersCount: 42100
    },
    {
      id: 'nov-2',
      title: 'Path of the Celestial Alchemist',
      subtitle: 'Burning the Herbal Souls',
      author: 'Grandmaster Void',
      category: 'Xianxia',
      rating: 4.6,
      wordCount: '320k',
      chaptersCount: 124,
      views: '180K',
      uniqueReaders: '5.2k',
      followers: 2400,
      bookmarks: 1800,
      commentsCount: 340,
      readingProgressAvg: '62%',
      conversionRate: '12.8%',
      synopsis: 'Fleeing his destroyed clan, a young alchemist finds a sentient celestial furnace that demands rare herbal souls to produce legendary grade medicinal pills.',
      description: 'After the destruction of the Mount Jade Alchemist Clan, Lin Wu took the ancestral furnace artifact and fled into the Demonic Swamps. Little did his enemies know, the furnace possessed a sleeping celestial spirit requiring soul herbs to forge sovereign-level Qi cores.',
      coverImage: 'bg-gradient-to-br from-amber-950 via-amber-900 to-stone-900',
      tags: ['Alchemy', 'Fallen Clan', 'Vengeance'],
      tier: 'Rare',
      status: 'Published',
      visibility: 'Public',
      matureContent: false,
      targetAudience: 'Young Adults',
      contentRating: 'PG-13',
      seriesName: 'Path of the Celestial',
      language: 'English Translated',
      translationStatus: 'Translated English',
      regionRestrictions: ['Heavenly Immortal Domain'],
      warningLabels: ['Violence', 'Gore/Blood'],
      readersCount: 8400
    },
    {
      id: 'nov-3',
      title: 'Swords of the Seven Tribulations',
      subtitle: 'The blind disciple of Mount Kunlun',
      author: 'Grandmaster Void',
      category: 'Xuanhuan',
      rating: 4.2,
      wordCount: '42k',
      chaptersCount: 14,
      views: '12K',
      uniqueReaders: '450',
      followers: 120,
      bookmarks: 84,
      commentsCount: 12,
      readingProgressAvg: '91%',
      conversionRate: '8.4%',
      synopsis: 'Deep in the icy caverns of Mount Kunlun, a blind disciple decodes seven forbidden sword techniques that command thunderstorms.',
      description: 'Forfeiting his vision to obtain the ultimate comprehension of the sword meridian, Han Jin spends ten long winters in Mount Kunlun\'s frozen purgatory, decoding ancient lightning formations.',
      coverImage: 'bg-gradient-to-br from-indigo-950 via-slate-800 to-violet-950',
      tags: ['Swordplay', 'Revenge', 'System'],
      tier: 'Epic',
      status: 'Draft',
      visibility: 'Private',
      matureContent: true,
      targetAudience: 'Adults',
      contentRating: 'R',
      seriesName: 'The Blind Swordmaster',
      language: 'Eastern Original',
      translationStatus: 'Original text',
      regionRestrictions: ['Mortal Continents', 'Abyssal Demonic Realm'],
      warningLabels: ['Violence', 'Gore/Blood', 'Profanity'],
      readersCount: 450
    },
    {
      id: 'nov-4',
      title: 'Channelling the Quantum meridian',
      subtitle: 'Cyberpunk Qi Cultivation',
      author: 'Grandmaster Void',
      category: 'Sci-Fi Cultivation',
      rating: 4.8,
      wordCount: '15k',
      chaptersCount: 4,
      views: '8K',
      uniqueReaders: '120',
      followers: 80,
      bookmarks: 40,
      commentsCount: 6,
      readingProgressAvg: '80%',
      conversionRate: '5.2%',
      synopsis: 'In the year 3042, cyber-enhanced meridians bypass standard Qi gathering locks. Lu Chen injects liquid nuclear fluid into his dantian.',
      description: 'Fusing nanotech carbon filters with pure spiritual elements, a rogue decker overrides the corporate Qi locks to inject reactor fluid directly into his physical dantian center.',
      coverImage: 'bg-gradient-to-br from-slate-950 via-zinc-900 to-indigo-950',
      tags: ['Cyberpunk', 'Nanotech', 'System'],
      tier: 'Epic',
      status: 'Scheduled',
      visibility: 'Unlisted',
      matureContent: false,
      targetAudience: 'Young Adults',
      contentRating: 'PG-13',
      seriesName: 'The Quantum Cultivator',
      language: 'Eastern Original',
      translationStatus: 'Original text',
      regionRestrictions: ['Mortal Continents'],
      warningLabels: ['Violence'],
      readersCount: 120
    }
  ]);

  const [selectedNovelId, setSelectedNovelId] = useState<string>('nov-1');

  // Chapters Data state
  const [chapters, setChapters] = useState<ChapterItem[]>([
    {
      id: 'ch-342',
      novelId: 'nov-1',
      number: 342,
      title: 'The Bronze Cauldron Awakens',
      content: 'Lu Chen stared at the massive bronze vessel resting within the mud cave. His severed meridians throbbed with a burning, ancient pain. "Is this my destiny?" he muttered. Suddenly, a flicker of golden light erupted from the cauldron floor, transforming the low-grade silt into a glowing, sovereign-grade elixir.',
      status: 'Published',
      wordCount: 2420
    },
    {
      id: 'ch-343',
      novelId: 'nov-1',
      number: 343,
      title: 'Refining Spiritual Mud into Pills',
      content: 'The elders of the Divine Cauldron Sect laughed at Lu Chens request. "A trash disciple with destroyed roots desires to refine medicinal herbs?" they sneered. Lu Chen remained silent, secretly feeding spiritual mud into his soul cauldron. Within minutes, a blinding aura burst forth, silencing the entire grand pagoda.',
      status: 'Published',
      wordCount: 2650
    },
    {
      id: 'ch-344',
      novelId: 'nov-1',
      number: 344,
      title: 'The Severed Meridian Shatters',
      content: 'With the sovereign elixir fully digested, the primary meridian barriers within his spine began to fragment. Steam rose from his shoulders. Lu Chen grit his teeth, holding back a roar of spiritual agony. The seal had shattered. Power like a violent sea flooded his channels.',
      status: 'Draft',
      wordCount: 1840
    },
    {
      id: 'ch-345',
      novelId: 'nov-1',
      number: 345,
      title: 'Master Lu Triggers the Lightning',
      content: 'Clouds blacker than coal gathered over the Mount Kunlun peaks. Lightning dragons danced in the upper stratosphere. Lu Chen stepped out of his cave, cauldron held high. "Let the Heavenly Tribulation descend!" he roared to the sky.',
      status: 'Scheduled',
      scheduledTime: '2026-07-15 18:00 (Aura Hour)',
      wordCount: 3120
    }
  ]);

  // Worldbuilding initial states
  const [characters, setCharacters] = useState<CharacterItem[]>([
    { id: '1', name: 'Master Lu Chen', realm: 'Soul Sea Stage VIII', faction: 'Divine Cauldron Sect', role: 'Protagonist', bio: 'Born with severed spiritual meridians, Lu Chen uses an ancient bronze cauldron to refine divine elixirs and shatter mortal boundaries.', equipment: 'Heaven-Sunder Cauldron' },
    { id: '2', name: 'Alchemist Master Lu', realm: 'Dao-King Stage I', faction: 'Divine Cauldron Sect', role: 'Mentor', bio: 'The chief alchemist of the outer summit, initially skeptical of Lu Chen but becomes a primary protector.', equipment: 'Ancient Dragon Furnace' },
    { id: '3', name: 'Sect Master Yun', realm: 'Grandmaster Stage IV', faction: 'Heavenly Sword Summit', role: 'Supporting', bio: 'The cold sword sovereign of the upper realms who seeks a strategic dual-cultivation union.', equipment: 'Frost-Byte Sword' }
  ]);

  const [locations, setLocations] = useState<LocationItem[]>([
    { id: '1', name: 'Divine Cauldron Pagoda', density: 'Grade 9 Divine Spirit Cave', owner: 'Divine Cauldron Sect', treasures: 'Primordial Cauldron Root', description: 'A massive black stone pagoda vibrating with high-grade spiritual incense and dense earth-vein Qi.' },
    { id: '2', name: 'Mount Kunlun Icy Peaks', density: 'Grade 7 Cold Meridian Land', owner: 'Heavenly Sword Summit', treasures: 'Glacial Lotus Blossom', description: 'A freezing, dangerous mountain peak where frost energy is ideal for dual-cultivation tempering.' }
  ]);

  const [factions, setFactions] = useState<FactionItem[]>([
    { id: '1', name: 'Divine Cauldron Sect', patriarch: 'Elder Lu Dong', foundation: 'Ancient Cauldron Lineage', memberCount: 14200, techniques: 'Sovereign Pill Ascension Code' },
    { id: '2', name: 'Heavenly Sword Summit', patriarch: 'Sect Master Yun', foundation: 'Primordial Sword Lineage', memberCount: 8900, techniques: 'Nine Heavens Thunderous Slash' }
  ]);

  const [powerRealms, setPowerRealms] = useState<PowerRealmItem[]>([
    { id: '1', name: 'Spiritual Breath Realm', description: 'Opening the meridians to gather environmental Qi into the flesh.', requirements: 'Pure intent and standard meditation', danger: 'Mild' },
    { id: '2', name: 'Soul Sea Stage', description: 'Condensing spiritual ocean waves within the dantian focus zone.', requirements: 'Consuming high-grade Qi-elixir', danger: 'Moderate' },
    { id: '3', name: 'Heavenly Tribulation Level', description: 'Facing nine cosmic lightning strikes to shed mortal flesh.', requirements: 'Sovereign-grade dantian and unbreakable soul armor', danger: 'Tribulation' }
  ]);

  const [glossary, setGlossary] = useState<GlossaryItem[]>([
    { id: '1', term: 'Dantian', definition: 'The physical center of gravity where gathered spiritual energy is forged and condensed.' },
    { id: '2', term: 'Heart-Demon', definition: 'Mental corruption and doubts that materialize during heavy breakthroughs, threatening body explosion.' }
  ]);

  const [relationships, setRelationships] = useState<RelationshipItem[]>([
    { id: '1', source: 'Master Lu Chen', target: 'Alchemist Master Lu', type: 'Master-Disciple' },
    { id: '2', source: 'Master Lu Chen', target: 'Sect Master Yun', type: 'Dao Companions' }
  ]);

  // Engagement data state
  const [comments, setComments] = useState<ReaderComment[]>([
    {
      id: 'c-1',
      novelTitle: 'A Sage Rising from the Mud',
      chapterNum: 342,
      user: 'Vanguard_Daoist_Lady',
      rating: 5,
      text: 'Master Void, the description of the bronze cauldron awakening sent absolute shivers down my meridians! Unbelievably high-quality writing.',
      time: '2 hours ago',
      replies: []
    },
    {
      id: 'c-2',
      novelTitle: 'A Sage Rising from the Mud',
      chapterNum: 343,
      user: 'Alchemist_Lu_Fan',
      rating: 4,
      text: 'Is Master Lu Chen going to confront the outer peak elders in the next scroll? They deserve to be struck by lightning!',
      time: '4 hours ago',
      replies: [
        { author: 'Grandmaster Void', text: 'Patience, junior. The heavenly lightning is gathering, and their meridians will not survive.', time: '2 hours ago' }
      ]
    },
    {
      id: 'c-3',
      novelTitle: 'Path of the Celestial Alchemist',
      chapterNum: 124,
      user: 'Dao_Companion_Finder',
      rating: 5,
      text: 'Fascinating alchemy mechanics. The way you balanced spiritual fire temperature is very realistic.',
      time: 'Yesterday',
      replies: []
    }
  ]);

  // Active novel computed reference
  const selectedNovel = useMemo(() => {
    return novels.find(n => n.id === selectedNovelId) || novels[0];
  }, [novels, selectedNovelId]);

  // Editor states
  const [activeEditingChapterId, setActiveEditingChapterId] = useState<string | null>(null);
  const [editorTitle, setEditorTitle] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [editorStatus, setEditorStatus] = useState<'Draft' | 'Published' | 'Scheduled'>('Draft');
  const [editorScheduledTime, setEditorScheduledTime] = useState('2026-07-15 18:00 (Aura Hour)');
  const [autosaveStatus, setAutosaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle');
  const [focusMode, setFocusMode] = useState(false);

  // Simulated Autosave loop
  useEffect(() => {
    if (activeEditingChapterId && (editorTitle || editorContent)) {
      setAutosaveStatus('saving');
      const timer = setTimeout(() => {
        setAutosaveStatus('saved');
        // Update local chapter state silently
        setChapters(prev => prev.map(ch => {
          if (ch.id === activeEditingChapterId) {
            return {
              ...ch,
              title: editorTitle,
              content: editorContent,
              wordCount: editorContent.trim() ? editorContent.trim().split(/\s+/).length : 0
            };
          }
          return ch;
        }));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [editorTitle, editorContent, activeEditingChapterId]);

  // Modals state (delegated to AuthorNovelManagement)

  // Comment Reply Form State
  const [replyTextMap, setReplyTextMap] = useState<{ [commentId: string]: string }>({});

  // Compile active data based on Profile switch
  const activeNovels = useMemo(() => {
    if (activeProfileType === 'aspirant') {
      return []; // empty onboarding simulation
    }
    return novels;
  }, [activeProfileType, novels]);

  const activeStats = useMemo(() => {
    if (activeProfileType === 'aspirant') {
      return {
        totalNovels: 0,
        totalChapters: 0,
        totalReaders: 0,
        totalEarnings: "$0.00"
      };
    }
    // calculate sum
    const totalChapters = chapters.length;
    return {
      totalNovels: novels.length,
      totalChapters: totalChapters + 480, // adding simulated past works count
      totalReaders: 50740,
      totalEarnings: "$4,850.50"
    };
  }, [activeProfileType, novels, chapters]);

  // Novel management handlers are delegated to AuthorNovelManagement

  // Initiate Edit Chapter in Writer Panel
  const handleLoadChapterInEditor = (chapter: ChapterItem) => {
    setActiveEditingChapterId(chapter.id);
    setEditorTitle(chapter.title);
    setEditorContent(chapter.content);
    setEditorStatus(chapter.status as any);
    setActiveTab('editor');
    onTriggerToast('info', 'Voice Node Communed', `Commencing edit focus on "${chapter.title}".`);
  };

  const handleCreateNewChapter = () => {
    const nextChapterNum = chapters.filter(c => c.novelId === selectedNovelId).length + 1;
    const newCh: ChapterItem = {
      id: `ch-${Date.now()}`,
      novelId: selectedNovelId,
      number: nextChapterNum,
      title: `Chapter ${nextChapterNum}: Title Uncodified`,
      content: '',
      status: 'Draft',
      wordCount: 0
    };
    setChapters(prev => [...prev, newCh]);
    handleLoadChapterInEditor(newCh);
    onTriggerToast('success', 'Spiritual Node Appended', `Chapter ${nextChapterNum} created. Opening distraction-free editor.`);
  };

  // Move Chapter sequence up / down
  const moveChapterSequence = (idx: number, direction: 'up' | 'down') => {
    const novelChs = chapters.filter(c => c.novelId === selectedNovelId);
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === novelChs.length - 1) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const currentCh = novelChs[idx];
    const swapCh = novelChs[targetIdx];

    // Swapping chapter numbers
    const updatedChs = chapters.map(ch => {
      if (ch.id === currentCh.id) return { ...ch, number: swapCh.number };
      if (ch.id === swapCh.id) return { ...ch, number: currentCh.number };
      return ch;
    });

    // Re-sort state
    setChapters(updatedChs.sort((a, b) => a.number - b.number));
    onTriggerToast('success', 'Chronicle Order Aligned', `Chapter sequence swap complete.`);
  };

  // Trigger simulated 1,500-word Qi channeling productivity boost
  const triggerQiChannelingSession = () => {
    const wordGain = Math.floor(Math.random() * 500) + 1200;
    setDailyWordsWritten(prev => Math.min(dailyTarget, prev + wordGain));
    setStreakCount(prev => prev + 1);
    
    if (activeEditingChapterId) {
      setEditorContent(prev => prev + `\n\nSuddenly, the ancient master spoke inside his mind. "A true cultivator gathers the celestial winds without fear." Lu Chen felt the profound Qi flowing through his veins, aligning his spiritual meridians as his soul power increased tenfold.`);
    }

    onTriggerToast('gold', 'Spiritual Meridan Flow Activated', `You channelled the Heavenly Qi! +${wordGain} words added to your daily drafting progress.`);
  };

  // Post Comment Reply
  const handlePostReply = (commentId: string) => {
    const text = replyTextMap[commentId];
    if (!text || !text.trim()) return;

    setComments(prev => prev.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          replies: [...c.replies, { author: profileName, text, time: 'Just now' }]
        };
      }
      return c;
    }));

    setReplyTextMap(prev => ({ ...prev, [commentId]: '' }));
    onTriggerToast('success', 'Telepathic Decree Cast', 'Your author voice reply has been sent straight to the reader\'s consciousness.');
  };

  return (
    <div className="space-y-8 text-[var(--text-primary)]" id="author-dashboard-root">
      
      {/* 1. UPPER EXPERIMENTATION MODE SWITCHER */}
      <div className="p-4 bg-[var(--bg-primary)] border border-purple-500/10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)] animate-pulse"></div>
          <div>
            <span className="text-[10px] font-mono text-[var(--accent-gold)] font-bold tracking-widest block">AUTHOR QI SIMULATOR</span>
            <span className="text-xs text-[var(--text-secondary)]">Seamlessly toggle dashboard profiles to test rich multi-draft layouts vs mortal newcomer empty state onboarding.</span>
          </div>
        </div>
        
        <div className="flex bg-[var(--bg-secondary)] p-1 rounded-full border border-[var(--border-color)] text-xs font-semibold">
          <button 
            onClick={() => {
              setActiveProfileType('scribe');
              setProfileName("Grandmaster Void");
              onTriggerToast('gold', 'Divine Scribe Aura Activated', 'Summoning grand scripture drafts, world books, and financial earnings scales.');
            }}
            className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              activeProfileType === 'scribe' 
                ? 'bg-[var(--accent-purple)] text-white shadow-xs' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Divine Scribe (Active Drafts)
          </button>
          
          <button 
            onClick={() => {
              setActiveProfileType('aspirant');
              setProfileName("Mortal Chen");
              setActiveTab('overview');
              onTriggerToast('warning', 'Aura Reduced to Dust', 'Entering empty state onboarding checklist mode for newcomer mortals.');
            }}
            className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              activeProfileType === 'aspirant' 
                ? 'bg-amber-500/20 text-amber-300 shadow-xs border border-amber-500/30' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Mortal Aspirant (Empty State)
          </button>
        </div>
      </div>

      {/* 2. AUTHOR WELCOME HEADER */}
      <div className="relative rounded-2xl overflow-hidden border border-[var(--border-color)] bg-gradient-to-r from-purple-950/25 via-slate-900 to-amber-950/20 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--accent-purple)]/5 via-transparent to-transparent"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[var(--accent-purple)]/40 to-[var(--accent-gold)]/40 border border-[var(--accent-gold)]/30 flex items-center justify-center text-3xl shadow-lg relative group">
            <span>{activeProfileType === 'scribe' ? '🖋️' : '🥚'}</span>
            <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-[var(--accent-gold)] text-black font-mono text-[8px] font-black rounded-sm tracking-wide">
              {activeProfileType === 'scribe' ? 'SOVEREIGN' : 'MORTAL'}
            </div>
          </div>
          
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display font-black text-xl tracking-tight text-[var(--text-primary)]">
                Greetings, Scribe {profileName}!
              </h2>
              <span className="px-2 py-0.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[9px] font-mono font-bold rounded-full uppercase tracking-wider">
                {activeProfileType === 'scribe' ? 'Sovereign Scribe Tier III' : 'Unbound Mortal Writer'}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-lg leading-relaxed">
              {activeProfileType === 'scribe' 
                ? "Your spiritual aura is highly aligned. The central ledger shows active chapter resonance across all cultivation realms." 
                : "Initiate your spiritual scribe career. Forge your first scripture and channel Qi into bone-tempering draft chapters."}
            </p>
          </div>
        </div>

        {/* Total stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10 w-full md:w-auto self-stretch md:self-auto justify-between">
          <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl text-center">
            <span className="text-[9px] text-[var(--text-muted)] uppercase block tracking-wider font-mono">My Scriptures</span>
            <span className="font-display font-black text-sm text-[var(--text-primary)]">{activeStats.totalNovels} Scrolls</span>
          </div>

          <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl text-center">
            <span className="text-[9px] text-[var(--text-muted)] uppercase block tracking-wider font-mono">Total Chapters</span>
            <span className="font-display font-black text-sm text-[var(--text-primary)]">{activeStats.totalChapters} Chs</span>
          </div>

          <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl text-center">
            <span className="text-[9px] text-[var(--text-muted)] uppercase block tracking-wider font-mono">Core Readers</span>
            <span className="font-display font-black text-sm text-[var(--text-primary)]">{(activeStats.totalReaders).toLocaleString()}</span>
          </div>

          <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl text-center">
            <span className="text-[9px] text-[var(--text-muted)] uppercase block tracking-wider font-mono">Aura Vault</span>
            <span className="font-display font-black text-sm text-emerald-400">{activeStats.totalEarnings}</span>
          </div>
        </div>
      </div>

      {/* 3. MAIN NAVIGATION TABS */}
      <div className="flex bg-[var(--bg-secondary)] p-1 rounded-full border border-[var(--border-color)] text-xs font-bold w-full overflow-x-auto whitespace-nowrap scrollbar-none">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 transition-all ${activeTab === 'overview' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-white'}`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Scriptures overview
        </button>
        
        {activeProfileType === 'scribe' && (
          <>
            <button 
              onClick={() => {
                if (!activeEditingChapterId) {
                  // load first draft by default
                  const firstDraft = chapters.find(c => c.novelId === selectedNovelId);
                  if (firstDraft) {
                    handleLoadChapterInEditor(firstDraft);
                  } else {
                    handleCreateNewChapter();
                  }
                } else {
                  setActiveTab('editor');
                }
              }}
              className={`px-4 py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 transition-all ${activeTab === 'editor' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-white'}`}
            >
              <Feather className="w-4 h-4" />
              Zen Writing Temple
            </button>
            <button 
              onClick={() => setActiveTab('world')}
              className={`px-4 py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 transition-all ${activeTab === 'world' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-white'}`}
            >
              <Database className="w-4 h-4" />
              Story Bible ({characters.length + locations.length})
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 transition-all ${activeTab === 'analytics' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-white'}`}
            >
              <TrendingUp className="w-4 h-4" />
              Aura Income Analytics
            </button>
            <button 
              onClick={() => setActiveTab('comments')}
              className={`px-4 py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 transition-all ${activeTab === 'comments' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-white'}`}
            >
              <MessageSquare className="w-4 h-4" />
              Reader Communes ({comments.length})
            </button>
          </>
        )}
      </div>

      {/* 4. ACTIVE TAB CONTENT BODY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT/CENTER PRIMARY BLOCK (SPAN 2) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* A. OVERVIEW TAB - FULL NOVEL MANAGEMENT SYSTEM */}
          {activeTab === 'overview' && (
            <SovereignErrorBoundary fallbackTitle="Scripture Manager Formation Fractured">
              <AuthorNovelManagement 
                novels={activeNovels}
                setNovels={setNovels}
                chapters={chapters}
                setChapters={setChapters}
                selectedNovelId={selectedNovelId}
                setSelectedNovelId={setSelectedNovelId}
                onTriggerToast={onTriggerToast}
                onLoadChapterInEditor={(ch) => {
                  handleLoadChapterInEditor(ch);
                  setActiveTab('editor');
                }}
              />
            </SovereignErrorBoundary>
          )}

          {/* B. ZEN WRITING EDITOR TEMPLE */}
          {activeTab === 'editor' && (
            <SovereignErrorBoundary fallbackTitle="Zen Scribe Matrix Severed">
              <AuthorChapterEditor 
                chapters={chapters}
                setChapters={setChapters}
                activeEditingChapterId={activeEditingChapterId}
                setActiveEditingChapterId={setActiveEditingChapterId}
                selectedNovelId={selectedNovelId}
                selectedNovelTitle={selectedNovel.title}
                onTriggerToast={onTriggerToast}
                setActiveTab={(tab: any) => setActiveTab(tab)}
                characters={characters}
                locations={locations}
                factions={factions}
                powerRealms={powerRealms}
                glossary={glossary}
                relationships={relationships}
              />
            </SovereignErrorBoundary>
          )}

          {/* C. WORLD BUILDING BIBLE (Story Bible) */}
          {activeTab === 'world' && (
            <SovereignErrorBoundary fallbackTitle="Sacred Bible Archive Dysfunctional">
              <AuthorWorldBuilding 
                characters={characters}
                setCharacters={setCharacters}
                locations={locations}
                setLocations={setLocations}
                factions={factions}
                setFactions={setFactions}
                powerRealms={powerRealms}
                setPowerRealms={setPowerRealms}
                glossary={glossary}
                setGlossary={setGlossary}
                relationships={relationships}
                setRelationships={setRelationships}
                onTriggerToast={onTriggerToast}
              />
            </SovereignErrorBoundary>
          )}

          {/* D. ANALYTICS & INCOME */}
          {activeTab === 'analytics' && (
            <SovereignErrorBoundary fallbackTitle="Celestial Abacus Disordered">
              <AuthorAnalytics onTriggerToast={onTriggerToast} />
            </SovereignErrorBoundary>
          )}

          {/* E. READER COMMENTS */}
          {activeTab === 'comments' && (
            <SovereignErrorBoundary fallbackTitle="Telepathic Bridge Severed">
              <div className="space-y-6">
                <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[var(--accent-purple)] animate-pulse" />
                  Telepathic Reader Comments Grid
                </h3>

                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="p-4 bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] rounded-xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-[var(--text-primary)]">{comment.user}</span>
                            <span className="text-[10px] font-mono text-[var(--text-muted)]">on {comment.novelTitle} (Ch. {comment.chapterNum})</span>
                          </div>
                          <div className="flex text-amber-400 mt-1">
                            {Array.from({ length: comment.rating }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] text-[var(--text-muted)] font-mono">{comment.time}</span>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{comment.text}</p>

                      {/* Nested Replies */}
                      {comment.replies.length > 0 && (
                        <div className="pl-4 border-l border-[var(--accent-purple)]/30 space-y-2 mt-2">
                          {comment.replies.map((rep, idx) => (
                            <div key={idx} className="bg-[var(--bg-primary)]/50 p-2.5 rounded-lg text-xs space-y-1">
                              <div className="flex justify-between text-[10px]">
                                <strong className="text-[var(--accent-gold)]">{rep.author} (Author)</strong>
                                <span className="text-[var(--text-muted)] font-mono">{rep.time}</span>
                              </div>
                              <p className="text-[var(--text-secondary)] leading-relaxed">{rep.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Author Reply Input field */}
                      <div className="pt-2 flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Transmit mental soundwave response directly to this reader..."
                          value={replyTextMap[comment.id] || ''}
                          onChange={(e) => setReplyTextMap(prev => ({ ...prev, [comment.id]: e.target.value }))}
                          className="flex-1 bg-[var(--bg-primary)] border border-[var(--border-color)] focus:border-[var(--accent-purple)]/50 rounded-lg px-3 py-1.5 text-xs text-[var(--text-primary)] focus:ring-0"
                        />
                        <button 
                          onClick={() => handlePostReply(comment.id)}
                          className="px-3 py-1.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple)]/80 text-white rounded-lg text-xs font-bold cursor-pointer"
                        >
                          Transmit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SovereignErrorBoundary>
          )}
        </div>

        {/* RIGHT COLUMN: PRODUCTIVITY, REMINDERS, DRAFTS OVERVIEW */}
        <div className="space-y-6">
          
          {/* 1. DAILY WRITING PRODUCTIVITY WIDGET */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[var(--accent-purple)]" />
                Dantain Energy Metrics
              </h4>
              <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[8px] font-mono font-bold rounded-sm uppercase tracking-wide">
                ACTIVE FOCUS
              </span>
            </div>

            {/* Streak count */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl flex items-center justify-center relative">
                <Flame className="w-6 h-6 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[var(--bg-primary)]"></div>
              </div>

              <div>
                <span className="text-[9px] uppercase font-mono text-[var(--text-muted)] block tracking-widest">Scribe Meridian Streak</span>
                <h5 className="font-display font-black text-sm text-[var(--text-primary)]">
                  {activeProfileType === 'scribe' ? `${streakCount} Days Active` : '0 Days (Cold Dantian)'}
                </h5>
                <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">Maintain 1,000+ words daily to activate pill-grade bonuses.</p>
              </div>
            </div>

            {/* Word count target progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-mono">
                <span>Daily Scroll Limit</span>
                <span className="font-bold text-[var(--accent-gold)]">
                  {activeProfileType === 'scribe' ? `${dailyWordsWritten} / ${dailyTarget} words` : '0 / 5,000 words'}
                </span>
              </div>
              
              <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden border border-white/5 relative">
                <div 
                  className="h-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] transition-all duration-500" 
                  style={{ width: `${activeProfileType === 'scribe' ? Math.min(100, (dailyWordsWritten/dailyTarget)*100) : 0}%` }}
                ></div>
              </div>

              {activeProfileType === 'scribe' && (
                <button 
                  onClick={triggerQiChannelingSession}
                  className="w-full py-2 bg-purple-500/15 hover:bg-purple-500/25 text-[var(--accent-purple)] border border-purple-500/30 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-center mt-2"
                >
                  ⚡ Commence Qi Channeling Session (+1,500 words)
                </button>
              )}
            </div>
          </div>

          {/* 2. SCRIPTURE QUICK DRAFTS INDEX */}
          {activeProfileType === 'scribe' && (
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
                <h4 className="font-display font-black text-xs text-[var(--text-primary)] uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[var(--accent-gold)]" />
                  Scripture Chapters Stack
                </h4>
                <button 
                  onClick={handleCreateNewChapter}
                  className="p-1 hover:bg-zinc-800 rounded-md text-[var(--accent-gold)] transition-colors cursor-pointer"
                  title="Append New Chapter"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* List Chapters of selected novel */}
              <div className="space-y-2.5">
                {chapters.filter(ch => ch.novelId === selectedNovelId).map((ch, idx) => (
                  <div 
                    key={ch.id}
                    className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)]/60 hover:border-[var(--accent-purple)]/40 rounded-xl relative group flex items-center justify-between gap-4 transition-all"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[9px] text-[var(--accent-gold)] font-bold">Ch. {ch.number}</span>
                        <h5 className="font-display font-black text-[11px] text-[var(--text-primary)] truncate">{ch.title}</h5>
                      </div>
                      <p className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5">{ch.wordCount} words • <strong className="text-purple-400 capitalize">{ch.status}</strong></p>
                    </div>

                    <div className="flex items-center gap-1">
                      {/* Move up / down buttons */}
                      <button 
                        onClick={() => moveChapterSequence(idx, 'up')}
                        disabled={idx === 0}
                        className="p-1 text-zinc-500 hover:text-white disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => moveChapterSequence(idx, 'down')}
                        disabled={idx === chapters.filter(c => c.novelId === selectedNovelId).length - 1}
                        className="p-1 text-zinc-500 hover:text-white disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      {/* Edit Chapter button */}
                      <button 
                        onClick={() => handleLoadChapterInEditor(ch)}
                        className="p-1 text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
                        title="Commence writing"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. SCRIBE REMINDERS & TO-DO CHECKS */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4">
            <h4 className="font-display font-black text-xs text-[var(--text-primary)] uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              Scribe Task Reminders
            </h4>

            <div className="space-y-3 text-xs">
              <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]/40 rounded-xl flex items-start gap-2.5">
                <input type="checkbox" defaultChecked className="mt-0.5 accent-purple-500 cursor-pointer" />
                <div>
                  <p className="font-bold text-[var(--text-primary)] line-through opacity-50">Sovereign Cauldron release</p>
                  <p className="text-[10px] text-[var(--text-muted)]">Draft and publish chapter 342 in the database stack.</p>
                </div>
              </div>

              <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]/40 rounded-xl flex items-start gap-2.5">
                <input type="checkbox" defaultChecked={activeProfileType === 'scribe'} onChange={() => {}} className="mt-0.5 accent-purple-500 cursor-pointer" />
                <div>
                  <p className="font-bold text-[var(--text-primary)]">Map Mountain location</p>
                  <p className="text-[10px] text-[var(--text-muted)]">Define geographic boundary specifications for Mount Kunlun in the Bible.</p>
                </div>
              </div>

              <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]/40 rounded-xl flex items-start gap-2.5">
                <input type="checkbox" className="mt-0.5 accent-purple-500 cursor-pointer" />
                <div>
                  <p className="font-bold text-[var(--text-primary)]">Resolve dual-cultivation comments</p>
                  <p className="text-[10px] text-[var(--text-muted)] font-mono text-purple-400">Reply to alchemist forum comments from Lady Yun.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals integrated inside AuthorNovelManagement component */}
    </div>
  );
}
