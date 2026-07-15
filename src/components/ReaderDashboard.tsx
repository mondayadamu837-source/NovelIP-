import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, BookOpen, Compass, Heart, Clock, Flame, Trophy, Library, 
  FolderPlus, Bell, Search, Share2, History, User, Folder, Plus, 
  Trash2, CheckCircle, Calendar, ChevronRight, TrendingUp, Star, 
  MessageSquare, Check, Activity, Grid, LogOut, Filter, ArrowUpRight, 
  ShieldAlert, BookMarked, Award, Coins, Eye, Layers, Settings, ChevronDown, CheckSquare
} from 'lucide-react';
import { FEATURED_NOVELS, GENRES } from '../data';
import { NovelCardMock } from '../types';
import ReaderView from './ReaderView';
import SovereignErrorBoundary from './SovereignErrorBoundary';

interface ReaderDashboardProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

// Interfaces for our interactive local state
interface ReaderProfile {
  name: string;
  rank: string;
  avatarEmoji: string;
  streak: number;
  chaptersRead: number;
  timeSpentMin: number;
  balanceCoins: number;
  preferredGenres: string[];
}

interface ReadingProgressItem {
  novelId: string;
  title: string;
  author: string;
  coverImage: string;
  lastReadChapter: number;
  lastReadChapterTitle: string;
  totalChapters: number;
  progressPercent: number;
  updatedAt: string;
}

interface CustomCollection {
  id: string;
  name: string;
  description: string;
  novels: string[]; // novel titles
}

interface ReaderNotification {
  id: string;
  title: string;
  message: string;
  type: 'chapter' | 'reply' | 'system' | 'billing';
  time: string;
  isRead: boolean;
}

interface CommunityActivity {
  id: string;
  action: string;
  novel: string;
  detail: string;
  time: string;
  iconType: 'review' | 'comment' | 'bookmark' | 'coin';
}

export default function ReaderDashboard({ onTriggerToast }: ReaderDashboardProps) {
  // Profiles: Active Binge Reader vs New Mortal Empty State
  const [activeProfileType, setActiveProfileType] = useState<'sovereign' | 'mortal'>('sovereign');

  // Reading Active Session State
  const [selectedReadingNovel, setSelectedReadingNovel] = useState<string | null>(null);
  const [activeReadingChapterId, setActiveReadingChapterId] = useState<number>(1);

  // Interactive user data for Sovereign Profile
  const [sovereignProfile, setSovereignProfile] = useState<ReaderProfile>({
    name: "Elder Lin Dong",
    rank: "Soul Sea Stage VIII",
    avatarEmoji: "🧙‍♂️",
    streak: 14,
    chaptersRead: 742,
    timeSpentMin: 4120,
    balanceCoins: 850,
    preferredGenres: ["Xianxia", "Xuanhuan", "Sci-Fi Cultivation"]
  });

  // Reading progress tracking (Sovereign Profile starts with several entries)
  const [sovereignProgress, setSovereignProgress] = useState<ReadingProgressItem[]>([
    {
      novelId: '1',
      title: 'A Sage Rising from the Mud',
      author: 'Grandmaster Void',
      coverImage: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
      lastReadChapter: 142,
      lastReadChapterTitle: 'The Bronze Cauldron Awakens',
      totalChapters: 342,
      progressPercent: 41,
      updatedAt: '3 hours ago'
    },
    {
      novelId: '2',
      title: 'Nanotech Sword Sovereign',
      author: 'Cyber Quill',
      coverImage: 'bg-gradient-to-br from-slate-900 via-zinc-800 to-indigo-950',
      lastReadChapter: 104,
      lastReadChapterTitle: 'Slaying with 10,000 Nodes',
      totalChapters: 180,
      progressPercent: 57,
      updatedAt: 'Yesterday'
    },
    {
      novelId: '5',
      title: 'Shadow Monarch of the Abyss',
      author: 'Abyssal Scribe',
      coverImage: 'bg-gradient-to-br from-violet-950 via-neutral-900 to-fuchsia-950',
      lastReadChapter: 12,
      lastReadChapterTitle: 'Boundless Shadows Merge',
      totalChapters: 480,
      progressPercent: 2,
      updatedAt: '3 days ago'
    }
  ]);

  // Bookmarks / Shelf
  const [sovereignBookmarks, setSovereignBookmarks] = useState<string[]>([
    'A Sage Rising from the Mud',
    'Nanotech Sword Sovereign',
    'My Sect is Full of Gods',
    'Shadow Monarch of the Abyss'
  ]);

  // Custom Collections
  const [collections, setCollections] = useState<CustomCollection[]>([
    {
      id: 'col-1',
      name: 'High Immortal Cultivation Scripture',
      description: 'Sovereign-grade texts focusing on alchemy and soul tempering protocols.',
      novels: ['A Sage Rising from the Mud', 'Path of the Celestial Alchemist']
    },
    {
      id: 'col-2',
      name: 'Binge-Worthy Systems',
      description: 'High-speed progression scriptures for late-night enlightenment.',
      novels: ['Nanotech Sword Sovereign', 'My Sect is Full of Gods']
    }
  ]);

  // Notifications
  const [notifications, setNotifications] = useState<ReaderNotification[]>([
    {
      id: 'not-1',
      title: 'New Scripture Scroll Released!',
      message: 'Master Grandmaster Void has published Chapter 343: "Sovereign Alchemy Pill Transformation" for A Sage Rising from the Mud.',
      type: 'chapter',
      time: '32m ago',
      isRead: false
    },
    {
      id: 'not-2',
      title: 'Alchemy Forum Replied',
      message: 'Alchemist Master Lu left a soul-message in response to your comment on Dao-Axiom 4.',
      type: 'reply',
      time: '2h ago',
      isRead: false
    },
    {
      id: 'not-3',
      title: 'Weekly Cultivation Reward',
      message: 'Your 14-day streak has granted you a bonus of 50 spiritual coins to unlock restricted chapters!',
      type: 'billing',
      time: '1d ago',
      isRead: true
    }
  ]);

  // Recent Footprint Activity
  const [activities, setActivities] = useState<CommunityActivity[]>([
    {
      id: 'act-1',
      action: 'Left a Scroll Review',
      novel: 'A Sage Rising from the Mud',
      detail: '⭐️ 5/5 - Perfect Dao progression mechanism, the Cauldron design is pristine.',
      time: '4 hours ago',
      iconType: 'review'
    },
    {
      id: 'act-2',
      action: 'Commented on Ch. 104',
      novel: 'Nanotech Sword Sovereign',
      detail: 'The integration of quantum computing and flying sword physics is unmatched.',
      time: 'Yesterday',
      iconType: 'comment'
    },
    {
      id: 'act-3',
      action: 'Unlocked Premium Chapter',
      novel: 'Shadow Monarch of the Abyss',
      detail: 'Chapter 12 unlocked with 15 digital coins.',
      time: '3 days ago',
      iconType: 'coin'
    }
  ]);

  // Interactive UI variables
  const [searchQuery, setSearchQuery] = useState('');
  const [shelfTab, setShelfTab] = useState<'reading' | 'bookmarks' | 'collections'>('reading');
  const [selectedLikedOrigin, setSelectedLikedOrigin] = useState<string>('A Sage Rising from the Mud');
  
  // Custom collection form state
  const [showForgeModal, setShowForgeModal] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [newColSelectedNovels, setNewColSelectedNovels] = useState<string[]>([]);

  // Review Form Modal
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [revNovel, setRevNovel] = useState('My Sect is Full of Gods');
  const [revContent, setRevContent] = useState('');
  const [revRating, setRevRating] = useState(5);

  // Active user data compiled based on profile toggle
  const profile = useMemo<ReaderProfile>(() => {
    if (activeProfileType === 'mortal') {
      return {
        name: "Fragile Mortal Chen",
        rank: "Mortal (Sect Aspirant)",
        avatarEmoji: "🥚",
        streak: 0,
        chaptersRead: 0,
        timeSpentMin: 0,
        balanceCoins: 0,
        preferredGenres: []
      };
    }
    return sovereignProfile;
  }, [activeProfileType, sovereignProfile]);

  const activeProgress = useMemo<ReadingProgressItem[]>(() => {
    return activeProfileType === 'mortal' ? [] : sovereignProgress;
  }, [activeProfileType, sovereignProgress]);

  const activeBookmarks = useMemo<string[]>(() => {
    return activeProfileType === 'mortal' ? [] : sovereignBookmarks;
  }, [activeProfileType, sovereignBookmarks]);

  const activeNotifications = useMemo<ReaderNotification[]>(() => {
    return activeProfileType === 'mortal' ? [] : notifications;
  }, [activeProfileType, notifications]);

  const activeActivities = useMemo<CommunityActivity[]>(() => {
    return activeProfileType === 'mortal' ? [] : activities;
  }, [activeProfileType, activities]);

  // Interactive: Resume Reading callback
  const handleResumeReading = (item: ReadingProgressItem) => {
    setSelectedReadingNovel(item.title);
    setActiveReadingChapterId(item.lastReadChapter);
    onTriggerToast('gold', 'Scroll Portal Opening', `Opening "${item.title}" at Chapter ${item.lastReadChapter}.`);
  };

  const handleCloseReader = () => {
    if (selectedReadingNovel) {
      const saved = localStorage.getItem(`reader_last_chapter_${selectedReadingNovel}`);
      if (saved) {
        const lastCh = parseInt(saved, 10);
        
        // Update sovereignProgress in state
        setSovereignProgress(prev => prev.map(p => {
          if (p.title === selectedReadingNovel) {
            const nextPercent = Math.min(100, Math.floor((lastCh / p.totalChapters) * 100));
            return {
              ...p,
              lastReadChapter: lastCh,
              progressPercent: nextPercent,
              updatedAt: 'Just now'
            };
          }
          return p;
        }));
      }
    }
    setSelectedReadingNovel(null);
  };

  // Interactive: Bookmark / Heart Toggle
  const handleToggleBookmark = (title: string) => {
    if (activeProfileType === 'mortal') {
      onTriggerToast('warning', 'Action Forbidden', 'Mortal souls must first establish cosmic anchor in the upper tabs!');
      return;
    }

    if (sovereignBookmarks.includes(title)) {
      setSovereignBookmarks(prev => prev.filter(t => t !== title));
      onTriggerToast('info', 'Bookmark Extracted', `"${title}" has been removed from your scripture shelf.`);
    } else {
      setSovereignBookmarks(prev => [...prev, title]);
      onTriggerToast('success', 'Bookmark Bound', `"${title}" is now secured in your private study.`);
    }
  };

  // Interactive: Create custom collection
  const handleForgeCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) {
      onTriggerToast('error', 'Forge Failed', 'You must specify a sacred title for your collection scroll.');
      return;
    }

    const newCol: CustomCollection = {
      id: `col-${Date.now()}`,
      name: newColName,
      description: newColDesc || 'A customized collection of mortal-ascending scriptures.',
      novels: newColSelectedNovels
    };

    setCollections(prev => [...prev, newCol]);
    setNewColName('');
    setNewColDesc('');
    setNewColSelectedNovels([]);
    setShowForgeModal(false);

    onTriggerToast('gold', 'Collection Sacred Scroll Forged', `"${newCol.name}" has been successfully added to your private archives.`);
  };

  // Interactive: Delete custom collection
  const handleDeleteCollection = (id: string, name: string) => {
    setCollections(prev => prev.filter(c => c.id !== id));
    onTriggerToast('info', 'Collection Dispersed', `"${name}" collection scroll has been reduced to ashes.`);
  };

  // Interactive: Write a review callback
  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revContent.trim()) {
      onTriggerToast('error', 'Scribe Failure', 'Your scroll commentary cannot be blank.');
      return;
    }

    const newAct: CommunityActivity = {
      id: `act-${Date.now()}`,
      action: 'Wrote dynamic critique',
      novel: revNovel,
      detail: `⭐️ ${revRating}/5 - ${revContent}`,
      time: 'Just now',
      iconType: 'review'
    };

    setActivities(prev => [newAct, ...prev]);
    setShowReviewModal(false);
    setRevContent('');
    onTriggerToast('success', 'Critique Cast', `Your divine critique has been written to the permanent ledger of "${revNovel}".`);
  };

  // Interactive: Clear / Dismiss notification
  const handleDismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    onTriggerToast('info', 'Energy Cleared', 'Notification alert dispersed from your sea of consciousness.');
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    onTriggerToast('success', 'Scroll Cleaned', 'All message nodes have been resolved.');
  };

  // Interactive: Quick search filter for novels in the shelf
  const filteredNovels = useMemo(() => {
    return FEATURED_NOVELS.filter(novel => {
      const matchQuery = novel.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         novel.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         novel.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchQuery;
    });
  }, [searchQuery]);

  // Dynamic Recommendation based on "Because You Liked" selector
  const becauseYouLikedRecommendations = useMemo(() => {
    const matchingNovel = FEATURED_NOVELS.find(n => n.title === selectedLikedOrigin);
    if (!matchingNovel) return FEATURED_NOVELS.slice(0, 3);
    
    // Find books with same genre, or similar tier
    return FEATURED_NOVELS.filter(n => n.title !== selectedLikedOrigin && 
      (n.category === matchingNovel.category || n.tier === matchingNovel.tier)
    ).slice(0, 3);
  }, [selectedLikedOrigin]);

  return (
    <div className="space-y-8 text-[var(--text-primary)]" id="reader-dashboard-root">
      
      {/* Upper Mode Switcher: Testing Rich Active vs Empty States */}
      <div className="p-4 bg-[var(--bg-primary)] border border-amber-500/10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)] animate-pulse"></div>
          <div>
            <span className="text-[10px] font-mono text-[var(--accent-gold)] font-bold tracking-widest block">QI EXPERIMENTATION HUB</span>
            <span className="text-xs text-[var(--text-secondary)]">Swap between profiles to preview dynamic data-heavy dashboard versus clean onboarding empty states.</span>
          </div>
        </div>
        
        <div className="flex bg-[var(--bg-secondary)] p-1 rounded-full border border-[var(--border-color)] text-xs font-semibold">
          <button 
            onClick={() => {
              setActiveProfileType('sovereign');
              onTriggerToast('gold', 'Sovereign Presence Restored', 'Accessing high-level immortal library and comprehensive reading progress logs.');
            }}
            className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              activeProfileType === 'sovereign' 
                ? 'bg-[var(--accent-purple)] text-white shadow-xs' 
                : 'text-[var(--text-secondary)] hover:text-var(--text-primary)'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Sovereign Cultivator (Active Profile)
          </button>
          
          <button 
            onClick={() => {
              setActiveProfileType('mortal');
              onTriggerToast('warning', 'Spiritual Meridian Cleared', 'Simulating pristine newcomer state with friendly empty states and action recommendations.');
            }}
            className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              activeProfileType === 'mortal' 
                ? 'bg-amber-500/20 text-amber-300 shadow-xs border border-amber-500/30' 
                : 'text-[var(--text-secondary)] hover:text-var(--text-primary)'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Fragile Mortal (New User Empty State)
          </button>
        </div>
      </div>

      {/* 1. PERSONALIZED WELCOME HEADER */}
      <div className="relative rounded-2xl overflow-hidden border border-[var(--border-color)] bg-gradient-to-r from-purple-950/20 via-slate-900 to-amber-950/20 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[var(--accent-purple)]/5 via-transparent to-transparent"></div>
        
        {/* Profile Identity */}
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[var(--accent-purple)]/40 to-[var(--accent-gold)]/40 border border-[var(--accent-gold)]/30 flex items-center justify-center text-3xl shadow-lg relative group">
            <span className="transform group-hover:scale-110 transition-transform">{profile.avatarEmoji}</span>
            <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-[var(--accent-gold)] text-black font-mono text-[8px] font-black rounded-sm tracking-wide">
              {profile.streak > 0 ? `Lvl ${Math.floor(profile.chaptersRead/100) + 1}` : 'Mortal'}
            </div>
          </div>
          
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display font-black text-xl tracking-tight text-[var(--text-primary)]">
                Welcome back, {profile.name}!
              </h2>
              <span className="px-2 py-0.5 bg-[var(--accent-purple)]/20 text-[var(--accent-purple)] border border-[var(--accent-purple)]/30 text-[9px] font-mono font-bold rounded-full uppercase tracking-wider">
                {profile.rank}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-lg leading-relaxed">
              {profile.streak > 0 
                ? "Your spiritual focus remains intact. Your meridians are active, and the central library archive is fully synced." 
                : "A journey of ten thousand leagues begins with a single step. Claim your spiritual focus and initiate daily reading to forge your soul-grade meridians."}
            </p>
          </div>
        </div>

        {/* Quick Streak & Continue Action */}
        <div className="flex flex-wrap items-center gap-4 relative z-10 w-full md:w-auto self-stretch md:self-auto justify-between sm:justify-start">
          <div className="flex gap-4">
            <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl flex items-center gap-3">
              <div className={`p-2 rounded-lg ${profile.streak > 0 ? 'bg-amber-500/10 text-amber-500 animate-pulse' : 'bg-zinc-800 text-zinc-500'}`}>
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-[var(--text-muted)] uppercase block tracking-wider font-mono">Focus Streak</span>
                <span className="font-display font-black text-sm text-[var(--text-primary)]">
                  {profile.streak > 0 ? `${profile.streak} Days` : '0 Days (Cold)'}
                </span>
              </div>
            </div>

            <div className="p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10 text-[var(--accent-purple)]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-[var(--text-muted)] uppercase block tracking-wider font-mono">Qi Communed</span>
                <span className="font-display font-black text-sm text-[var(--text-primary)]">
                  {profile.timeSpentMin > 0 ? `${Math.round(profile.timeSpentMin/60)} Hours` : '0 Mins'}
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => {
              if (activeProfileType === 'mortal') {
                onTriggerToast('gold', 'Scroll Catalog Opened', 'Directing mortal soul to the trending list...');
                // Trigger scroll to discovery
                const discSec = document.getElementById('discovery-shortcuts-section');
                if (discSec) discSec.scrollIntoView({ behavior: 'smooth' });
              } else {
                handleResumeReading(sovereignProgress[0]);
              }
            }}
            className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            {activeProfileType === 'mortal' ? "Begin Ascending" : "Resume Reading"}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MAIN TWO-COLUMN DASHBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMN 1: INTERACTIVE SHELF, DISCOVERY, PROGRESS (SPAN 2) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 2. CONTINUE READING SECTION */}
          <div className="space-y-4">
            <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--accent-purple)] animate-pulse" />
              Continue Cultivating Scriptures
            </h3>

            {activeProgress.length === 0 ? (
              <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center bg-[var(--bg-secondary)]/30 space-y-4">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
                  <BookMarked className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Your study table is currently empty</h4>
                  <p className="text-xs text-[var(--text-muted)] mt-1 max-w-sm mx-auto">
                    You have not recorded any spiritual reading marks. Select one of the trending scriptures below to align your soul meridians!
                  </p>
                </div>
                <button 
                  onClick={() => {
                    const discSec = document.getElementById('discovery-shortcuts-section');
                    if (discSec) discSec.scrollIntoView({ behavior: 'smooth' });
                    onTriggerToast('info', 'Searching archives', 'Summoning the grand scripture index...');
                  }}
                  className="px-4 py-2 bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] text-xs font-semibold rounded-xl border border-[var(--border-color)] text-[var(--text-primary)] transition-colors inline-flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  Explore Grand Archive
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeProgress.map((item) => (
                  <div 
                    key={item.novelId}
                    className="group bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--accent-purple)]/40 rounded-2xl p-4 flex gap-4 transition-all duration-300 hover:shadow-md hover:shadow-[var(--accent-purple)]/5 relative overflow-hidden"
                  >
                    {/* Visual novel cover */}
                    <div className={`w-16 h-22 rounded-lg ${item.coverImage} border border-white/5 flex flex-col justify-between p-1.5 text-[7px] text-white/80 font-mono shadow-md`}>
                      <span className="font-display font-bold leading-tight line-clamp-2">{item.title}</span>
                      <span className="text-[5px] tracking-wide text-[var(--accent-gold)] uppercase truncate">By {item.author}</span>
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display font-black text-xs leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                            {item.title}
                          </h4>
                          <span className="text-[10px] font-mono text-[var(--accent-gold)]">{item.progressPercent}%</span>
                        </div>
                        <p className="text-[10px] text-[var(--text-secondary)] mt-0.5 truncate">Ch. {item.lastReadChapter} • {item.lastReadChapterTitle}</p>
                        <p className="text-[9px] text-[var(--text-muted)] font-mono mt-0.5">Updated {item.updatedAt}</p>
                      </div>

                      {/* Reading progress bar */}
                      <div className="space-y-2 mt-2">
                        <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] transition-all duration-500" 
                            style={{ width: `${item.progressPercent}%` }}
                          ></div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between gap-2">
                          <button 
                            onClick={() => handleToggleBookmark(item.title)}
                            className="p-1 rounded-md text-[var(--text-muted)] hover:text-red-500 transition-colors"
                            title="Favorite"
                          >
                            <Heart className={`w-3.5 h-3.5 ${activeBookmarks.includes(item.title) ? 'fill-red-500 text-red-500' : ''}`} />
                          </button>

                          <button 
                            onClick={() => handleResumeReading(item)}
                            className="px-3 py-1 bg-[var(--bg-secondary)] group-hover:bg-[var(--accent-purple)] group-hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)] border border-[var(--border-color)] group-hover:border-[var(--accent-purple)] transition-all duration-300 flex items-center gap-1 cursor-pointer"
                          >
                            Resume
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. LIBRARY OVERVIEW PANEL */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--accent-purple)]/20 to-[var(--accent-gold)]/20 text-[var(--accent-gold)]">
                  <Library className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm text-[var(--text-primary)]">Sacred Book Study Room</h3>
                  <p className="text-[10px] text-[var(--text-muted)]">Manage your subscribed scrolls and custom classification folders</p>
                </div>
              </div>

              {/* Navigation tabs within Library */}
              <div className="flex bg-[var(--bg-secondary)] p-1 rounded-full border border-[var(--border-color)] text-xs">
                <button 
                  onClick={() => setShelfTab('reading')}
                  className={`px-4 py-1 rounded-full cursor-pointer font-semibold transition-colors ${shelfTab === 'reading' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
                >
                  Book Shelf ({activeBookmarks.length})
                </button>
                <button 
                  onClick={() => setShelfTab('bookmarks')}
                  className={`px-4 py-1 rounded-full cursor-pointer font-semibold transition-colors ${shelfTab === 'bookmarks' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
                >
                  Sacred Favs
                </button>
                <button 
                  onClick={() => setShelfTab('collections')}
                  className={`px-4 py-1 rounded-full cursor-pointer font-semibold transition-colors ${shelfTab === 'collections' ? 'bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
                >
                  Custom Folders ({activeProfileType === 'mortal' ? 0 : collections.length})
                </button>
              </div>
            </div>

            {/* Interactive Search for Library */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-[var(--text-muted)]" />
              <input 
                type="text" 
                placeholder="Live search within temple archives (by title, author, or genre)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] focus:border-[var(--accent-gold)]/50 focus:ring-0 rounded-xl py-2 pl-9 pr-4 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs font-mono"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Tab contents */}
            <AnimatePresence mode="wait">
              <motion.div
                key={shelfTab}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-4"
              >
                {/* SHELF TAB */}
                {shelfTab === 'reading' && (
                  <div>
                    {filteredNovels.length === 0 ? (
                      <div className="text-center py-8 text-xs text-[var(--text-muted)]">
                        No scripture matches found matching "{searchQuery}". Try searching for standard tags.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredNovels.slice(0, activeProfileType === 'mortal' ? 2 : 4).map((novel) => {
                          const isBookmarked = activeBookmarks.includes(novel.title);
                          return (
                            <div 
                              key={novel.title}
                              className="p-3 bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] rounded-xl flex gap-3 hover:border-[var(--border-color)] transition-colors"
                            >
                              <div className={`w-12 h-16 rounded-md ${novel.coverImage} flex items-center justify-center p-1 text-[6px] text-white/90 font-bold line-clamp-2 shadow-xs`}>
                                {novel.title}
                              </div>
                              <div className="flex-1 min-w-0 flex flex-col justify-between">
                                <div>
                                  <div className="flex items-center justify-between gap-1">
                                    <h5 className="font-display font-black text-xs text-[var(--text-primary)] truncate">{novel.title}</h5>
                                    <span className={`px-1.5 py-0.5 rounded-sm font-mono text-[8px] font-bold ${
                                      novel.tier === 'Legendary' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                                      novel.tier === 'Epic' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-zinc-800 text-zinc-400'
                                    }`}>
                                      {novel.tier}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-[var(--text-secondary)] truncate">By Master {novel.author}</p>
                                </div>
                                
                                <div className="flex items-center justify-between text-[10px] mt-1.5">
                                  <span className="text-[var(--accent-gold)] flex items-center gap-0.5">
                                    <Star className="w-3 h-3 fill-[var(--accent-gold)]" /> {novel.rating}
                                  </span>
                                  <button 
                                    onClick={() => handleToggleBookmark(novel.title)}
                                    className="flex items-center gap-1 font-semibold text-[9px] uppercase tracking-wider text-[var(--text-muted)] hover:text-red-500 transition-colors cursor-pointer"
                                  >
                                    <Heart className={`w-3 h-3 ${isBookmarked ? 'fill-red-500 text-red-500' : ''}`} />
                                    {isBookmarked ? 'Favorited' : 'Add Fav'}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* FAVORITES TAB */}
                {shelfTab === 'bookmarks' && (
                  <div>
                    {activeBookmarks.length === 0 ? (
                      <div className="border border-dashed border-[var(--border-color)] rounded-xl p-6 text-center text-xs text-[var(--text-muted)] space-y-2">
                        <Heart className="w-6 h-6 text-zinc-600 mx-auto" />
                        <p>No favorite scriptures bookmarked yet.</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {FEATURED_NOVELS.filter(n => activeBookmarks.includes(n.title)).map(novel => (
                          <div key={novel.title} className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <span className="text-sm">🏮</span>
                              <div>
                                <h5 className="font-display font-black text-xs text-[var(--text-primary)]">{novel.title}</h5>
                                <p className="text-[10px] text-[var(--text-muted)]">Author: {novel.author} • Genre: {novel.category}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-400 font-mono text-[9px] rounded-md">{novel.wordCount} words</span>
                              <button 
                                onClick={() => handleToggleBookmark(novel.title)}
                                className="p-1 text-red-500 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                                title="Remove Bookmark"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* CUSTOM COLLECTIONS TAB */}
                {shelfTab === 'collections' && (
                  <div className="space-y-4">
                    {activeProfileType === 'mortal' ? (
                      <div className="border border-dashed border-[var(--border-color)] rounded-xl p-6 text-center text-xs text-[var(--text-muted)]">
                        Collections are locked for mortal souls. Ascend to Active profile to create custom lists.
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Scroll Classification Scrolls</span>
                          <button 
                            onClick={() => setShowForgeModal(true)}
                            className="px-3 py-1 bg-[var(--accent-purple)]/20 hover:bg-[var(--accent-purple)]/40 text-[var(--accent-purple)] border border-[var(--accent-purple)]/30 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                          >
                            <FolderPlus className="w-3.5 h-3.5" />
                            Forge New Scroll Collection
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {collections.map(col => (
                            <div 
                              key={col.id}
                              className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-4 rounded-xl space-y-3 relative group"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <Folder className="w-4 h-4 text-[var(--accent-gold)]" />
                                  <h5 className="font-display font-black text-xs text-[var(--text-primary)]">{col.name}</h5>
                                </div>
                                <button 
                                  onClick={() => handleDeleteCollection(col.id, col.name)}
                                  className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                                  title="Disperse collection"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="text-[10px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">{col.description}</p>
                              
                              <div className="pt-2 border-t border-[var(--border-color)]/50 flex flex-wrap gap-1.5">
                                {col.novels.length === 0 ? (
                                  <span className="text-[9px] text-[var(--text-muted)] italic">No books aligned yet.</span>
                                ) : (
                                  col.novels.map(book => (
                                    <span key={book} className="px-1.5 py-0.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-md text-[9px] text-[var(--text-secondary)] truncate max-w-[120px]">
                                      {book}
                                    </span>
                                  ))
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4. PERSONALIZED RECOMMENDATIONS (GENRES, HISTORY, BOOKMARKS) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
                Spiritual Daoist Recommendation Feed
              </h3>

              {activeProfileType === 'sovereign' && (
                <div className="flex items-center gap-1 text-[10px]">
                  <span className="text-[var(--text-muted)] font-mono">Because you liked:</span>
                  <div className="relative">
                    <select 
                      value={selectedLikedOrigin}
                      onChange={(e) => setSelectedLikedOrigin(e.target.value)}
                      className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded px-2 py-0.5 text-[9px] font-bold text-[var(--accent-gold)] focus:outline-none cursor-pointer"
                    >
                      {sovereignBookmarks.map(title => (
                        <option key={title} value={title}>{title}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {becauseYouLikedRecommendations.map((novel) => {
                const isBookmarked = activeBookmarks.includes(novel.title);
                return (
                  <div 
                    key={novel.title} 
                    className="bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-amber-500/30 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/2"
                  >
                    <div>
                      {/* Genre Tag + Badge */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 font-mono text-[8px] uppercase tracking-widest rounded-sm border border-purple-500/20">
                          {novel.category}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-[var(--accent-gold)]">
                          ⭐️ {novel.rating}
                        </span>
                      </div>

                      {/* Title & Cover */}
                      <div className="flex gap-3 mb-3">
                        <div className={`w-10 h-14 rounded-md ${novel.coverImage} flex items-center justify-center p-1 text-[5px] text-white/90 font-bold leading-tight shadow-xs flex-shrink-0`}>
                          {novel.title}
                        </div>
                        <div>
                          <h4 className="font-display font-black text-xs text-[var(--text-primary)] line-clamp-2 leading-tight">
                            {novel.title}
                          </h4>
                          <p className="text-[9px] text-[var(--text-muted)] mt-0.5">By {novel.author}</p>
                          <p className="text-[9px] text-[var(--text-secondary)] font-mono mt-1">{novel.wordCount} words</p>
                        </div>
                      </div>

                      <p className="text-[10px] text-[var(--text-secondary)] line-clamp-3 leading-relaxed mb-4">
                        {novel.synopsis}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-color)]/50">
                      <button 
                        onClick={() => {
                          const alreadyIn = sovereignProgress.some(p => p.title === novel.title);
                          if (!alreadyIn && activeProfileType !== 'mortal') {
                            setSovereignProgress(prev => [
                              {
                                novelId: String(Date.now()),
                                title: novel.title,
                                author: novel.author,
                                coverImage: novel.coverImage,
                                lastReadChapter: 1,
                                lastReadChapterTitle: 'The Celestial Decree',
                                totalChapters: novel.chapters,
                                progressPercent: 1,
                                updatedAt: 'Just now'
                              },
                              ...prev
                            ]);
                          }
                          setSelectedReadingNovel(novel.title);
                          setActiveReadingChapterId(1);
                          onTriggerToast('gold', 'Scripture Communed', `Entering portal gates of: "${novel.title}"`);
                        }}
                        className="flex-1 py-1.5 bg-[var(--bg-secondary)] hover:bg-[var(--accent-gold)] hover:text-black rounded-lg text-[9px] font-bold uppercase tracking-wider border border-[var(--border-color)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer text-center"
                      >
                        Commune
                      </button>

                      <button 
                        onClick={() => handleToggleBookmark(novel.title)}
                        className={`p-1.5 rounded-lg border border-[var(--border-color)] hover:bg-zinc-800 transition-colors ${isBookmarked ? 'bg-red-500/10 border-red-500/30 text-red-500' : 'text-[var(--text-muted)]'}`}
                        title="Bookmark Scroll"
                      >
                        <Heart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. DISCOVERY SHORTCUTS TABLE (RANKINGS & CRITICAL SHORTCUTS) */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4" id="discovery-shortcuts-section">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[var(--accent-gold)]" />
                <h4 className="font-display font-black text-xs uppercase tracking-widest text-[var(--text-primary)]">
                  Weekly Golden Ranking Table
                </h4>
              </div>
              <span className="text-[9px] font-mono text-[var(--accent-purple)] font-bold">100% SECURE SYSTEM PERSISTENCE</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-color)] text-[9px] uppercase font-mono text-[var(--text-muted)]">
                    <th className="py-2 pl-2">Sect Rank</th>
                    <th className="py-2">Scripture Scroll Name</th>
                    <th className="py-2">Dao Grandmaster</th>
                    <th className="py-2">Spiritual Category</th>
                    <th className="py-2 text-right pr-2">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]/40 text-xs">
                  {FEATURED_NOVELS.slice(0, 4).map((novel, idx) => (
                    <tr 
                      key={novel.title} 
                      className="hover:bg-[var(--bg-secondary)]/50 transition-colors group cursor-pointer"
                      onClick={() => {
                        const alreadyIn = sovereignProgress.some(p => p.title === novel.title);
                        if (!alreadyIn && activeProfileType !== 'mortal') {
                          setSovereignProgress(prev => [
                            {
                              novelId: String(Date.now()),
                              title: novel.title,
                              author: novel.author,
                              coverImage: novel.coverImage,
                              lastReadChapter: 1,
                              lastReadChapterTitle: 'The Celestial Decree',
                              totalChapters: novel.chapters,
                              progressPercent: 1,
                              updatedAt: 'Just now'
                            },
                            ...prev
                          ]);
                        }
                        setSelectedReadingNovel(novel.title);
                        setActiveReadingChapterId(1);
                        onTriggerToast('gold', 'Scripture Communed', `Entering portal gates of: "${novel.title}"`);
                      }}
                    >
                      <td className="py-2.5 pl-2">
                        <span className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[10px] font-bold ${
                          idx === 0 ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30' :
                          idx === 1 ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30' :
                          idx === 2 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-zinc-800/50 text-zinc-400'
                        }`}>
                          #{idx + 1}
                        </span>
                      </td>
                      <td className="py-2.5 font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors pl-1">
                        {novel.title}
                      </td>
                      <td className="py-2.5 text-[var(--text-secondary)]">{novel.author}</td>
                      <td className="py-2.5 text-[var(--text-muted)] font-mono">{novel.category}</td>
                      <td className="py-2.5 text-right pr-2 font-mono font-bold text-[var(--accent-gold)]">{novel.views}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* COLUMN 2: READING STATS, NOTIFICATIONS, COMMUNITY FOOTPRINTS (SPAN 1) */}
        <div className="space-y-8">
          
          {/* 6. QI READING STATS & HEATMAP */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-6">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-2 border-b border-[var(--border-color)] pb-3">
              <Activity className="w-4 h-4 text-[var(--accent-purple)]" />
              Qi Cultivation Metrics
            </h4>

            {/* Metrics List */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-center">
                <span className="text-[10px] text-[var(--text-muted)] block mb-1">Scroll Layers Read</span>
                <span className="font-display font-black text-lg text-[var(--accent-purple)] tracking-tight">
                  {profile.chaptersRead}
                </span>
              </div>
              <div className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-center">
                <span className="text-[10px] text-[var(--text-muted)] block mb-1">Spiritual Wallet</span>
                <span className="font-display font-black text-lg text-[var(--accent-gold)] tracking-tight flex items-center justify-center gap-1">
                  <Coins className="w-4 h-4 text-[var(--accent-gold)]" />
                  {profile.balanceCoins}
                </span>
              </div>
            </div>

            {/* Micro visual: Preferred Genres Distribution */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase block tracking-wider">Soul Resonance (Genres)</span>
              {activeProfileType === 'mortal' ? (
                <div className="text-[10px] text-[var(--text-muted)] italic">No soul resonant tags calculated.</div>
              ) : (
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span>Xianxia</span>
                      <span className="text-[var(--accent-gold)]">65%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <div className="bg-[var(--accent-purple)] h-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span>Xuanhuan</span>
                      <span className="text-[var(--accent-gold)]">25%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <div className="bg-[var(--accent-gold)] h-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Streak Calendar Grid - Heatmap checkin */}
            <div className="space-y-3 pt-3 border-t border-[var(--border-color)]/50">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Monthly Focus Meridian</span>
                <span className="text-[9px] font-mono text-[var(--accent-gold)]">{profile.streak > 0 ? 'Active Checkins' : 'Meridian Blocked'}</span>
              </div>
              
              <div className="grid grid-cols-7 gap-1 bg-[var(--bg-secondary)] p-2.5 rounded-xl border border-[var(--border-color)]">
                {Array.from({ length: 28 }).map((_, idx) => {
                  // If sovereign, show checked days matching active streak
                  const isActive = activeProfileType === 'sovereign' && idx >= 10 && idx <= 23;
                  return (
                    <div 
                      key={idx}
                      className={`aspect-square rounded-xs border transition-all ${
                        isActive 
                          ? 'bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-gold)] border-[var(--accent-gold)]/40 shadow-xs shadow-amber-500/10' 
                          : 'bg-zinc-900 border-zinc-800'
                      }`}
                      title={isActive ? "Qi Communed on Day" : "Dormant Day"}
                    ></div>
                  );
                })}
              </div>
              <div className="flex justify-between text-[8px] font-mono text-[var(--text-muted)]">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>
          </div>

          {/* 7. QI MANIFESTATION NOTIFICATIONS PANEL */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[var(--accent-gold)]" />
                <h4 className="font-display font-black text-xs uppercase tracking-widest text-[var(--text-primary)]">
                  Spiritual Alerts ({activeNotifications.filter(n => !n.isRead).length})
                </h4>
              </div>
              
              {activeNotifications.length > 0 && (
                <button 
                  onClick={handleMarkAllRead}
                  className="text-[9px] font-bold text-[var(--accent-purple)] hover:text-[var(--accent-gold)] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Mark All Read
                </button>
              )}
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {activeNotifications.length === 0 ? (
                <div className="text-center py-6 text-xs text-[var(--text-muted)] space-y-2">
                  <CheckSquare className="w-6 h-6 text-zinc-600 mx-auto" />
                  <p>Your sea of mind is calm and empty.</p>
                </div>
              ) : (
                activeNotifications.map(notif => (
                  <div 
                    key={notif.id}
                    className={`p-3 rounded-xl border relative group transition-colors ${
                      notif.isRead 
                        ? 'bg-[var(--bg-secondary)]/30 border-[var(--border-color)]/50 opacity-60' 
                        : 'bg-[var(--bg-secondary)] border-[var(--accent-gold)]/20 shadow-xs'
                    }`}
                  >
                    {/* Unread circle marker */}
                    {!notif.isRead && (
                      <span className="absolute left-2 top-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] animate-pulse"></span>
                    )}

                    <div className="pl-3.5 pr-5">
                      <div className="flex justify-between items-start gap-1">
                        <h5 className="font-display font-black text-[11px] text-[var(--text-primary)] leading-tight">{notif.title}</h5>
                        <span className="text-[8px] font-mono text-[var(--text-muted)] flex-shrink-0">{notif.time}</span>
                      </div>
                      <p className="text-[10px] text-[var(--text-secondary)] mt-1 leading-normal">{notif.message}</p>
                    </div>

                    <button 
                      onClick={() => handleDismissNotification(notif.id)}
                      className="absolute right-2 top-2 text-[var(--text-muted)] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Clear alert"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 8. RECENT COMMUNITY FOOTPRINT & WRITE REVIEW QUICK ACTION */}
          <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[var(--accent-purple)]" />
                <h4 className="font-display font-black text-xs uppercase tracking-widest text-[var(--text-primary)]">
                  My Community Activity
                </h4>
              </div>
              
              {activeProfileType === 'sovereign' && (
                <button 
                  onClick={() => setShowReviewModal(true)}
                  className="px-2 py-0.5 bg-amber-500/10 text-[var(--accent-gold)] border border-amber-500/20 rounded font-mono text-[9px] uppercase font-bold cursor-pointer"
                >
                  Critique
                </button>
              )}
            </div>

            <div className="space-y-3">
              {activeActivities.length === 0 ? (
                <div className="text-center py-6 text-xs text-[var(--text-muted)]">
                  No registered active community footprints.
                </div>
              ) : (
                activeActivities.map(act => (
                  <div key={act.id} className="text-[11px] leading-relaxed border-l-2 border-[var(--border-color)] pl-3 space-y-0.5">
                    <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
                      <span className="font-bold text-[var(--text-primary)]">{act.action}</span>
                      <span>{act.time}</span>
                    </div>
                    <p className="font-semibold text-[var(--text-secondary)]">{act.novel}</p>
                    <p className="text-[var(--text-muted)] text-[10px] line-clamp-1 italic">"{act.detail}"</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* 9. MODALS SECTION (FORGE COLLECTION & POST CRITIQUE) */}
      
      {/* A. Forge Collection Modal */}
      {showForgeModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 rounded-2xl space-y-4 shadow-2xl relative"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderPlus className="w-5 h-5 text-[var(--accent-gold)]" />
                <h4 className="font-display font-black text-sm uppercase tracking-wider text-[var(--text-primary)]">
                  Forge Sacred Collection Scroll
                </h4>
              </div>
              <button 
                onClick={() => setShowForgeModal(false)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] font-mono text-xs"
              >
                DISMISS
              </button>
            </div>

            <form onSubmit={handleForgeCollection} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="block font-bold text-[var(--text-secondary)]">Sect Collection Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Divine Alchemy Manuals"
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] focus:border-[var(--accent-gold)] rounded-xl p-2 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-[var(--text-secondary)]">Collection Decree (Description)</label>
                <textarea 
                  placeholder="Brief summary of the aligned books inside this cosmic folder..."
                  rows={2}
                  value={newColDesc}
                  onChange={(e) => setNewColDesc(e.target.value)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] focus:border-[var(--accent-gold)] rounded-xl p-2 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-bold text-[var(--text-secondary)]">Select Novels to Bind</label>
                <div className="grid grid-cols-2 gap-2 max-h-[120px] overflow-y-auto pr-1">
                  {FEATURED_NOVELS.map(novel => {
                    const isChecked = newColSelectedNovels.includes(novel.title);
                    return (
                      <label 
                        key={novel.title}
                        className={`flex items-center gap-2 p-1.5 rounded-lg border cursor-pointer select-none ${isChecked ? 'bg-[var(--accent-purple)]/10 border-[var(--accent-purple)]/40 text-[var(--text-primary)]' : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-muted)]'}`}
                      >
                        <input 
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            if (isChecked) {
                              setNewColSelectedNovels(prev => prev.filter(t => t !== novel.title));
                            } else {
                              setNewColSelectedNovels(prev => [...prev, novel.title]);
                            }
                          }}
                          className="sr-only"
                        />
                        <span className="truncate">{novel.title}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-display font-bold uppercase tracking-wider rounded-xl hover:shadow-lg transition-shadow cursor-pointer"
              >
                Cast Sacred Forge
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* B. Critique Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 rounded-2xl space-y-4 shadow-2xl relative"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[var(--accent-purple)]" />
                <h4 className="font-display font-black text-sm uppercase tracking-wider text-[var(--text-primary)]">
                  Cast Divine Critique Scroll
                </h4>
              </div>
              <button 
                onClick={() => setShowReviewModal(false)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] font-mono text-xs"
              >
                DISMISS
              </button>
            </div>

            <form onSubmit={handlePostReview} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="block font-bold text-[var(--text-secondary)]">Scripture Selection</label>
                <select 
                  value={revNovel}
                  onChange={(e) => setRevNovel(e.target.value)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2 text-[var(--text-primary)] focus:outline-none cursor-pointer"
                >
                  {FEATURED_NOVELS.map(novel => (
                    <option key={novel.title} value={novel.title}>{novel.title}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-[var(--text-secondary)]">Quality Stars Tier</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button 
                      key={num}
                      type="button"
                      onClick={() => setRevRating(num)}
                      className={`p-2 rounded-lg border ${revRating >= num ? 'bg-amber-500/15 border-amber-500/40 text-[var(--accent-gold)]' : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-zinc-500'} cursor-pointer transition-colors`}
                    >
                      ★ {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-[var(--text-secondary)]">Critique Message</label>
                <textarea 
                  placeholder="Record your soul thoughts. What is the state of character-development, alchemy logic, or sect progression mechanics?"
                  rows={3}
                  value={revContent}
                  onChange={(e) => setRevContent(e.target.value)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] focus:border-[var(--accent-gold)] rounded-xl p-2 text-[var(--text-primary)]"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-display font-bold uppercase tracking-wider rounded-xl hover:shadow-lg transition-shadow cursor-pointer"
              >
                Post Critique
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* ACTIVE IMMERSIVE READER EXPERIENCE SCREEN */}
      {selectedReadingNovel && (
        <SovereignErrorBoundary 
          fallbackTitle="Immersive Reader Matrix Collapsed"
          onReset={handleCloseReader}
        >
          <ReaderView 
            novelTitle={selectedReadingNovel}
            initialChapterId={activeReadingChapterId}
            onClose={handleCloseReader}
            onTriggerToast={onTriggerToast}
            userCoins={sovereignProfile.balanceCoins}
            setUserCoins={(coinsUpdate) => {
              if (typeof coinsUpdate === 'function') {
                setSovereignProfile(prev => ({
                  ...prev,
                  balanceCoins: coinsUpdate(prev.balanceCoins)
                }));
              } else {
                setSovereignProfile(prev => ({
                  ...prev,
                  balanceCoins: coinsUpdate
                }));
              }
            }}
            onIncrementChaptersRead={() => {
              setSovereignProfile(prev => ({
                ...prev,
                chaptersRead: prev.chaptersRead + 1,
                timeSpentMin: prev.timeSpentMin + 12
              }));
            }}
          />
        </SovereignErrorBoundary>
      )}

    </div>
  );
}
