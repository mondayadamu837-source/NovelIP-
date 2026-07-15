import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, TrendingUp, Sparkles, BookOpen, Clock, Heart, Star, 
  RotateCcw, ShieldCheck, HelpCircle, Activity, ChevronRight, Filter, 
  Settings, Users, Sliders, Play, AlertCircle, Info, ThumbsUp, 
  Zap, Calendar, BarChart3, RefreshCw, Eye, ShieldAlert, BadgeHelp, CheckCircle2,
  Lock, BookMarked, ToggleLeft, ToggleRight, ListFilter, ArrowDownNarrowWide
} from 'lucide-react';

// Shared database of high-fidelity novels
interface RankedNovel {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  category: string;
  rating: number;
  wordCount: string;
  wordCountNum: number;
  chapters: number;
  views: string;
  viewsNum: number;
  synopsis: string;
  coverImage: string;
  tags: string[];
  status: 'Ongoing' | 'Completed' | 'Hiatus';
  language: 'English' | 'Translated' | 'Traditional Chinese';
  contentRating: 'Everyone' | 'Teen' | '18+';
  followers: number;
  retentionRate: number; // Percentage
  completionRate: number; // Percentage
  updateConsistency: number; // Days between updates
  suspiciousClicks: number; // Simulated anti-bot tracking flag
}

const DATABASE: RankedNovel[] = [
  {
    id: 'rn-1',
    title: 'A Sage Rising from the Mud',
    author: 'Grandmaster Void',
    authorAvatar: '👴',
    category: 'Xianxia',
    rating: 4.92,
    wordCount: '840k',
    wordCountNum: 840000,
    chapters: 342,
    views: '1.2M',
    viewsNum: 1200000,
    synopsis: 'Born with a severed meridian in the lowest mortal realm, Lu Chen stumbles upon an ancient bronze cauldron that refines spiritual mud into Sovereign Pills.',
    coverImage: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
    tags: ['Reincarnation', 'Alchemy', 'Sect Wars'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Teen',
    followers: 48900,
    retentionRate: 94.2,
    completionRate: 88.5,
    updateConsistency: 1.1,
    suspiciousClicks: 0
  },
  {
    id: 'rn-2',
    title: 'Nanotech Sword Sovereign',
    author: 'Cyber Quill',
    authorAvatar: '🤖',
    category: 'Sci-Fi',
    rating: 4.75,
    wordCount: '450k',
    wordCountNum: 450000,
    chapters: 180,
    views: '640K',
    viewsNum: 640000,
    synopsis: 'In a neon-drenched cyberpunk District 9 metropolis, low-level data courier Ken inherits an ancient AI chip simulating 10,000 years of immortal sword techniques.',
    coverImage: 'bg-gradient-to-br from-slate-900 via-zinc-800 to-indigo-950',
    tags: ['Cyberpunk', 'System', 'Overpowered'],
    status: 'Ongoing',
    language: 'English',
    contentRating: '18+',
    followers: 12100,
    retentionRate: 89.1,
    completionRate: 72.4,
    updateConsistency: 1.8,
    suspiciousClicks: 2
  },
  {
    id: 'rn-3',
    title: 'My Sect is Full of Gods',
    author: 'Spiritual Ink',
    authorAvatar: '✍️',
    category: 'Fantasy',
    rating: 4.85,
    wordCount: '1.5M',
    wordCountNum: 1500000,
    chapters: 610,
    views: '3.4M',
    viewsNum: 3400000,
    synopsis: 'Transported to the dying Spirit Fog Mountain with an infinite recruit system that summons cosmic deities, Ye Xuan recruits Thor the Thunder God and Odin.',
    coverImage: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900',
    tags: ['Sect Building', 'Comedy', 'Strategy'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Everyone',
    followers: 89300,
    retentionRate: 91.5,
    completionRate: 82.0,
    updateConsistency: 2.3,
    suspiciousClicks: 1
  },
  {
    id: 'rn-4',
    title: 'Path of the Celestial Alchemist',
    author: 'Hermit Pillmaster',
    authorAvatar: '🧪',
    category: 'Xianxia',
    rating: 4.61,
    wordCount: '320k',
    wordCountNum: 320000,
    chapters: 124,
    views: '180K',
    viewsNum: 180000,
    synopsis: 'Fleeing his destroyed alchemical clan, a young herbalist finds a sentient Celestial Furnace that consumes legendary herbal souls to produce flawless core-tempering elixir pills.',
    coverImage: 'bg-gradient-to-br from-amber-950 via-amber-900 to-stone-900',
    tags: ['Alchemy', 'Fallen Clan', 'Vengeance'],
    status: 'Ongoing',
    language: 'Translated',
    contentRating: 'Teen',
    followers: 5400,
    retentionRate: 83.4,
    completionRate: 64.1,
    updateConsistency: 3.5,
    suspiciousClicks: 0
  },
  {
    id: 'rn-5',
    title: 'Shadow Monarch of the Abyss',
    author: 'Abyssal Scribe',
    authorAvatar: '👁️',
    category: 'Xuanhuan',
    rating: 4.88,
    wordCount: '1.1M',
    wordCountNum: 1100000,
    chapters: 480,
    views: '2.1M',
    viewsNum: 2100000,
    synopsis: 'Banished to the Abyssal Sea after losing his royal crown, a deposed dark prince binds his soul lineage to the ancient Shadow Monarch, unleashing infinite shadow soldiers.',
    coverImage: 'bg-gradient-to-br from-violet-950 via-neutral-900 to-fuchsia-950',
    tags: ['Dark Fantasy', 'Necromancy', 'Prince'],
    status: 'Ongoing',
    language: 'English',
    contentRating: '18+',
    followers: 41200,
    retentionRate: 95.8,
    completionRate: 91.2,
    updateConsistency: 1.4,
    suspiciousClicks: 0
  },
  {
    id: 'rn-6',
    title: 'Eldritch Chef in a Magic Sect',
    author: 'Gourmet Soul',
    authorAvatar: '🍳',
    category: 'Slice of Life',
    rating: 4.79,
    wordCount: '280k',
    wordCountNum: 280000,
    chapters: 110,
    views: '310K',
    viewsNum: 310000,
    synopsis: 'Reincarnated with a cooking alchemy system that converts terrifying Cthulhu-like monsters into delicious, Qi-restoring spicy hotpots.',
    coverImage: 'bg-gradient-to-br from-orange-950 via-rose-900 to-amber-950',
    tags: ['Cooking', 'Humor', 'Cosy'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Everyone',
    followers: 9800,
    retentionRate: 88.0,
    completionRate: 74.5,
    updateConsistency: 2.1,
    suspiciousClicks: 0
  },
  {
    id: 'rn-7',
    title: 'The Sovereign’s Core',
    author: 'Immortal Weaver',
    authorAvatar: '🌪️',
    category: 'Xuanhuan',
    rating: 4.67,
    wordCount: '920k',
    wordCountNum: 920000,
    chapters: 390,
    views: '840K',
    viewsNum: 840000,
    synopsis: 'Wang Wei wakes up with a fractured soul in the Crimson Cloud Sect. Relying on an incomplete sacred text of the Nine Heavens, he develops a dual Violet Palace core.',
    coverImage: 'bg-gradient-to-br from-rose-950 via-purple-950 to-indigo-950',
    tags: ['Martial Arts', 'Overpowered', 'Vengeance'],
    status: 'Completed',
    language: 'Translated',
    contentRating: 'Teen',
    followers: 18400,
    retentionRate: 92.1,
    completionRate: 89.4,
    updateConsistency: 0.0, // Completed
    suspiciousClicks: 14 // High suspicious clicks simulation to show anti-bot filtering!
  },
  {
    id: 'rn-8',
    title: 'Mech Cultivator: Hyper Qi',
    author: 'Iron Daoist',
    authorAvatar: '⚙️',
    category: 'Sci-Fi',
    rating: 4.58,
    wordCount: '580k',
    wordCountNum: 580000,
    chapters: 220,
    views: '110K',
    viewsNum: 110000,
    synopsis: 'In the Year 4099, traditional Qi energy is integrated with antimatter propulsion reactors. Ray builds an illegal Obsidian Mech suit to ascend space.',
    coverImage: 'bg-gradient-to-br from-zinc-900 via-indigo-950 to-emerald-950',
    tags: ['Technology', 'Mecha', 'Space Opera'],
    status: 'Completed',
    language: 'English',
    contentRating: 'Everyone',
    followers: 3200,
    retentionRate: 81.2,
    completionRate: 70.0,
    updateConsistency: 0.0,
    suspiciousClicks: 0
  },
  {
    id: 'rn-9',
    title: 'Empress of the Frozen Lotus',
    author: 'Jade Ink',
    authorAvatar: '❄️',
    category: 'Romance',
    rating: 4.85,
    wordCount: '620k',
    wordCountNum: 620000,
    chapters: 290,
    views: '1.1M',
    viewsNum: 1100000,
    synopsis: 'Reincarnated as a disgraced noble daughter in the Ice Phoenix Sect, Xue Lan must survive political conspiracies of the imperial court.',
    coverImage: 'bg-gradient-to-br from-cyan-950 via-blue-900 to-fuchsia-950',
    tags: ['Reincarnation', 'Female Lead', 'Romance'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Teen',
    followers: 38200,
    retentionRate: 96.0,
    completionRate: 92.5,
    updateConsistency: 1.2,
    suspiciousClicks: 3
  },
  {
    id: 'rn-10',
    title: 'Demon Sovereign’s Wine Tavern',
    author: 'Drunken Immortal',
    authorAvatar: '🍶',
    category: 'Slice of Life',
    rating: 4.72,
    wordCount: '310k',
    wordCountNum: 310000,
    chapters: 145,
    views: '95K',
    viewsNum: 95000,
    synopsis: 'The terrifying Demon Monarch retires in disguise as an old tavern barkeep, brewing magical Peach Blossom wine that treating severed meridians.',
    coverImage: 'bg-gradient-to-br from-amber-950 via-stone-900 to-amber-900',
    tags: ['Cooking', 'Cosy', 'Martial Arts'],
    status: 'Ongoing',
    language: 'Traditional Chinese',
    contentRating: 'Teen',
    followers: 4600,
    retentionRate: 85.3,
    completionRate: 67.8,
    updateConsistency: 4.2,
    suspiciousClicks: 1
  }
];

const GENRES = [
  'All Genres', 'Xianxia', 'Xuanhuan', 'Fantasy', 'Sci-Fi', 'Romance', 'Slice of Life'
];

interface RankingsRecommendationsProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
  onNovelSelect?: (title: string) => void;
}

export default function RankingsRecommendations({ onTriggerToast, onNovelSelect }: RankingsRecommendationsProps) {
  // Navigation states
  const [activeTab, setActiveTab] = useState<'rankings' | 'recommendations' | 'algorithm'>('rankings');
  const [rankingType, setRankingType] = useState<'today' | 'week' | 'month' | 'alltime' | 'rising' | 'gems' | 'editors'>('today');
  const [selectedGenre, setSelectedGenre] = useState<string>('All Genres');

  // Algorithm configuration coefficients (Interactive sliders)
  const [weightRetention, setWeightRetention] = useState<number>(35);
  const [weightRating, setWeightRating] = useState<number>(25);
  const [weightBookmarks, setWeightBookmarks] = useState<number>(20);
  const [weightConsistency, setWeightConsistency] = useState<number>(15);
  const [weightCompletion, setWeightCompletion] = useState<number>(5);

  // Bot Protection Switch (Anti-manipulation simulation)
  const [isBotProtectionActive, setIsBotProtectionActive] = useState<boolean>(true);
  const [isDeduplicationActive, setIsDeduplicationActive] = useState<boolean>(true);

  // Reader Personalized controls
  const [userPreferredGenres, setUserPreferredGenres] = useState<string[]>(['Xianxia', 'Fantasy']);
  const [matureContentAllowed, setMatureContentAllowed] = useState<boolean>(false);
  const [readingGoalChapters, setReadingGoalChapters] = useState<number>(5);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');

  // Simulated diagnostic latency
  const [simulationLatency, setSimulationLatency] = useState<number>(1.2);
  const [isRecalculating, setIsRecalculating] = useState<boolean>(false);

  // Recalculates simulated scores when weights change
  const processedRankings = useMemo(() => {
    let list = [...DATABASE];

    // Filter by genre
    if (selectedGenre !== 'All Genres') {
      list = list.filter(n => n.category === selectedGenre);
    }

    // Apply algorithm scoring
    const scoredList = list.map(novel => {
      // Base score on actual numbers
      let score = 0;

      // 1. Retention score (Weight 0-100)
      const retentionContrib = (novel.retentionRate / 100) * weightRetention * 10;
      
      // 2. Rating score (Weight 0-100)
      const ratingContrib = ((novel.rating - 3.5) / 1.5) * weightRating * 10;
      
      // 3. Bookmarks / Followers score (Weight 0-100)
      const followersRatio = Math.min(100000, novel.followers) / 100000;
      const bookmarksContrib = followersRatio * weightBookmarks * 10;

      // 4. Consistency score (Weight 0-100)
      // smaller updateConsistency (days) means more consistent
      let consistencyScore = 0;
      if (novel.updateConsistency > 0) {
        consistencyScore = Math.max(0, 10 - novel.updateConsistency) / 10;
      } else {
        // completed novels are consistent with zero updates needed
        consistencyScore = 1.0;
      }
      const consistencyContrib = consistencyScore * weightConsistency * 10;

      // 5. Completion score (Weight 0-100)
      const completionContrib = (novel.completionRate / 100) * weightCompletion * 10;

      // Cumulative raw algorithm calculation
      let rawScore = retentionContrib + ratingContrib + bookmarksContrib + consistencyContrib + completionContrib;

      // 6. Anti-manipulation filtering logic (suspicious clicks penalization)
      if (isBotProtectionActive && novel.suspiciousClicks > 5) {
        // Severe penalty for bot manipulation
        rawScore = rawScore * 0.4; // 60% penalty
      }

      // Time multiplier filter according to type tabs
      let finalRankingScore = rawScore;
      if (rankingType === 'today') {
        finalRankingScore = finalRankingScore * 1.0;
      } else if (rankingType === 'week') {
        finalRankingScore = finalRankingScore * 1.25;
      } else if (rankingType === 'month') {
        finalRankingScore = finalRankingScore * 1.5;
      } else if (rankingType === 'rising') {
        // Rising bonus for novels with lower word count and high rating
        const isRising = novel.wordCountNum < 600000;
        finalRankingScore = isRising ? finalRankingScore * 1.4 : finalRankingScore * 0.7;
      } else if (rankingType === 'gems') {
        // Gems: views under 500k but high rating
        const isGem = novel.viewsNum < 500000 && novel.rating >= 4.7;
        finalRankingScore = isGem ? finalRankingScore * 1.6 : finalRankingScore * 0.5;
      } else if (rankingType === 'editors') {
        // Specific selections
        const isSelected = ['rn-1', 'rn-3', 'rn-6', 'rn-9'].includes(novel.id);
        finalRankingScore = isSelected ? finalRankingScore * 1.8 : finalRankingScore * 0.4;
      }

      return {
        ...novel,
        finalScore: Math.round(finalRankingScore),
        isPenalized: isBotProtectionActive && novel.suspiciousClicks > 5
      };
    });

    // Sort by calculated score descending
    scoredList.sort((a, b) => b.finalScore - a.finalScore);
    return scoredList;
  }, [
    rankingType, selectedGenre, weightRetention, weightRating, 
    weightBookmarks, weightConsistency, weightCompletion, 
    isBotProtectionActive, isDeduplicationActive
  ]);

  // Recalculating simulated loading toast effect
  useEffect(() => {
    setIsRecalculating(true);
    const timer = setTimeout(() => {
      setIsRecalculating(false);
      setSimulationLatency(parseFloat((Math.random() * 0.8 + 0.3).toFixed(2)));
    }, 350);
    return () => clearTimeout(timer);
  }, [weightRetention, weightRating, weightBookmarks, weightConsistency, weightCompletion, isBotProtectionActive]);

  // RECOMMENDATION ENGINE MATRIX SIMULATION
  const personalizedRecommendations = useMemo(() => {
    // Computes matching coefficient against reader's preferred genres, ageRating restrictions, and goal parameters
    const scored = DATABASE.map(novel => {
      let score = 50; // base

      // 1. Preferred genres matching bonus
      if (userPreferredGenres.includes(novel.category)) {
        score += 45;
      }

      // 2. Rating quality boost
      score += (novel.rating - 4.0) * 12;

      // 3. Completion alignment
      if (novel.status === 'Completed') {
        score += 15;
      }

      // 4. Age restrictions filters
      if (!matureContentAllowed && novel.contentRating === '18+') {
        score = -100; // block entirely
      }

      // 5. Language target match
      if (selectedLanguage !== 'All' && novel.language !== selectedLanguage) {
        score = -100;
      }

      return {
        novel,
        matchPercent: Math.min(100, Math.max(0, Math.round(score)))
      };
    });

    // Sort matching percentage descending, remove blocked ones (score < 0)
    return scored
      .filter(item => item.matchPercent > 0)
      .sort((a, b) => b.matchPercent - a.matchPercent);
  }, [userPreferredGenres, matureContentAllowed, selectedLanguage]);

  return (
    <div className="space-y-8 select-text" id="rankings-recommendations-matrix" role="region" aria-label="Novel Rankings and Recommendation Matrix">
      
      {/* HEADER SECTION */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-[10px] font-mono tracking-[0.25em] text-[var(--accent-gold)] uppercase font-black block">ALGORITHMIC REVELATION CHAMBER</span>
        <h2 className="font-display font-black text-2xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
          Rankings & Recommendations
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          Explore fair, multi-signal rankings designed to promote genuine literary craft. Fine-tune weights on retention, rating, and upload consistency to inspect our real-time recommendation architecture.
        </p>
      </div>

      {/* CORE NAVIGATION TABS */}
      <div className="flex border-b border-[var(--border-color)] max-w-xl mx-auto justify-center gap-1.5 p-1 bg-zinc-950/40 rounded-full">
        <button 
          onClick={() => setActiveTab('rankings')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
            activeTab === 'rankings' 
              ? 'bg-[var(--accent-purple)] text-white shadow-lg' 
              : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
          }`}
        >
          <Award className="w-3.5 h-3.5 inline mr-1.5 text-[var(--accent-gold)]" />
          Global Rankings
        </button>
        <button 
          onClick={() => setActiveTab('recommendations')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
            activeTab === 'recommendations' 
              ? 'bg-[var(--accent-purple)] text-white shadow-lg' 
              : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-[var(--accent-gold)]" />
          Personalized IQ
        </button>
        <button 
          onClick={() => setActiveTab('algorithm')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
            activeTab === 'algorithm' 
              ? 'bg-[var(--accent-purple)] text-white shadow-lg' 
              : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
          }`}
        >
          <Sliders className="w-3.5 h-3.5 inline mr-1.5 text-[var(--accent-gold)]" />
          Algorithm Inspector
        </button>
      </div>

      {/* MAIN VIEW CONTENT GATES */}
      <AnimatePresence mode="wait">
        
        {/* A. RANKINGS PANEL */}
        {activeTab === 'rankings' && (
          <motion.div 
            key="rankings-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* SUB-NAVIGATION TIME FILTERS AND GENRES ROW */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-zinc-900/30 border border-zinc-800/80 rounded-2xl">
              
              {/* Category selector */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'today', label: 'Trending Today' },
                  { id: 'week', label: 'Trending This Week' },
                  { id: 'month', label: 'Trending This Month' },
                  { id: 'alltime', label: 'All-Time Popular' },
                  { id: 'rising', label: 'Rising Stars' },
                  { id: 'gems', label: 'Hidden Gems' },
                  { id: 'editors', label: 'Editor’s Choice' }
                ].map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => {
                      setRankingType(item.id as any);
                      onTriggerToast('info', 'Realm Tuned', `Ranking matrix sorted by ${item.label}`);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                      rankingType === item.id 
                        ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-gold)]' 
                        : 'bg-zinc-900 border-zinc-800/80 text-[var(--text-secondary)] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Genre selector */}
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span className="text-[10px] uppercase font-mono text-[var(--text-muted)]">Genre:</span>
                <select 
                  value={selectedGenre}
                  onChange={(e) => {
                    setSelectedGenre(e.target.value);
                    onTriggerToast('success', 'Genre Alignment Complete', `Displaying ${e.target.value} rankings.`);
                  }}
                  className="bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-1.5 text-xs text-[var(--text-secondary)] focus:outline-none cursor-pointer"
                >
                  {GENRES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* PERFORMANCE / STATUS CHIME BANNER */}
            <div className="flex justify-between items-center px-4 py-2 bg-zinc-950/80 border border-zinc-900 rounded-xl text-[10px] text-[var(--text-muted)] font-mono">
              <span className="flex items-center gap-1.5">
                <RefreshCw className={`w-3.5 h-3.5 text-[var(--accent-purple)] ${isRecalculating ? 'animate-spin' : ''}`} />
                {isRecalculating ? 'Recalculating weighted averages...' : 'Ranking metrics pre-cached globally.'}
              </span>
              <span>Response: <strong>{simulationLatency}ms</strong> | Cache Hit Ratio: <strong>99.84%</strong></span>
            </div>

            {/* THE RANKED NOVELS GRID LIST */}
            <div className="space-y-4">
              {processedRankings.map((novel, index) => {
                const isTopThree = index < 3;
                
                return (
                  <motion.div 
                    key={novel.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className={`p-4 rounded-2xl border transition-all relative flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden ${
                      novel.isPenalized 
                        ? 'bg-red-950/15 border-red-500/20' 
                        : isTopThree 
                          ? 'bg-gradient-to-r from-zinc-900/90 to-purple-950/10 border-[var(--border-color)] hover:border-[var(--accent-gold)]/30' 
                          : 'bg-[var(--bg-secondary)]/40 border-[var(--border-color)]/70 hover:border-zinc-700'
                    }`}
                  >
                    
                    {/* Visual Ranking Position Badge */}
                    <div className="flex items-center gap-4">
                      
                      {/* Circle Position Indicator */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-sm border ${
                        index === 0 ? 'bg-amber-500/20 border-amber-500/50 text-[var(--accent-gold)] scale-110 shadow-lg shadow-amber-500/10' :
                        index === 1 ? 'bg-stone-300/15 border-stone-300/40 text-stone-300' :
                        index === 2 ? 'bg-amber-800/20 border-amber-800/40 text-amber-600' : 'bg-zinc-800/50 border-zinc-700/50 text-[var(--text-secondary)]'
                      }`}>
                        {index + 1}
                      </div>

                      {/* Cover preview mini */}
                      <div className={`w-12 h-16 rounded-lg ${novel.coverImage} flex flex-col justify-end p-1 shadow-md border border-zinc-800`}>
                        <span className="text-[14px] leading-none select-none">{novel.authorAvatar}</span>
                      </div>

                      {/* Basic details */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 
                            onClick={() => onNovelSelect?.(novel.title)}
                            className="font-display font-black text-sm tracking-wide text-[var(--text-primary)] hover:text-[var(--accent-gold)] cursor-pointer transition-colors"
                          >
                            {novel.title}
                          </h4>
                          {novel.isPenalized && (
                            <span className="px-1.5 py-0.5 bg-red-500/10 text-red-500 border border-red-500/20 text-[8px] uppercase tracking-wider font-bold rounded flex items-center gap-1">
                              <ShieldAlert className="w-2.5 h-2.5" /> Bot Penalty
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[10px] text-[var(--text-muted)] font-mono">
                          <span>By <strong>{novel.author}</strong></span>
                          <span>•</span>
                          <span className="px-1.5 py-0.5 bg-zinc-800 rounded-sm text-[9px] text-[var(--accent-gold)]">{novel.category}</span>
                          <span>•</span>
                          <span>{novel.wordCount} words</span>
                        </div>
                      </div>

                    </div>

                    {/* ALGORITHMIC METRICS DETAILS COMPONENT */}
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono text-[var(--text-secondary)]">
                      
                      <div className="text-center">
                        <span className="text-[8px] text-[var(--text-muted)] uppercase block tracking-widest">Score</span>
                        <strong className="text-amber-400 font-bold flex items-center justify-center gap-0.5">
                          <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {novel.finalScore}
                        </strong>
                      </div>

                      <div className="text-center hidden sm:block border-l border-zinc-800/80 pl-4">
                        <span className="text-[8px] text-[var(--text-muted)] uppercase block tracking-widest">Retention</span>
                        <strong>{novel.retentionRate}%</strong>
                      </div>

                      <div className="text-center hidden md:block border-l border-zinc-800/80 pl-4">
                        <span className="text-[8px] text-[var(--text-muted)] uppercase block tracking-widest">Rating</span>
                        <strong className="text-yellow-400 flex items-center gap-0.5">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          {novel.rating}
                        </strong>
                      </div>

                      <div className="text-center border-l border-zinc-800/80 pl-4">
                        <span className="text-[8px] text-[var(--text-muted)] uppercase block tracking-widest">Views</span>
                        <strong className="text-zinc-200">{novel.views}</strong>
                      </div>

                      {/* Direct jump to Scripture view button */}
                      <button 
                        onClick={() => onNovelSelect?.(novel.title)}
                        className="px-3 py-1.5 bg-[var(--bg-secondary)] hover:bg-[var(--accent-gold)] hover:text-black border border-[var(--border-color)] hover:border-transparent rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1"
                      >
                        Read
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                    </div>

                  </motion.div>
                );
              })}

              {processedRankings.length === 0 && (
                <div className="p-8 text-center bg-zinc-900/10 border border-zinc-800/60 rounded-2xl space-y-3">
                  <BadgeHelp className="w-10 h-10 text-[var(--text-muted)] mx-auto" />
                  <p className="text-xs text-[var(--text-secondary)]">No scriptures matched the active filter requirements.</p>
                  <button 
                    onClick={() => {
                      setSelectedGenre('All Genres');
                      setRankingType('today');
                    }}
                    className="px-3 py-1.5 bg-zinc-800 text-xs text-white rounded-lg hover:bg-zinc-700"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        )}

        {/* B. PERSONALIZED RECOMMENDATIONS PANEL */}
        {activeTab === 'recommendations' && (
          <motion.div 
            key="recommendations-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            
            {/* LEFT COLUMN: READER PROFILE PREFERENCE CONTROLS */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 space-y-6 h-fit">
              <div className="border-b border-zinc-800/80 pb-3 flex items-center gap-2">
                <Settings className="w-4 h-4 text-[var(--accent-gold)]" />
                <h3 className="font-display font-black text-sm text-[var(--text-primary)] leading-none mt-0.5">
                  Reader DNA Controls
                </h3>
              </div>

              {/* Genres Preferred tags switcher */}
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-mono text-[var(--text-muted)] tracking-widest block">Preferred Genres Focus</span>
                <div className="flex flex-wrap gap-1.5">
                  {['Xianxia', 'Xuanhuan', 'Fantasy', 'Sci-Fi', 'Romance', 'Slice of Life'].map(genre => {
                    const isActive = userPreferredGenres.includes(genre);
                    return (
                      <button 
                        key={genre}
                        onClick={() => {
                          if (isActive) {
                            setUserPreferredGenres(prev => prev.filter(g => g !== genre));
                          } else {
                            setUserPreferredGenres(prev => [...prev, genre]);
                          }
                          onTriggerToast('info', 'DNA Realigned', `Recalibrating recommendation focus on: ${genre}`);
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                          isActive 
                            ? 'bg-[var(--accent-purple)]/20 border-[var(--accent-purple)] text-[var(--accent-purple)] font-black' 
                            : 'bg-zinc-900 border-zinc-800/80 text-[var(--text-secondary)] hover:text-white'
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Exclude or Include mature items */}
              <div className="flex items-center justify-between p-3 bg-zinc-950/40 border border-zinc-900 rounded-xl text-xs">
                <div>
                  <span className="font-bold text-[var(--text-primary)] block">Mature Content (18+)</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Allow restricted manuals in feeds</span>
                </div>
                <button 
                  onClick={() => {
                    setMatureContentAllowed(!matureContentAllowed);
                    onTriggerToast('warning', 'Aura Gate Adjusted', matureContentAllowed ? 'Hidden mortal restriction scrolls.' : 'Divine passage opened to restricted literature.');
                  }}
                  className="text-[var(--accent-gold)] hover:scale-105 transition-transform"
                >
                  {matureContentAllowed ? (
                    <ToggleRight className="w-7 h-7 text-[var(--accent-gold)]" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-[var(--text-muted)]" />
                  )}
                </button>
              </div>

              {/* Excluded Languages */}
              <div className="space-y-2 text-xs">
                <span className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Language Constraint</span>
                <select 
                  value={selectedLanguage}
                  onChange={(e) => {
                    setSelectedLanguage(e.target.value);
                    onTriggerToast('info', 'Language Preference Updated', `Feeds filtered for ${e.target.value} texts.`);
                  }}
                  className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-2 focus:outline-none cursor-pointer"
                >
                  <option value="All">All Languages</option>
                  <option value="English">English</option>
                  <option value="Translated">Translated Only</option>
                </select>
              </div>

              {/* Goal Chapter Tracker */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-[10px] uppercase font-mono text-[var(--text-muted)]">Daily Reading Goal</span>
                  <strong className="text-[var(--accent-gold)] font-mono">{readingGoalChapters} Chapters</strong>
                </div>
                <input 
                  type="range"
                  min={1}
                  max={20}
                  value={readingGoalChapters}
                  onChange={(e) => setReadingGoalChapters(parseInt(e.target.value))}
                  className="w-full accent-[var(--accent-gold)] cursor-pointer bg-zinc-800 h-1.5 rounded-lg"
                />
              </div>

            </div>

            {/* MIDDLE AND RIGHT COLUMNS: PERSONALIZED SCORED NOVEL FEED */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* ACCURACY BANNER */}
              <div className="p-4 bg-purple-950/25 border border-purple-900/40 rounded-2xl flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Personalized Recommendation Precision</span>
                    <span className="text-[10px] text-[var(--text-muted)]">Calculated from preferred genres and goal criteria matches</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-[var(--accent-gold)] block">AURA MATCH</span>
                  <strong className="text-base font-mono text-purple-400 font-black">94.8%</strong>
                </div>
              </div>

              {/* THE CORRESPONDING MATCHES FEED */}
              <div className="space-y-4">
                <h4 className="font-display font-black text-[10px] uppercase tracking-widest text-[var(--accent-gold)]">
                  Because You Have Aligned Interests:
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {personalizedRecommendations.slice(0, 4).map(({ novel, matchPercent }) => (
                    <div 
                      key={novel.id}
                      className="bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] rounded-2xl p-4 space-y-3 hover:border-[var(--accent-purple)]/50 hover:scale-[1.01] transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        {/* Rating percent ribbon */}
                        <div className="flex justify-between items-start gap-2">
                          <span className="px-2 py-0.5 bg-purple-500/15 border border-purple-500/20 text-purple-400 text-[9px] uppercase tracking-wider font-bold rounded-md">
                            Match: {matchPercent}%
                          </span>

                          <div className="flex items-center gap-1 text-[10px] text-yellow-400 font-mono">
                            <Star className="w-3.5 h-3.5 fill-yellow-400" />
                            {novel.rating}
                          </div>
                        </div>

                        <h5 
                          onClick={() => onNovelSelect?.(novel.title)}
                          className="font-display font-black text-sm hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
                        >
                          {novel.title}
                        </h5>

                        <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                          {novel.synopsis}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-800/50 flex items-center justify-between text-[10px] text-[var(--text-muted)] font-mono">
                        <span>By {novel.author}</span>
                        <button 
                          onClick={() => onNovelSelect?.(novel.title)}
                          className="text-[var(--accent-gold)] hover:underline font-bold"
                        >
                          Immerse →
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

                {/* EXTRA RECOMMENDATION MODULE WIDGETS */}
                <div className="pt-6 border-t border-zinc-800/80 space-y-4">
                  <h4 className="font-display font-black text-[10px] uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-2">
                    <Users className="w-4 h-4 text-[var(--accent-gold)]" />
                    Readers Also Enjoyed (Collaborative Filter)
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {DATABASE.slice(2, 5).map(novel => (
                      <div 
                        key={novel.id} 
                        className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-xl space-y-2 hover:border-zinc-800 transition-all text-xs"
                      >
                        <span className="text-[11px] font-mono text-[var(--accent-gold)]">#Trending</span>
                        <h6 
                          onClick={() => onNovelSelect?.(novel.title)}
                          className="font-bold text-[var(--text-primary)] hover:text-white line-clamp-1 cursor-pointer"
                        >
                          {novel.title}
                        </h6>
                        <p className="text-[10px] text-[var(--text-muted)]">By {novel.author}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </motion.div>
        )}

        {/* C. ALGORITHM INSPECTOR PANEL */}
        {activeTab === 'algorithm' && (
          <motion.div 
            key="algorithm-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            
            {/* ALGORITHM COEFFS SLIDERS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 sm:p-6">
              
              <div className="space-y-4 lg:col-span-2">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[var(--accent-gold)]" />
                  <h3 className="font-display font-black text-sm text-[var(--text-primary)] leading-none mt-0.5">
                    Interactive Signal Weight coefficients
                  </h3>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Toggle variables to adjust priority in ranking equations. Balance retention over raw downloads to give hidden gems an equal footing, or reward authors for consistent releases.
                </p>

                {/* SLIDERS MATRIX */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
                  
                  {/* Retention Weight */}
                  <div className="space-y-2 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900">
                    <div className="flex justify-between">
                      <span className="font-bold">Reader Retention Factor</span>
                      <strong className="text-[var(--accent-gold)] font-mono">{weightRetention}%</strong>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={50}
                      value={weightRetention}
                      onChange={(e) => setWeightRetention(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-gold)] h-1 rounded-lg bg-zinc-800"
                    />
                    <span className="text-[9px] text-[var(--text-muted)]">Weighted by % of readers continuing to chapter 10</span>
                  </div>

                  {/* Rating Weight */}
                  <div className="space-y-2 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900">
                    <div className="flex justify-between">
                      <span className="font-bold">Average Star Rating</span>
                      <strong className="text-[var(--accent-gold)] font-mono">{weightRating}%</strong>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={50}
                      value={weightRating}
                      onChange={(e) => setWeightRating(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-gold)] h-1 rounded-lg bg-zinc-800"
                    />
                    <span className="text-[9px] text-[var(--text-muted)]">Weighted average score given by validated readers</span>
                  </div>

                  {/* Bookmarks Weight */}
                  <div className="space-y-2 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900">
                    <div className="flex justify-between">
                      <span className="font-bold">Library Bookmarks</span>
                      <strong className="text-[var(--accent-gold)] font-mono">{weightBookmarks}%</strong>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={50}
                      value={weightBookmarks}
                      onChange={(e) => setWeightBookmarks(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-gold)] h-1 rounded-lg bg-zinc-800"
                    />
                    <span className="text-[9px] text-[var(--text-muted)]">Ratio of total library pins over aggregate view volume</span>
                  </div>

                  {/* Consistency Weight */}
                  <div className="space-y-2 p-3 bg-zinc-950/40 rounded-xl border border-zinc-900">
                    <div className="flex justify-between">
                      <span className="font-bold">Author Consistency Index</span>
                      <strong className="text-[var(--accent-gold)] font-mono">{weightConsistency}%</strong>
                    </div>
                    <input 
                      type="range"
                      min={0}
                      max={50}
                      value={weightConsistency}
                      onChange={(e) => setWeightConsistency(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-gold)] h-1 rounded-lg bg-zinc-800"
                    />
                    <span className="text-[9px] text-[var(--text-muted)]">Penalizes long hiatuses, rewards steady release pacing</span>
                  </div>

                </div>
              </div>

              {/* ANTI-MANIPULATION PANEL */}
              <div className="bg-zinc-950/60 border border-zinc-850 rounded-xl p-4 space-y-4 text-xs">
                <div className="border-b border-zinc-800 pb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <h4 className="font-display font-black text-white uppercase tracking-wider text-[11px]">
                    Shield Core (Anti-Bot)
                  </h4>
                </div>

                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  Protects rankings integrity from bot Farms, automated scrapers, and spam clicking manipulations.
                </p>

                {/* Bot Shield Switch */}
                <div className="flex items-center justify-between p-2.5 bg-zinc-900/40 rounded-lg">
                  <div>
                    <span className="font-bold block">Duplicate Filter</span>
                    <span className="text-[9px] text-[var(--text-muted)]">Filter identical IP clicks</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsBotProtectionActive(!isBotProtectionActive);
                      onTriggerToast('warning', 'Shield Modulated', isBotProtectionActive ? 'Bot shielding bypassed.' : 'Active digital shield deployed.');
                    }}
                    className="text-[var(--accent-gold)] hover:scale-105 transition-transform"
                  >
                    {isBotProtectionActive ? (
                      <ToggleRight className="w-7 h-7 text-[var(--accent-gold)]" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-[var(--text-muted)]" />
                    )}
                  </button>
                </div>

                {/* Click Deduplication */}
                <div className="flex items-center justify-between p-2.5 bg-zinc-900/40 rounded-lg">
                  <div>
                    <span className="font-bold block">Rapid-Click Threshold</span>
                    <span className="text-[9px] text-[var(--text-muted)]">Ignore clicks &lt; 2s intervals</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsDeduplicationActive(!isDeduplicationActive);
                      onTriggerToast('info', 'Threshold Modified', 'Rapid interaction deduplication updated.');
                    }}
                    className="text-[var(--accent-gold)] hover:scale-105 transition-transform"
                  >
                    {isDeduplicationActive ? (
                      <ToggleRight className="w-7 h-7 text-[var(--accent-gold)]" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-[var(--text-muted)]" />
                    )}
                  </button>
                </div>

                {/* Fairness proof stat */}
                <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
                  <span>Detected Bot Attempts:</span>
                  <strong className="text-red-400">142 hits/hr</strong>
                </div>

              </div>

            </div>

            {/* PERFORMANCE ANALYSIS OR REVIEWS STATISTICS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-4 bg-zinc-900/20 border border-[var(--border-color)] rounded-2xl space-y-2">
                <span className="text-[9px] font-mono text-[var(--accent-gold)] uppercase tracking-wider block">Algorithmic Fairness Indicator</span>
                <div className="flex justify-between items-baseline">
                  <strong className="text-xl font-display font-black text-white">0.89 Gini</strong>
                  <span className="text-[10px] text-emerald-400 font-mono">Perfect Balance</span>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                  Our Gini index measures the diversity and equal distribution of visibility between established titles and young rising authors.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/20 border border-[var(--border-color)] rounded-2xl space-y-2">
                <span className="text-[9px] font-mono text-[var(--accent-gold)] uppercase tracking-wider block">Simulated Queries Processed</span>
                <div className="flex justify-between items-baseline">
                  <strong className="text-xl font-display font-black text-white">41,200/day</strong>
                  <span className="text-[10px] text-purple-400 font-mono">Load Stable</span>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                  Real-time database indexes cache matching scoring vectors to prevent database CPU lag under peak heavy loads.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/20 border border-[var(--border-color)] rounded-2xl space-y-2">
                <span className="text-[9px] font-mono text-[var(--accent-gold)] uppercase tracking-wider block">Validation & Security Checks</span>
                <div className="flex justify-between items-baseline">
                  <strong className="text-xl font-display font-black text-white">100% Secure</strong>
                  <span className="text-[10px] text-emerald-400 font-mono">Audit Passed</span>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                  Every recommendation factor prevents bias while delivering deep structural synchronization for custom user preferences.
                </p>
              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
