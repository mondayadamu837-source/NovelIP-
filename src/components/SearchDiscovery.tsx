import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Filter, Grid, List, Clock, Star, Eye, BookOpen, Heart, 
  Sparkles, RotateCcw, TrendingUp, Compass, HelpCircle, Activity, 
  Award, CornerDownRight, MoreHorizontal, X, ChevronDown, ChevronUp, 
  Trash2, Plus, SlidersHorizontal, AlertCircle, Check, Layers, 
  ShieldCheck, History, User, FolderPlus, Bell, BookMarked, Sliders, ArrowUpRight
} from 'lucide-react';

// Extracted type representing the highly detailed Novel format for Discovery
interface DiscoveryNovel {
  id: string;
  title: string;
  author: string;
  category: string;
  categoryDesc: string;
  rating: number;
  wordCount: string;
  wordCountNum: number; // For advanced filtering
  chapters: number;
  views: string;
  viewsNum: number; // For advanced filtering
  synopsis: string;
  coverImage: string;
  tags: string[];
  tier: 'Legendary' | 'Epic' | 'Rare' | 'Common';
  releaseDate: string; // ISO date format or short relative
  lastUpdated: string;
  lastUpdatedTimeValue: number; // Hours ago for sorting
  characters: string[];
  worldTerms: string[];
  status: 'Ongoing' | 'Completed' | 'Hiatus';
  language: 'English' | 'Translated' | 'Traditional Chinese';
  contentRating: 'Everyone' | 'Teen' | '18+' | 'Restricted';
  ageRating: 'All Ages' | '13+' | '17+' | '18+';
  followers: number;
  staffPick: boolean;
  risingStar: boolean;
}

// Full dataset for Search & Discovery
const NOVELS_DATABASE: DiscoveryNovel[] = [
  {
    id: 'd-1',
    title: 'A Sage Rising from the Mud',
    author: 'Grandmaster Void',
    category: 'Xianxia',
    categoryDesc: 'Immortal Cultivation',
    rating: 4.9,
    wordCount: '840k',
    wordCountNum: 840000,
    chapters: 342,
    views: '1.2M',
    viewsNum: 1200000,
    synopsis: 'Born with a severed meridian in the lowest mortal realm, Lu Chen stumbles upon an ancient bronze cauldron that refines spiritual mud into Sovereign Pills. Watch his ascent from a mud-digger to the ruler of the Azure Cloud Sect.',
    coverImage: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
    tags: ['Reincarnation', 'Alchemy', 'Sect Wars', 'Overpowered'],
    tier: 'Legendary',
    releaseDate: '2026-07-10',
    lastUpdated: '2 hours ago',
    lastUpdatedTimeValue: 2,
    characters: ['Lu Chen', 'Elder Lin', 'Sect Master Gu'],
    worldTerms: ['Celestial Earth Cauldron', 'Azure Cloud Sect', 'Spiritual Sea', 'Qi Condensation'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Teen',
    ageRating: '13+',
    followers: 48900,
    staffPick: true,
    risingStar: false
  },
  {
    id: 'd-2',
    title: 'Nanotech Sword Sovereign',
    author: 'Cyber Quill',
    category: 'Sci-Fi Cultivation',
    categoryDesc: 'Nanotech Qi',
    rating: 4.75,
    wordCount: '450k',
    wordCountNum: 450000,
    chapters: 180,
    views: '640K',
    viewsNum: 640000,
    synopsis: 'In a neon-drenched cyberpunk District 9 metropolis, low-level data courier Ken inherits an ancient AI chip simulating 10,000 years of immortal sword techniques. He channels high-frequency quantum sword intent through cybernetic pathways.',
    coverImage: 'bg-gradient-to-br from-slate-900 via-zinc-800 to-indigo-950',
    tags: ['Cyberpunk', 'System', 'Overpowered', 'Technology'],
    tier: 'Epic',
    releaseDate: '2026-07-12',
    lastUpdated: '1 day ago',
    lastUpdatedTimeValue: 24,
    characters: ['Ken', 'Synth Alchemist', 'Agent Smith'],
    worldTerms: ['District 9', 'Quantum Sword Intent', 'Nanobots', 'Meridian Nodes'],
    status: 'Ongoing',
    language: 'English',
    contentRating: '18+',
    ageRating: '18+',
    followers: 12100,
    staffPick: false,
    risingStar: true
  },
  {
    id: 'd-3',
    title: 'My Sect is Full of Gods',
    author: 'Spiritual Ink',
    category: 'Kingdom Building',
    categoryDesc: 'Strategy & Wars',
    rating: 4.82,
    wordCount: '1.5M',
    wordCountNum: 1500000,
    chapters: 610,
    views: '3.4M',
    viewsNum: 3400000,
    synopsis: 'Transported to the dying Spirit Fog Mountain with an infinite recruit system that summons cosmic deities, Ye Xuan recruits Thor the Thunder God and Odin to rebuild the supreme nine heavens. A comedic and strategic masterpiece.',
    coverImage: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900',
    tags: ['Sect Building', 'Comedy', 'Strategy', 'Mythology'],
    tier: 'Legendary',
    releaseDate: '2026-07-01',
    lastUpdated: '3 days ago',
    lastUpdatedTimeValue: 72,
    characters: ['Ye Xuan', 'Thor', 'Odin', 'Lin Dong'],
    worldTerms: ['Infinite Deity Recruitment', 'Spirit Fog Mountain', 'Nine Heavens', 'Divine Essence'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Everyone',
    ageRating: 'All Ages',
    followers: 89300,
    staffPick: true,
    risingStar: false
  },
  {
    id: 'd-4',
    title: 'Path of the Celestial Alchemist',
    author: 'Hermit Pillmaster',
    category: 'Xianxia',
    categoryDesc: 'Immortal Cultivation',
    rating: 4.6,
    wordCount: '320k',
    wordCountNum: 320000,
    chapters: 124,
    views: '180K',
    viewsNum: 180000,
    synopsis: 'Fleeing his destroyed alchemical clan, a young herbalist finds a sentient Celestial Furnace that consumes legendary herbal souls to produce flawless core-tempering elixir pills.',
    coverImage: 'bg-gradient-to-br from-amber-950 via-amber-900 to-stone-900',
    tags: ['Alchemy', 'Fallen Clan', 'Vengeance', 'Pill Refining'],
    tier: 'Rare',
    releaseDate: '2026-07-14',
    lastUpdated: 'Just now',
    lastUpdatedTimeValue: 0.1,
    characters: ['Lin Dong', 'Elder Yao', 'Consort Xue'],
    worldTerms: ['Celestial Furnace', 'Pill Tribulation', 'Soul Forging', 'Elysian Valley'],
    status: 'Ongoing',
    language: 'Translated',
    contentRating: 'Teen',
    ageRating: '13+',
    followers: 5400,
    staffPick: false,
    risingStar: true
  },
  {
    id: 'd-5',
    title: 'Shadow Monarch of the Abyss',
    author: 'Abyssal Scribe',
    category: 'Xuanhuan',
    categoryDesc: 'Eastern Fantasy',
    rating: 4.88,
    wordCount: '1.1M',
    wordCountNum: 1100000,
    chapters: 480,
    views: '2.1M',
    viewsNum: 2100000,
    synopsis: 'Banished to the Abyssal Sea after losing his royal crown, a deposed dark prince binds his soul lineage to the ancient Shadow Monarch, unleashing infinite shadow soldiers and forbidden necromancy attributes.',
    coverImage: 'bg-gradient-to-br from-violet-950 via-neutral-900 to-fuchsia-950',
    tags: ['Dark Fantasy', 'Necromancy', 'Prince', 'Overpowered'],
    tier: 'Legendary',
    releaseDate: '2026-07-08',
    lastUpdated: '5 hours ago',
    lastUpdatedTimeValue: 5,
    characters: ['Prince Ji', 'General Shadow', 'Abyss Dragon'],
    worldTerms: ['Abyssal Sea', 'Shadow Monarch Sovereign', 'Soul Summon', 'Void Palace'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Restricted',
    ageRating: '17+',
    followers: 41200,
    staffPick: false,
    risingStar: false
  },
  {
    id: 'd-6',
    title: 'Eldritch Chef in a Magic Sect',
    author: 'Gourmet Soul',
    category: 'Slice of Life',
    categoryDesc: 'Cosy Fantasy',
    rating: 4.79,
    wordCount: '280k',
    wordCountNum: 280000,
    chapters: 110,
    views: '310K',
    viewsNum: 310000,
    synopsis: 'Reincarnated with an cooking alchemy system that converts terrifying Cthulhu-like monsters into delicious, Qi-restoring spicy hotpots. Chef Jiang establishes an immortal cozy tavern right outside the Divine Sword Sect.',
    coverImage: 'bg-gradient-to-br from-orange-950 via-rose-900 to-amber-950',
    tags: ['Cooking', 'Humor', 'Cosy', 'System'],
    tier: 'Epic',
    releaseDate: '2026-07-13',
    lastUpdated: '2 days ago',
    lastUpdatedTimeValue: 48,
    characters: ['Chef Jiang', 'Gluttonous Sword Saint', 'Xiao Tang'],
    worldTerms: ['Eldritch Hotpot', 'Divine Sword Sect', 'Spicy Qi', 'Tavern Array'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Everyone',
    ageRating: 'All Ages',
    followers: 9800,
    staffPick: true,
    risingStar: false
  },
  {
    id: 'd-7',
    title: 'The Sovereign’s Core',
    author: 'Immortal Weaver',
    category: 'Xuanhuan',
    categoryDesc: 'Eastern Fantasy',
    rating: 4.67,
    wordCount: '920k',
    wordCountNum: 920000,
    chapters: 390,
    views: '840K',
    viewsNum: 840000,
    synopsis: 'Wang Wei wakes up with a fractured soul in the Crimson Cloud Sect. Relying on an incomplete sacred text of the Nine Heavens, he develops a dual Violet Palace core to harness both yin and yang cosmic fire currents.',
    coverImage: 'bg-gradient-to-br from-rose-950 via-purple-950 to-indigo-950',
    tags: ['Martial Arts', 'Overpowered', 'Vengeance', 'Dual Cultivation'],
    tier: 'Epic',
    releaseDate: '2026-07-03',
    lastUpdated: '12 hours ago',
    lastUpdatedTimeValue: 12,
    characters: ['Wang Wei', 'Grand Elder Wu', 'Lotus Saintess'],
    worldTerms: ['Violet Palace', 'Golden Core', 'Yin Yang Flame', 'Sovereign Tribune'],
    status: 'Completed',
    language: 'Translated',
    contentRating: 'Teen',
    ageRating: '13+',
    followers: 18400,
    staffPick: false,
    risingStar: false
  },
  {
    id: 'd-8',
    title: 'Mech Cultivator: Hyper Qi',
    author: 'Iron Daoist',
    category: 'Sci-Fi Cultivation',
    categoryDesc: 'Mecha & Gears',
    rating: 4.58,
    wordCount: '580k',
    wordCountNum: 580000,
    chapters: 220,
    views: '110K',
    viewsNum: 110000,
    synopsis: 'In the Year 4099, traditional Qi energy is integrated with antimatter propulsion reactors. Mechanic Ray builds an illegal Obsidian Mech suit, running a custom spiritual firmware to ascend outer orbit realms.',
    coverImage: 'bg-gradient-to-br from-zinc-900 via-indigo-950 to-emerald-950',
    tags: ['Technology', 'Mecha', 'System', 'Space Opera'],
    tier: 'Rare',
    releaseDate: '2026-07-06',
    lastUpdated: '1 week ago',
    lastUpdatedTimeValue: 168,
    characters: ['Ray', 'AI Companion Eva', 'Marshal Zhao'],
    worldTerms: ['Obsidian Mech', 'Hyper Qi Drive', 'Antimatter Elixir', 'Orbit Ascension'],
    status: 'Completed',
    language: 'English',
    contentRating: 'Everyone',
    ageRating: 'All Ages',
    followers: 3200,
    staffPick: false,
    risingStar: true
  },
  {
    id: 'd-9',
    title: 'Empress of the Frozen Lotus',
    author: 'Jade Ink',
    category: 'Romance',
    categoryDesc: 'Cross-realm bounds',
    rating: 4.85,
    wordCount: '620k',
    wordCountNum: 620000,
    chapters: 290,
    views: '1.1M',
    viewsNum: 1100000,
    synopsis: 'Reincarnated as a disgraced noble daughter in the Ice Phoenix Sect, Xue Lan must survive political conspiracies of the imperial dynastic court while mastering the forbidden cold-flame sovereign mandate.',
    coverImage: 'bg-gradient-to-br from-cyan-950 via-blue-900 to-fuchsia-950',
    tags: ['Reincarnation', 'Female Lead', 'Romance', 'Court Intrigue'],
    tier: 'Legendary',
    releaseDate: '2026-07-11',
    lastUpdated: '4 hours ago',
    lastUpdatedTimeValue: 4,
    characters: ['Xue Lan', 'Lord Feng', 'Princess Qi'],
    worldTerms: ['Ice Phoenix Sect', 'Frozen Lotus Valley', 'Cold-Flame Mandate', 'Dragon Dynasty'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Teen',
    ageRating: '13+',
    followers: 38200,
    staffPick: true,
    risingStar: false
  },
  {
    id: 'd-10',
    title: 'Demon Sovereign’s Wine Tavern',
    author: 'Drunken Immortal',
    category: 'Slice of Life',
    categoryDesc: 'Cosy & Alchemy',
    rating: 4.72,
    wordCount: '310k',
    wordCountNum: 310000,
    chapters: 145,
    views: '95K',
    viewsNum: 95000,
    synopsis: 'The terrifying Demon Monarch retires in disguise as an old tavern barkeep, brewing magical Peach Blossom wine that unknowingly treats severed meridians and helps wandering cultivators achieve instant enlightenment.',
    coverImage: 'bg-gradient-to-br from-amber-950 via-stone-900 to-amber-900',
    tags: ['Cooking', 'Cosy', 'Martial Arts', 'Overpowered'],
    tier: 'Rare',
    releaseDate: '2026-07-14',
    lastUpdated: '8 hours ago',
    lastUpdatedTimeValue: 8,
    characters: ['Master Jiu', 'Princess Lin', 'Sword Saint Bai'],
    worldTerms: ['Peach Blossom Wine', 'Drunken Sword', 'Demonic Retreat', 'Heart Tribulation'],
    status: 'Ongoing',
    language: 'Traditional Chinese',
    contentRating: 'Teen',
    ageRating: '17+',
    followers: 4600,
    staffPick: false,
    risingStar: false
  },
  {
    id: 'd-11',
    title: 'Chronicles of the Soul Devourer',
    author: 'Dark Sage',
    category: 'Horror',
    categoryDesc: 'Eldritch Cults',
    rating: 4.62,
    wordCount: '490k',
    wordCountNum: 490000,
    chapters: 195,
    views: '74K',
    viewsNum: 74000,
    synopsis: 'Forced to practice the dark Soul Refining Stream arts, Wu Sheng absorbs the fragments of ancient dead gods, constantly battling mental corruption and physical mutations in a race to conquer the Necromantic Citadel.',
    coverImage: 'bg-gradient-to-br from-neutral-950 via-purple-950 to-neutral-900',
    tags: ['Dark Fantasy', 'Necromancy', 'Horror', 'Eldritch'],
    tier: 'Rare',
    releaseDate: '2026-07-02',
    lastUpdated: '3 days ago',
    lastUpdatedTimeValue: 72,
    characters: ['Wu Sheng', 'Eldritch King', 'Scribe Tan'],
    worldTerms: ['Soul Refining Stream', 'Necromantic Citadel', 'God Residue', 'Grave Dust Array'],
    status: 'Ongoing',
    language: 'English',
    contentRating: 'Restricted',
    ageRating: '18+',
    followers: 2900,
    staffPick: false,
    risingStar: false
  },
  {
    id: 'd-12',
    title: 'The Great Alchemical Era',
    author: 'Master Cauldron',
    category: 'Xianxia',
    categoryDesc: 'Pill Refining Saga',
    rating: 4.45,
    wordCount: '190k',
    wordCountNum: 190000,
    chapters: 95,
    views: '35K',
    viewsNum: 35000,
    synopsis: 'A modern chemical engineer is transmigrated into the body of an apprentice pill-refiner, using thermodynamics and modern molecular structures to design revolutionary low-impurity cultivation serums.',
    coverImage: 'bg-gradient-to-br from-teal-950 via-zinc-900 to-amber-950',
    tags: ['Alchemy', 'System', 'Humor', 'Pill Refining'],
    tier: 'Common',
    releaseDate: '2026-07-13',
    lastUpdated: '1 day ago',
    lastUpdatedTimeValue: 24,
    characters: ['Song Yang', 'Elder Pill-Demon', 'Apothecary Zhao'],
    worldTerms: ['Thermodynamic Crucible', 'Cultivation Serum', 'Molecular Qi', 'Focal Array'],
    status: 'Hiatus',
    language: 'English',
    contentRating: 'Everyone',
    ageRating: 'All Ages',
    followers: 1200,
    staffPick: false,
    risingStar: true
  }
];

// Seed list of all unique tags in the database for users to filter on
const ALL_TAGS_SEED = [
  'Alchemy', 'Reincarnation', 'Sect Wars', 'Overpowered', 
  'Cyberpunk', 'System', 'Technology', 'Sect Building', 
  'Comedy', 'Strategy', 'Mythology', 'Fallen Clan', 
  'Vengeance', 'Pill Refining', 'Dark Fantasy', 'Necromancy', 
  'Prince', 'Cooking', 'Humor', 'Cosy', 'Martial Arts', 
  'Dual Cultivation', 'Mecha', 'Space Opera', 'Female Lead', 
  'Court Intrigue', 'Horror', 'Eldritch'
];

interface SearchDiscoveryProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
  onNovelSelect?: (title: string) => void;
}

export default function SearchDiscovery({ onTriggerToast, onNovelSelect }: SearchDiscoveryProps) {
  // Navigation / Mode Switch
  // 'discover' show the feed grids (trending, gems, staff picks, custom recommendations)
  // 'search' shows active lists, filter parameters, grids/lists
  const [activeTab, setActiveTab] = useState<'discover' | 'results'>('discover');

  // Input states
  const [searchQuery, setSearchQuery] = useState('');
  const [showAutoComplete, setShowAutoComplete] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('novel_search_history');
    return saved ? JSON.parse(saved) : ['cauldron', 'alchemy', 'nanotech', 'necromancy'];
  });

  // Trending terms constant
  const TRENDING_SEARCHES = ['cauldron', 'system', 'alchemy', 'cooking', 'cyberpunk', 'dark fantasy'];

  // Advanced filters state
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [selectedContentRating, setSelectedContentRating] = useState<string>('All');
  const [selectedAgeRating, setSelectedAgeRating] = useState<string>('All');
  
  // Counts / numeric ranges
  const [chapterFilter, setChapterFilter] = useState<string>('All'); // 'All', '<50', '50-200', '200-500', '500+'
  const [wordFilter, setWordFilter] = useState<string>('All'); // 'All', '<100k', '100k-500k', '500k-1M', '1M+'
  const [lastUpdatedFilter, setLastUpdatedFilter] = useState<string>('All'); // 'All', '24h', 'week', 'month'
  const [minimumRating, setMinimumRating] = useState<number>(0); // 0, 3.5, 4.0, 4.5
  
  // Sorting options
  const [sortBy, setSortBy] = useState<string>('Popularity'); // 'Popularity' (views), 'Rating', 'ReleaseDate', 'WordCount', 'LastUpdated'
  
  // Visual layout selection
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  // Interactive Recommendation Engine sliders State
  const [weightGenre, setWeightGenre] = useState<number>(80);
  const [weightWordCount, setWeightWordCount] = useState<number>(40);
  const [weightRating, setWeightRating] = useState<number>(60);
  const [weightBookmarks, setWeightBookmarks] = useState<number>(50);
  const [completionTarget, setCompletionTarget] = useState<string>('Flexible'); // 'Flexible' | 'Prioritize Completed'
  const [mockReadingHistory, setMockReadingHistory] = useState<string>('A Sage Rising from the Mud');
  
  // Pagination & infinite scroll states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 4;
  const [isInfiniteLoading, setIsInfiniteLoading] = useState(false);
  const [infiniteScrollCount, setInfiniteScrollCount] = useState<number>(4); // initial items count loaded for simulated infinite scroll
  const [searchExecutionLatency, setSearchExecutionLatency] = useState<number>(2); // mock ms latency counter

  const autocompleteRef = useRef<HTMLDivElement>(null);

  // Close autocomplete on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (autocompleteRef.current && !autocompleteRef.current.contains(event.target as Node)) {
        setShowAutoComplete(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update history in localStorage
  const saveSearchHistory = (newHistory: string[]) => {
    setSearchHistory(newHistory);
    localStorage.setItem('novel_search_history', JSON.stringify(newHistory));
  };

  // Add search term to history
  const handleAddSearchTerm = (term: string) => {
    const trimmed = term.trim().toLowerCase();
    if (!trimmed) return;
    const filtered = searchHistory.filter(item => item !== trimmed);
    const updated = [trimmed, ...filtered].slice(0, 8); // limit to 8
    saveSearchHistory(updated);
  };

  // Clear search term
  const handleRemoveHistoryItem = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = searchHistory.filter(item => item !== term);
    saveSearchHistory(updated);
    onTriggerToast('info', 'Memory Cleared', `"${term}" dissolved from your search footprints.`);
  };

  const handleClearAllHistory = () => {
    saveSearchHistory([]);
    onTriggerToast('info', 'Mind Voided', 'All search footsteps dissolved into the ether.');
  };

  // Execute explicit search trigger
  const triggerSearch = (queryText: string) => {
    const startTime = performance.now();
    setSearchQuery(queryText);
    handleAddSearchTerm(queryText);
    setShowAutoComplete(false);
    setActiveTab('results');
    setCurrentPage(1);
    setInfiniteScrollCount(4);
    
    // Simulate natural search indexing performance latency
    const endTime = performance.now();
    setSearchExecutionLatency(Math.max(1, Math.round((endTime - startTime) * 10) / 10));
    onTriggerToast('success', 'Celestial Index Queried', `Summoned scriptures containing: "${queryText}"`);
  };

  // Resets advanced filters
  const resetAllFilters = () => {
    setSelectedGenres([]);
    setSelectedTags([]);
    setSelectedStatus('All');
    setSelectedLanguage('All');
    setSelectedContentRating('All');
    setSelectedAgeRating('All');
    setChapterFilter('All');
    setWordFilter('All');
    setLastUpdatedFilter('All');
    setMinimumRating(0);
    setSortBy('Popularity');
    setCurrentPage(1);
    setInfiniteScrollCount(4);
    onTriggerToast('info', 'Matrix Cleared', 'Advanced search parameters realigned to the primary Dao state.');
  };

  // AUTO-COMPLETE GENERATOR
  const autocompleteSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    
    const results: { text: string; type: 'title' | 'author' | 'tag' | 'character' }[] = [];

    NOVELS_DATABASE.forEach(novel => {
      // Title match
      if (novel.title.toLowerCase().includes(q)) {
        results.push({ text: novel.title, type: 'title' });
      }
      // Author match
      if (novel.author.toLowerCase().includes(q) && !results.some(r => r.text === novel.author)) {
        results.push({ text: novel.author, type: 'author' });
      }
      // Character match
      novel.characters.forEach(char => {
        if (char.toLowerCase().includes(q) && !results.some(r => r.text === char)) {
          results.push({ text: char, type: 'character' });
        }
      });
      // Tag match
      novel.tags.forEach(tag => {
        if (tag.toLowerCase().includes(q) && !results.some(r => r.text === tag)) {
          results.push({ text: tag, type: 'tag' });
        }
      });
    });

    return results.slice(0, 5); // top 5 suggestions
  }, [searchQuery]);

  // ADVANCED SEARCH & FILTERING ENGINE
  const filteredAndSortedNovels = useMemo(() => {
    const startTime = performance.now();
    
    let result = NOVELS_DATABASE.filter(novel => {
      // 1. Global Query string match (title, author, characters, synopsis, tags, worldTerms)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = novel.title.toLowerCase().includes(q);
        const matchesAuthor = novel.author.toLowerCase().includes(q);
        const matchesSynopsis = novel.synopsis.toLowerCase().includes(q);
        const matchesCategory = novel.category.toLowerCase().includes(q);
        const matchesTags = novel.tags.some(tag => tag.toLowerCase().includes(q));
        const matchesCharacters = novel.characters.some(char => char.toLowerCase().includes(q));
        const matchesWorldTerms = novel.worldTerms.some(term => term.toLowerCase().includes(q));

        if (!matchesTitle && !matchesAuthor && !matchesSynopsis && !matchesCategory && !matchesTags && !matchesCharacters && !matchesWorldTerms) {
          return false;
        }
      }

      // 2. Genres filter (OR logic if multiple selected)
      if (selectedGenres.length > 0) {
        if (!selectedGenres.includes(novel.category)) {
          return false;
        }
      }

      // 3. Tags filter (AND logic - must have all selected tags)
      if (selectedTags.length > 0) {
        const hasAllTags = selectedTags.every(selectedTag => novel.tags.includes(selectedTag));
        if (!hasAllTags) {
          return false;
        }
      }

      // 4. Status
      if (selectedStatus !== 'All' && novel.status !== selectedStatus) {
        return false;
      }

      // 5. Language
      if (selectedLanguage !== 'All' && novel.language !== selectedLanguage) {
        return false;
      }

      // 6. Content Rating
      if (selectedContentRating !== 'All' && novel.contentRating !== selectedContentRating) {
        return false;
      }

      // 7. Age Rating
      if (selectedAgeRating !== 'All' && novel.ageRating !== selectedAgeRating) {
        return false;
      }

      // 8. Chapter Count Filter
      if (chapterFilter !== 'All') {
        const ch = novel.chapters;
        if (chapterFilter === '<50' && ch >= 50) return false;
        if (chapterFilter === '50-200' && (ch < 50 || ch > 200)) return false;
        if (chapterFilter === '200-500' && (ch < 200 || ch > 500)) return false;
        if (chapterFilter === '500+' && ch <= 500) return false;
      }

      // 9. Word Count Filter
      if (wordFilter !== 'All') {
        const wc = novel.wordCountNum;
        if (wordFilter === '<100k' && wc >= 100000) return false;
        if (wordFilter === '100k-500k' && (wc < 100000 || wc > 500000)) return false;
        if (wordFilter === '500k-1M' && (wc < 500000 || wc > 1000000)) return false;
        if (wordFilter === '1M+' && wc <= 1000000) return false;
      }

      // 10. Last Updated Filter
      if (lastUpdatedFilter !== 'All') {
        const hours = novel.lastUpdatedTimeValue;
        if (lastUpdatedFilter === '24h' && hours > 24) return false;
        if (lastUpdatedFilter === 'week' && hours > 168) return false;
        if (lastUpdatedFilter === 'month' && hours > 720) return false;
      }

      // 11. Minimum Rating
      if (novel.rating < minimumRating) {
        return false;
      }

      return true;
    });

    // 12. SORTING ENGINE
    result.sort((a, b) => {
      if (sortBy === 'Rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'ReleaseDate') {
        return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
      }
      if (sortBy === 'WordCount') {
        return b.wordCountNum - a.wordCountNum;
      }
      if (sortBy === 'LastUpdated') {
        return a.lastUpdatedTimeValue - b.lastUpdatedTimeValue; // smaller is fresher
      }
      // Default: Popularity (views)
      return b.viewsNum - a.viewsNum;
    });

    const endTime = performance.now();
    // Keep index calculations tracked for hardware rendering display
    return result;
  }, [
    searchQuery, selectedGenres, selectedTags, selectedStatus, 
    selectedLanguage, selectedContentRating, selectedAgeRating, 
    chapterFilter, wordFilter, lastUpdatedFilter, minimumRating, sortBy
  ]);

  // PAGINATION DIVISION
  const totalPages = Math.ceil(filteredAndSortedNovels.length / itemsPerPage);
  const paginatedNovels = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedNovels.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedNovels, currentPage]);

  // SIMULATED INFINITE SCROLL ACTIONS
  const handleLoadMoreInfinite = () => {
    setIsInfiniteLoading(true);
    setTimeout(() => {
      setInfiniteScrollCount(prev => Math.min(filteredAndSortedNovels.length, prev + 4));
      setIsInfiniteLoading(false);
      onTriggerToast('info', 'Chamber Unlocked', 'Dug deeper into the scriptural database archives...');
    }, 600);
  };

  const infiniteNovelsList = useMemo(() => {
    return filteredAndSortedNovels.slice(0, infiniteScrollCount);
  }, [filteredAndSortedNovels, infiniteScrollCount]);

  // INTERACTIVE RECOMMENDATION ENGINE COMPUTATION
  // Calculates compatibility score of each novel in the database relative to user slider parameters
  const recommendedNovels = useMemo(() => {
    const activeHistoryBook = NOVELS_DATABASE.find(n => n.title === mockReadingHistory) || NOVELS_DATABASE[0];

    const scored = NOVELS_DATABASE.map(novel => {
      // 1. Same category bonus (weightGenre slider determines value)
      let score = 0;
      if (novel.category === activeHistoryBook.category) {
        score += (weightGenre * 1.5);
      } else {
        // partial category synergy
        score += (weightGenre * 0.2);
      }

      // 2. Word Count affinity (closeness to history book size)
      const sizeDifferenceRatio = Math.abs(novel.wordCountNum - activeHistoryBook.wordCountNum) / activeHistoryBook.wordCountNum;
      const sizeClosenessScore = Math.max(0, 1 - sizeDifferenceRatio) * weightWordCount;
      score += sizeClosenessScore;

      // 3. Rating focus multiplier
      score += (novel.rating - 4.0) * 10 * weightRating;

      // 4. Followers/Bookmarks loyalty calculation
      const popularityRatio = Math.min(100000, novel.followers) / 100000;
      score += popularityRatio * weightBookmarks;

      // 5. Completion target
      if (completionTarget === 'Prioritize Completed' && novel.status === 'Completed') {
        score += 80;
      }

      // 6. Avoid recommending the active book itself
      if (novel.title === activeHistoryBook.title) {
        score = -999;
      }

      return {
        novel,
        compatibilityScore: Math.max(0, Math.round(score))
      };
    });

    scored.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
    return scored.slice(0, 4); // top 4 recommendations
  }, [mockReadingHistory, weightGenre, weightWordCount, weightRating, weightBookmarks, completionTarget]);

  // DISCOVERY HOME FEED SECTIONS
  // staff picks (staffPick: true)
  const staffPicks = useMemo(() => {
    return NOVELS_DATABASE.filter(n => n.staffPick);
  }, []);

  // hidden gems: high rating, lower views
  const hiddenGems = useMemo(() => {
    return NOVELS_DATABASE.filter(n => n.rating >= 4.6 && n.viewsNum < 500000 && !n.staffPick).slice(0, 4);
  }, []);

  // rising authors: risingStar: true
  const risingAuthors = useMemo(() => {
    return NOVELS_DATABASE.filter(n => n.risingStar).slice(0, 4);
  }, []);

  // trending today: highest views/scores
  const trendingToday = useMemo(() => {
    return [...NOVELS_DATABASE].sort((a, b) => b.viewsNum - a.viewsNum).slice(0, 4);
  }, []);

  // KEYWORD HIGHLIGHT HELPER FUNCTION
  const highlightTerm = (text: string, query: string) => {
    if (!query.trim() || !text) return <span>{text}</span>;
    
    const parts = text.split(new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() ? (
            <span key={i} className="text-[var(--accent-gold)] bg-amber-500/15 font-bold px-0.5 rounded border-b border-[var(--accent-gold)]/40">
              {part}
            </span>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  // Keyboard navigation support for accessibility
  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      triggerSearch(searchQuery);
    }
  };

  return (
    <div className="space-y-8 select-text text-[var(--text-primary)]" id="discovery-engine-root" role="region" aria-label="Novel Discovery Platform">
      
      {/* 1. ARCHITECTURAL HEADER & SEARCH HERO */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[10px] font-mono tracking-[0.25em] text-[var(--accent-gold)] uppercase font-black block">CELESTIAL LIBRARY COMPILER</span>
        <h2 className="font-display font-black text-2xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
          Search & Discover Scriptures
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          Traverse twelve epic web novels instantly. Search by alchemical recipes, legendary characters, dark system features, or customize the dynamic recommendation engine.
        </p>
      </div>

      {/* 2. DYNAMIC SEARCH CONTROL CENTER */}
      <div className="max-w-4xl mx-auto bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-6 space-y-4 relative z-40">
        
        {/* Real-time Global Search Input */}
        <div className="relative" ref={autocompleteRef}>
          <div className="absolute left-4 top-3.5 text-[var(--text-muted)]">
            <Search className="w-5 h-5 text-[var(--accent-gold)]" />
          </div>
          
          <input 
            type="text"
            className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] focus:border-[var(--accent-gold)]/70 focus:ring-2 focus:ring-[var(--accent-gold)]/10 text-sm py-3.5 pl-12 pr-28 rounded-xl placeholder-[var(--text-muted)] text-[var(--text-primary)] transition-all font-sans focus-visible:outline-hidden"
            placeholder="Search titles, authors ('Cyber Quill'), characters ('Lu Chen'), tags ('Alchemy') or terms..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowAutoComplete(true);
            }}
            onKeyDown={handleSearchKeyPress}
            aria-label="Global Scripture Search Bar"
            aria-autocomplete="list"
          />

          <div className="absolute right-3 top-2.5 flex items-center gap-2">
            {searchQuery && (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setShowAutoComplete(false);
                }}
                className="p-1 text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
                title="Reset search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <button 
              onClick={() => triggerSearch(searchQuery)}
              className="px-3.5 py-1.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white text-[11px] uppercase tracking-wider font-bold font-display rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
              aria-label="Trigger Search Query"
            >
              Query
            </button>
          </div>

          {/* Auto-complete dropdown list results */}
          <AnimatePresence>
            {showAutoComplete && autocompleteSuggestions.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute left-0 right-0 mt-2 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl shadow-2xl p-2 z-50 overflow-hidden"
              >
                <span className="px-3 py-1.5 text-[9px] font-mono uppercase text-[var(--accent-gold)] tracking-widest block border-b border-[var(--border-color)]/50">Suggested Cosmic Path</span>
                <div className="divide-y divide-[var(--border-color)]/35 text-xs">
                  {autocompleteSuggestions.map((s, idx) => (
                    <button 
                      key={idx}
                      onClick={() => triggerSearch(s.text)}
                      className="w-full text-left px-3 py-2.5 hover:bg-[var(--bg-primary)]/80 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[var(--text-muted)]">✦</span>
                        <span className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">{s.text}</span>
                      </div>
                      <span className="text-[9px] uppercase font-mono px-2 py-0.5 bg-zinc-800 text-[var(--text-muted)] rounded-md">
                        {s.type}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Search History & Trending Searches */}
        <div className="flex flex-col gap-3 text-xs border-t border-[var(--border-color)]/45 pt-4">
          
          {/* Historical Search Steps */}
          {searchHistory.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] flex items-center gap-1.5 mr-2">
                <History className="w-3.5 h-3.5 text-[var(--accent-purple)]" />
                History:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {searchHistory.map((hist, i) => (
                  <div 
                    key={i} 
                    onClick={() => triggerSearch(hist)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900/40 hover:bg-zinc-800/60 border border-zinc-800 rounded-lg text-[10px] text-[var(--text-secondary)] hover:text-white transition-all cursor-pointer group"
                  >
                    <span>{hist}</span>
                    <button 
                      onClick={(e) => handleRemoveHistoryItem(hist, e)}
                      className="p-0.5 rounded-full hover:bg-zinc-800 text-[var(--text-muted)] hover:text-red-400 cursor-pointer"
                      title="Clear from history"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
                
                <button 
                  onClick={handleClearAllHistory}
                  className="text-[9px] uppercase font-mono text-red-400 hover:text-red-500 font-bold tracking-wider px-2 py-1 transition-colors cursor-pointer"
                >
                  Void All
                </button>
              </div>
            </div>
          )}

          {/* Trending Today Tags */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] flex items-center gap-1.5 mr-2">
              <TrendingUp className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              Trending:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {TRENDING_SEARCHES.map((term, i) => (
                <button 
                  key={i}
                  onClick={() => triggerSearch(term)}
                  className="px-2.5 py-1 bg-[var(--bg-secondary)] hover:bg-[var(--accent-gold)]/15 border border-zinc-800/80 hover:border-[var(--accent-gold)]/30 rounded-lg text-[10px] font-mono font-bold text-[var(--accent-gold)] transition-all cursor-pointer"
                >
                  #{term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Filters Expand/Collapse Toggle Button */}
        <div className="flex justify-between items-center border-t border-[var(--border-color)]/45 pt-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                setActiveTab(activeTab === 'discover' ? 'results' : 'discover');
                onTriggerToast('info', 'Realm Shifted', activeTab === 'discover' ? 'Entering active scripture vault directory...' : 'Returning to the discovery temple page.');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'discover' 
                  ? 'bg-zinc-900 border border-zinc-800 text-[var(--text-secondary)] hover:text-white' 
                  : 'bg-amber-500/10 border border-amber-500/30 text-[var(--accent-gold)] font-bold'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              {activeTab === 'discover' ? "Show Search results" : "Return to Discovery Home"}
            </button>
          </div>

          <button 
            onClick={() => setShowFiltersPanel(prev => !prev)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all border cursor-pointer ${
              showFiltersPanel 
                ? 'bg-[var(--accent-purple)]/10 border-[var(--accent-purple)] text-[var(--accent-purple)]' 
                : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            Advanced Filters
            {showFiltersPanel ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        {/* 3. COLLAPSIBLE ADVANCED FILTERS SYSTEM PANEL */}
        <AnimatePresence>
          {showFiltersPanel && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-zinc-950/60 border border-zinc-800/60 rounded-xl p-4 sm:p-5 mt-4 space-y-5"
            >
              
              {/* Filter Matrix Columns */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs">
                
                {/* A. GENRES LIST */}
                <div className="space-y-2">
                  <h4 className="font-display font-black text-[10px] text-[var(--accent-gold)] uppercase tracking-wider">Genres Selection</h4>
                  <div className="space-y-1.5 max-h-[150px] overflow-y-auto pr-1">
                    {['Xianxia', 'Xuanhuan', 'Sci-Fi Cultivation', 'Kingdom Building', 'Romance', 'Slice of Life', 'Horror'].map(genre => {
                      const isChecked = selectedGenres.includes(genre);
                      return (
                        <label key={genre} className="flex items-center gap-2 cursor-pointer text-[11px] text-[var(--text-secondary)] hover:text-white select-none">
                          <input 
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              if (isChecked) {
                                setSelectedGenres(prev => prev.filter(g => g !== genre));
                              } else {
                                setSelectedGenres(prev => [...prev, genre]);
                              }
                              setActiveTab('results');
                            }}
                            className="rounded border-zinc-800 text-[var(--accent-purple)] bg-[var(--bg-secondary)] focus:ring-0 w-3.5 h-3.5"
                          />
                          <span>{genre}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* B. MULTI-TAGS SELECTION */}
                <div className="space-y-2">
                  <h4 className="font-display font-black text-[10px] text-[var(--accent-gold)] uppercase tracking-wider">Sacred Tags</h4>
                  <div className="space-y-1.5 max-h-[150px] overflow-y-auto pr-1">
                    {ALL_TAGS_SEED.slice(0, 10).map(tag => {
                      const isChecked = selectedTags.includes(tag);
                      return (
                        <label key={tag} className="flex items-center gap-2 cursor-pointer text-[11px] text-[var(--text-secondary)] hover:text-white select-none">
                          <input 
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              if (isChecked) {
                                setSelectedTags(prev => prev.filter(t => t !== tag));
                              } else {
                                setSelectedTags(prev => [...prev, tag]);
                              }
                              setActiveTab('results');
                            }}
                            className="rounded border-zinc-800 text-[var(--accent-purple)] bg-[var(--bg-secondary)] focus:ring-0 w-3.5 h-3.5"
                          />
                          <span>{tag}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* C. NUMERIC RANGES (CHAPTERS & WORDS) */}
                <div className="space-y-4">
                  
                  {/* Chapters */}
                  <div className="space-y-1.5">
                    <h4 className="font-display font-black text-[10px] text-[var(--accent-gold)] uppercase tracking-wider">Chapter Size</h4>
                    <select 
                      value={chapterFilter}
                      onChange={(e) => {
                        setChapterFilter(e.target.value);
                        setActiveTab('results');
                      }}
                      className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-2 text-xs focus:outline-none focus:border-[var(--accent-gold)] cursor-pointer text-[var(--text-secondary)]"
                    >
                      <option value="All">All Chapters</option>
                      <option value="<50">Under 50 scrolls</option>
                      <option value="50-200">50 - 200 scrolls</option>
                      <option value="200-500">200 - 500 scrolls</option>
                      <option value="500+">500+ celestial scrolls</option>
                    </select>
                  </div>

                  {/* Word Count */}
                  <div className="space-y-1.5">
                    <h4 className="font-display font-black text-[10px] text-[var(--accent-gold)] uppercase tracking-wider">Word Count Count</h4>
                    <select 
                      value={wordFilter}
                      onChange={(e) => {
                        setWordFilter(e.target.value);
                        setActiveTab('results');
                      }}
                      className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-2 text-xs focus:outline-none focus:border-[var(--accent-gold)] cursor-pointer text-[var(--text-secondary)]"
                    >
                      <option value="All">All Word Counts</option>
                      <option value="<100k">Under 100k words</option>
                      <option value="100k-500k">100k - 500k words</option>
                      <option value="500k-1M">500k - 1M words</option>
                      <option value="1M+">1M+ massive bounds</option>
                    </select>
                  </div>

                </div>

                {/* D. STATUS, RATING, LANGUAGE & METADATA */}
                <div className="space-y-4">
                  
                  {/* Status, Rating, and Language */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-mono text-[var(--text-muted)] block">Status</span>
                      <select 
                        value={selectedStatus}
                        onChange={(e) => {
                          setSelectedStatus(e.target.value);
                          setActiveTab('results');
                        }}
                        className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-1.5 text-[11px] focus:outline-none cursor-pointer"
                      >
                        <option value="All">All Status</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                        <option value="Hiatus">Hiatus</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-mono text-[var(--text-muted)] block">Language</span>
                      <select 
                        value={selectedLanguage}
                        onChange={(e) => {
                          setSelectedLanguage(e.target.value);
                          setActiveTab('results');
                        }}
                        className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-1.5 text-[11px] focus:outline-none cursor-pointer"
                      >
                        <option value="All">All Lang</option>
                        <option value="English">English</option>
                        <option value="Translated">Translated</option>
                        <option value="Traditional Chinese">Traditional</option>
                      </select>
                    </div>
                  </div>

                  {/* Min Rating Stars slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-display font-bold uppercase text-[var(--accent-gold)]">Min Stars Rating</span>
                      <strong className="text-amber-400 font-mono">★ {minimumRating || '0.0'}</strong>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="4.8" 
                      step="0.2"
                      value={minimumRating}
                      onChange={(e) => {
                        setMinimumRating(parseFloat(e.target.value));
                        setActiveTab('results');
                      }}
                      className="w-full accent-[var(--accent-gold)] h-1 rounded-full bg-zinc-800 cursor-pointer"
                    />
                  </div>

                  {/* Age recommendation & Content Level */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-[8px] uppercase font-mono text-[var(--text-muted)] block">Age Grade</span>
                      <select 
                        value={selectedAgeRating}
                        onChange={(e) => {
                          setSelectedAgeRating(e.target.value);
                          setActiveTab('results');
                        }}
                        className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-1 text-[10px] cursor-pointer"
                      >
                        <option value="All">All Ages</option>
                        <option value="All Ages">Everyone</option>
                        <option value="13+">13+ Teen</option>
                        <option value="17+">17+ Senior</option>
                        <option value="18+">18+ Restricted</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[8px] uppercase font-mono text-[var(--text-muted)] block">Content Rating</span>
                      <select 
                        value={selectedContentRating}
                        onChange={(e) => {
                          setSelectedContentRating(e.target.value);
                          setActiveTab('results');
                        }}
                        className="w-full bg-[var(--bg-secondary)] border border-zinc-800 rounded-lg p-1 text-[10px] cursor-pointer"
                      >
                        <option value="All">All Content</option>
                        <option value="Everyone">Everyone</option>
                        <option value="Teen">Teen</option>
                        <option value="18+">18+ Mature</option>
                        <option value="Restricted">Restricted</option>
                      </select>
                    </div>
                  </div>

                </div>

              </div>

              {/* Lower Actions Line */}
              <div className="flex justify-between items-center border-t border-zinc-800/80 pt-4 text-[11px]">
                <div className="text-[var(--text-muted)] flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[var(--accent-purple)]" />
                  <span>Interactive matrix filters live-update the results listing below.</span>
                </div>
                
                <button 
                  onClick={resetAllFilters}
                  className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono rounded-lg transition-colors border border-zinc-800 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Matrix Filters
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* 4. PRIMARY SYSTEM SWITCHBOARD RENDERING */}
      <AnimatePresence mode="wait">
        
        {/* A. DISCOVERY TAB FEED */}
        {activeTab === 'discover' && (
          <motion.div 
            key="discover-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            
            {/* 1. STAFF PICKS DECREE - LANDMARK BENTO PANEL */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-[var(--accent-gold)]" />
                  Sect Master Staff Picks
                </h3>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">Hand-Selected Sovereign Path</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {staffPicks.map((novel) => (
                  <div 
                    key={novel.id}
                    className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-gold)]/40 hover:shadow-xl hover:shadow-[var(--accent-gold)]/5 transition-all duration-300 group relative overflow-hidden"
                  >
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-amber-500/10 text-[var(--accent-gold)] border border-amber-500/25 rounded-md font-mono text-[8px] font-black uppercase tracking-wider">
                      Staff Pick
                    </div>

                    <div className="flex gap-4">
                      {/* Cover */}
                      <div className={`w-16 h-22 rounded-xl ${novel.coverImage} border border-white/5 flex flex-col justify-between p-1.5 text-[7px] text-white/95 font-mono shadow-lg flex-shrink-0`}>
                        <span className="font-bold leading-tight line-clamp-2">{novel.title}</span>
                        <span className="text-[5px] text-[var(--accent-gold)] truncate">By {novel.author}</span>
                      </div>

                      {/* Content */}
                      <div className="space-y-1.5 min-w-0">
                        <span className="text-[8px] font-mono uppercase text-[var(--accent-purple)] tracking-widest font-extrabold">{novel.category}</span>
                        <h4 className="font-display font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors line-clamp-1">
                          {novel.title}
                        </h4>
                        <p className="text-[10px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                          {novel.synopsis}
                        </p>
                      </div>
                    </div>

                    {/* Stats Footer */}
                    <div className="flex items-center justify-between text-[10px] font-mono border-t border-zinc-800/50 pt-3">
                      <div className="flex gap-3">
                        <span className="text-amber-400 font-bold flex items-center gap-0.5">
                          ★ {novel.rating}
                        </span>
                        <span className="text-zinc-500">
                          {novel.views} Views
                        </span>
                      </div>

                      <button 
                        onClick={() => onNovelSelect?.(novel.title)}
                        className="text-[9px] uppercase font-bold text-[var(--accent-gold)] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Enlighten
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. DYNAMIC RECOMMENDATION ENGINE - LIVE METRIC CONTROLLER */}
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden" id="dynamic-recommendation-block">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[var(--accent-purple)] opacity-[0.02] rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--accent-purple)]/30 to-[var(--accent-gold)]/30 flex items-center justify-center text-amber-400 border border-[var(--accent-gold)]/20 shadow-md">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-sm sm:text-base text-[var(--text-primary)]">Custom Recommendation Matrix</h3>
                    <p className="text-[11px] text-[var(--text-muted)]">Adjust the slider coefficients below to query the real-time matching algorithm.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Reading Anchor:</span>
                  <select 
                    value={mockReadingHistory}
                    onChange={(e) => setMockReadingHistory(e.target.value)}
                    className="bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] font-mono text-[10px] rounded-lg p-1.5 focus:outline-hidden cursor-pointer"
                  >
                    {NOVELS_DATABASE.slice(0, 6).map(n => (
                      <option key={n.id} value={n.title}>{n.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Slider Controller Grids */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                
                {/* Sliders Area (Span 3) */}
                <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                  
                  {/* Genre Weight */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="uppercase tracking-wider">Favorite Genre Synergy Weight</span>
                      <strong className="text-[var(--accent-purple)]">{weightGenre}%</strong>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={weightGenre}
                      onChange={(e) => setWeightGenre(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-purple)] h-1 bg-zinc-800 rounded-full cursor-pointer"
                    />
                  </div>

                  {/* Word Count Affinity */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="uppercase tracking-wider">Word Count Proximity Factor</span>
                      <strong className="text-[var(--accent-purple)]">{weightWordCount}%</strong>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={weightWordCount}
                      onChange={(e) => setWeightWordCount(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-purple)] h-1 bg-zinc-800 rounded-full cursor-pointer"
                    />
                  </div>

                  {/* Rating Priority */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="uppercase tracking-wider">Core Rating Star Gravity</span>
                      <strong className="text-[var(--accent-gold)]">{weightRating}%</strong>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={weightRating}
                      onChange={(e) => setWeightRating(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-gold)] h-1 bg-zinc-800 rounded-full cursor-pointer"
                    />
                  </div>

                  {/* Followers multiplier */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[var(--text-secondary)]">
                      <span className="uppercase tracking-wider">Bookmark Count Loyalty Force</span>
                      <strong className="text-[var(--accent-gold)]">{weightBookmarks}%</strong>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={weightBookmarks}
                      onChange={(e) => setWeightBookmarks(parseInt(e.target.value))}
                      className="w-full accent-[var(--accent-gold)] h-1 bg-zinc-800 rounded-full cursor-pointer"
                    />
                  </div>

                </div>

                {/* Dropdowns Area (Span 1) */}
                <div className="bg-zinc-900/50 p-4 border border-zinc-800/80 rounded-xl space-y-4 text-xs">
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase font-mono text-[var(--text-muted)] block">Completion Rule</span>
                    <div className="flex flex-col gap-1.5">
                      {['Flexible', 'Prioritize Completed'].map((rule) => (
                        <button 
                          key={rule}
                          onClick={() => setCompletionTarget(rule)}
                          className={`w-full text-left p-1.5 rounded-md font-mono text-[10px] uppercase font-bold transition-all border ${
                            completionTarget === rule 
                              ? 'bg-[var(--accent-gold)]/15 border-[var(--accent-gold)] text-[var(--accent-gold)]' 
                              : 'bg-zinc-950/40 border-zinc-800 text-[var(--text-muted)] hover:text-white'
                          } cursor-pointer`}
                        >
                          {rule}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Score Results Grid */}
              <div className="space-y-3 pt-4 border-t border-[var(--border-color)]/50">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span>Dynamic Calculation Outcomes (TF-IDF Similarity index matching)</span>
                  <span className="text-[var(--accent-gold)] flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Matches computed dynamically
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  {recommendedNovels.map(({ novel, compatibilityScore }) => (
                    <div 
                      key={novel.id}
                      className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-3 flex flex-col justify-between hover:border-[var(--accent-purple)]/40 transition-colors relative group"
                    >
                      {/* Percent badge */}
                      <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-purple-500/10 text-[var(--accent-purple)] font-mono text-[8px] font-bold rounded">
                        {compatibilityScore} Match score
                      </div>

                      <div className="space-y-2">
                        <div className={`w-full h-24 rounded-lg ${novel.coverImage} border border-white/5 flex flex-col justify-between p-1.5 text-[7px] text-white/90 font-mono shadow`}>
                          <span className="font-bold line-clamp-2 leading-tight">{novel.title}</span>
                          <span className="text-[5px] text-amber-300 truncate">{novel.category}</span>
                        </div>
                        
                        <div className="space-y-0.5 text-xs">
                          <h5 className="font-display font-black text-xs text-[var(--text-primary)] truncate group-hover:text-[var(--accent-gold)] transition-colors">
                            {novel.title}
                          </h5>
                          <p className="text-[9px] text-[var(--text-muted)] font-mono">By Master {novel.author}</p>
                        </div>
                      </div>

                      <button 
                        onClick={() => onNovelSelect?.(novel.title)}
                        className="w-full mt-3 py-1.5 bg-zinc-900 hover:bg-[var(--accent-purple)] text-[9px] font-bold uppercase tracking-wider text-zinc-400 hover:text-white rounded-lg border border-zinc-800 hover:border-[var(--accent-purple)] transition-all cursor-pointer text-center"
                      >
                        Enlighten Scripture
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* 3. DUAL SECTIONS GRID: HIDDEN GEMS & RISING AUTHORS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Left Column: Hidden Gems */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--border-color)]/50 pb-2">
                  <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
                    Hidden Gems (High Rating, Low Views)
                  </h3>
                  <span className="text-[9px] font-mono text-[var(--text-muted)]">Curator Curations</span>
                </div>

                <div className="space-y-3">
                  {hiddenGems.map((novel) => (
                    <div 
                      key={novel.id} 
                      className="p-3 bg-zinc-900/30 border border-zinc-800/40 hover:border-zinc-700/50 rounded-xl flex items-center justify-between gap-4 transition-all group cursor-pointer"
                      onClick={() => onNovelSelect?.(novel.title)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm">💎</span>
                        <div>
                          <h5 className="font-display font-black text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">{novel.title}</h5>
                          <p className="text-[10px] text-[var(--text-muted)]">Author: {novel.author} • Genre: {novel.category}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-[10px]">
                        <span className="text-amber-400 font-bold">★ {novel.rating}</span>
                        <span className="text-zinc-500 px-1.5 py-0.5 bg-zinc-800 rounded text-[9px]">{novel.views} Views</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Rising Authors Spotlight */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--border-color)]/50 pb-2">
                  <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[var(--accent-purple)]" />
                    Rising Authors (Giving Fair Opportunity)
                  </h3>
                  <span className="text-[9px] font-mono text-[var(--text-muted)]">Up & Coming Scribes</span>
                </div>

                <div className="space-y-3">
                  {risingAuthors.map((novel) => (
                    <div 
                      key={novel.id} 
                      className="p-3 bg-zinc-900/30 border border-zinc-800/40 hover:border-zinc-700/50 rounded-xl flex items-center justify-between gap-4 transition-all group cursor-pointer"
                      onClick={() => onNovelSelect?.(novel.title)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm">🔥</span>
                        <div>
                          <h5 className="font-display font-black text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">Scribe {novel.author}</h5>
                          <p className="text-[10px] text-[var(--text-muted)]">Scripture: "{novel.title}" • Genre: {novel.category}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-[10px]">
                        <span className="px-2 py-0.5 bg-purple-500/10 text-[var(--accent-purple)] rounded font-bold">Rising Star</span>
                        <span className="text-zinc-500">{novel.chapters} chapters</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* 4. TRENDING TODAY & RECENTLY UPDATED SCRIPTS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-xs uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[var(--accent-gold)]" />
                  Trending Today
                </h3>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">Real-time footfall matrix</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {trendingToday.map((novel) => (
                  <div 
                    key={novel.id}
                    className="p-4 bg-zinc-900/20 border border-zinc-800/50 hover:border-[var(--accent-gold)]/40 rounded-2xl flex flex-col justify-between gap-3 transition-colors group cursor-pointer"
                    onClick={() => onNovelSelect?.(novel.title)}
                  >
                    <div className="space-y-2">
                      <div className={`w-full h-32 rounded-xl ${novel.coverImage} border border-white/5 flex flex-col justify-between p-2 text-[8px] text-white font-mono`}>
                        <span className="font-bold line-clamp-3 leading-tight">{novel.title}</span>
                        <span className="text-amber-300 font-bold uppercase">{novel.tier}</span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-display font-black text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors truncate">
                          {novel.title}
                        </h4>
                        <p className="text-[10px] text-[var(--text-muted)]">By Master {novel.author}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono border-t border-zinc-800/40 pt-2 mt-1">
                      <span className="text-amber-400 font-bold flex items-center gap-0.5">
                        ★ {novel.rating}
                      </span>
                      <span className="text-zinc-500">{novel.views} views</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}

        {/* B. ACTIVE SEARCH RESULTS VIEW LISTINGS */}
        {activeTab === 'results' && (
          <motion.div 
            key="results-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            
            {/* Meta Control header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900/40 border border-zinc-800/60 p-4 rounded-xl text-xs">
              
              {/* Output matches count summary with latency statistics */}
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[var(--text-muted)] block uppercase">INDEXED QUERY ENGINE</span>
                <div className="text-[var(--text-secondary)]">
                  Found <strong className="text-[var(--accent-gold)] font-mono">{filteredAndSortedNovels.length}</strong> divine scripture matching elements (compiled in <span className="text-[var(--accent-purple)] font-mono">{searchExecutionLatency}ms</span>)
                </div>
              </div>

              {/* Grid / List Toggles & Sorting dropdown */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                
                {/* Sort selector */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Order Matrix:</span>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-[var(--bg-primary)] border border-zinc-800 rounded-lg p-1 text-[11px] focus:outline-none cursor-pointer text-white"
                  >
                    <option value="Popularity">Popularity (Views)</option>
                    <option value="Rating">Divine Star Rating</option>
                    <option value="ReleaseDate">Sacred Release Date</option>
                    <option value="WordCount">Massive Word Count</option>
                    <option value="LastUpdated">Relative Last Updated</option>
                  </select>
                </div>

                {/* View toggles */}
                <div className="flex border border-zinc-800 p-0.5 rounded-lg bg-zinc-950">
                  <button 
                    onClick={() => setLayoutMode('grid')}
                    className={`p-1 rounded-md transition-colors cursor-pointer ${layoutMode === 'grid' ? 'bg-zinc-800 text-[var(--accent-gold)]' : 'text-zinc-500 hover:text-white'}`}
                    title="Grid layout view option"
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => setLayoutMode('list')}
                    className={`p-1 rounded-md transition-colors cursor-pointer ${layoutMode === 'list' ? 'bg-zinc-800 text-[var(--accent-gold)]' : 'text-zinc-500 hover:text-white'}`}
                    title="Detailed list layout view option"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

            {/* EMPTY STATE COMPILER (If no results matches our filters) */}
            {filteredAndSortedNovels.length === 0 ? (
              <div className="border border-dashed border-zinc-800 rounded-2xl p-12 text-center bg-zinc-900/10 space-y-6">
                <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mx-auto text-zinc-500 animate-bounce">
                  <AlertCircle className="w-8 h-8" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-display font-black text-sm text-[var(--text-primary)]">
                    No matching scriptures found in the vaults
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                    Your spiritual alignment criteria did not yield any matches. Suggest refining your search keywords or broadening advanced filter scales.
                  </p>
                </div>

                {/* Suggestions List */}
                <div className="p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-xl max-w-sm mx-auto text-xs text-left space-y-2">
                  <span className="text-[9px] uppercase font-mono text-[var(--accent-gold)] font-bold tracking-wider">Suggested terms:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Xianxia', 'Alchemy', 'Cooking', 'Prince', 'System', 'Mecha'].map((term) => (
                      <button 
                        key={term}
                        onClick={() => triggerSearch(term)}
                        className="px-2 py-0.5 bg-zinc-950 hover:bg-zinc-800 rounded text-[10px] text-[var(--text-secondary)] border border-zinc-800 cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={resetAllFilters}
                  className="px-4 py-2 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  Reset Filter Matrix
                </button>
              </div>
            ) : (
              /* ACTUAL MATCHED NOVELS LAYOUT WRAPPERS */
              <div className="space-y-6">
                
                {/* 1. GRID LAYOUT SCHEME */}
                {layoutMode === 'grid' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="discovery-grid-canvas">
                    {infiniteNovelsList.map((novel) => (
                      <div 
                        key={novel.id}
                        className="bg-zinc-900/35 border border-zinc-800/60 hover:border-[var(--accent-purple)]/40 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:shadow-xl hover:shadow-[var(--accent-purple)]/5 group"
                      >
                        <div className="flex gap-4">
                          {/* Visual novel cover art */}
                          <div className={`w-20 h-28 rounded-xl ${novel.coverImage} border border-white/5 flex flex-col justify-between p-2 text-[8px] text-white font-mono shadow-md flex-shrink-0 relative overflow-hidden group-hover:scale-105 transition-transform`}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                            <span className="font-bold leading-tight line-clamp-3 relative z-10">{novel.title}</span>
                            <span className="text-[6px] text-amber-300 font-bold uppercase relative z-10 tracking-widest">{novel.tier}</span>
                          </div>

                          {/* Content summary */}
                          <div className="space-y-2 min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-2 py-0.5 bg-[var(--accent-purple)]/10 text-[var(--accent-purple)] border border-[var(--accent-purple)]/20 text-[8px] font-mono font-bold uppercase rounded-sm">
                                {novel.category}
                              </span>
                              <span className="text-[9px] text-[var(--text-muted)] font-mono">• {novel.status}</span>
                            </div>

                            <h4 className="font-display font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors leading-tight">
                              {highlightTerm(novel.title, searchQuery)}
                            </h4>
                            
                            <p className="text-[10px] text-[var(--text-muted)] font-mono">By Master {highlightTerm(novel.author, searchQuery)}</p>
                            
                            <p className="text-[10px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                              {highlightTerm(novel.synopsis, searchQuery)}
                            </p>
                          </div>
                        </div>

                        {/* Badges line for character names or tags matched */}
                        <div className="flex flex-wrap gap-1">
                          {novel.tags.map((tag) => (
                            <span key={tag} className="px-1.5 py-0.5 bg-zinc-800/40 border border-zinc-800 text-[8px] text-zinc-400 rounded-sm">
                              {highlightTerm(tag, searchQuery)}
                            </span>
                          ))}
                          {novel.characters.slice(0, 2).map((char) => (
                            <span key={char} className="px-1.5 py-0.5 bg-purple-950/20 border border-purple-900/30 text-[8px] text-purple-300 rounded-sm font-mono">
                              Role: {highlightTerm(char, searchQuery)}
                            </span>
                          ))}
                        </div>

                        {/* Metas statistics line and Read trigger button */}
                        <div className="flex items-center justify-between text-[10px] font-mono border-t border-zinc-800/50 pt-3 mt-1">
                          <div className="flex gap-3 text-zinc-400">
                            <span className="text-amber-400 font-bold flex items-center gap-0.5">
                              ★ {novel.rating}
                            </span>
                            <span>{novel.wordCount} words</span>
                            <span className="hidden sm:inline">{novel.chapters} chapters</span>
                          </div>

                          <button 
                            onClick={() => onNovelSelect?.(novel.title)}
                            className="px-3 py-1.5 bg-zinc-800 hover:bg-[var(--accent-purple)] text-[9px] font-bold uppercase tracking-wider text-zinc-300 hover:text-white rounded-lg border border-zinc-800 hover:border-[var(--accent-purple)] transition-all cursor-pointer"
                          >
                            Read Scripture
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 2. DETAILED LIST LAYOUT SCHEME */}
                {layoutMode === 'list' && (
                  <div className="space-y-4" id="discovery-list-canvas">
                    {infiniteNovelsList.map((novel) => (
                      <div 
                        key={novel.id}
                        className="bg-zinc-900/35 border border-zinc-800/60 hover:border-[var(--accent-purple)]/40 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors group"
                      >
                        <div className="flex gap-4 items-center min-w-0 flex-1">
                          {/* List view small gradient block */}
                          <div className={`w-12 h-16 rounded-lg ${novel.coverImage} flex items-center justify-center p-1 text-[6px] text-white/90 font-bold line-clamp-2 shadow-xs flex-shrink-0`}>
                            {novel.title}
                          </div>

                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-display font-black text-xs sm:text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors truncate">
                                {highlightTerm(novel.title, searchQuery)}
                              </h4>
                              <span className="px-1.5 py-0.5 bg-zinc-800 text-[8px] font-mono rounded text-[var(--text-muted)]">{novel.category}</span>
                              <span className="text-[9px] text-[var(--text-muted)] font-mono">Last update: {novel.lastUpdated}</span>
                            </div>

                            <p className="text-[10px] text-[var(--text-muted)]">Author: <strong className="text-zinc-300">{highlightTerm(novel.author, searchQuery)}</strong> • Characters: {novel.characters.join(', ')}</p>
                            <p className="text-[10px] text-[var(--text-secondary)] line-clamp-1 leading-normal">
                              {highlightTerm(novel.synopsis, searchQuery)}
                            </p>
                          </div>
                        </div>

                        {/* List view Actions Right column */}
                        <div className="flex sm:flex-col items-end gap-2.5 flex-shrink-0 self-stretch sm:self-auto justify-between border-t sm:border-t-0 border-zinc-800/40 pt-2 sm:pt-0">
                          <div className="flex items-center gap-3 font-mono text-[10px]">
                            <span className="text-amber-400 font-bold">★ {novel.rating}</span>
                            <span className="text-zinc-500">{novel.views} views</span>
                          </div>

                          <button 
                            onClick={() => onNovelSelect?.(novel.title)}
                            className="px-3.5 py-1 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white text-[9px] font-bold uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                          >
                            Enlighten
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 3. PAGINATION & INFINITE SCROLL SWITCHER INTERFACE */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[var(--border-color)]/50 pt-6">
                  
                  {/* Simulated Infinite scroll trigger */}
                  <div className="flex items-center gap-3">
                    {infiniteScrollCount < filteredAndSortedNovels.length ? (
                      <button 
                        onClick={handleLoadMoreInfinite}
                        disabled={isInfiniteLoading}
                        className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-[11px] font-mono uppercase tracking-wider font-bold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition-all flex items-center gap-2 cursor-pointer disabled:opacity-40"
                      >
                        {isInfiniteLoading ? (
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-gold)] border-t-transparent animate-spin"></span>
                        ) : (
                          <Layers className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                        )}
                        {isInfiniteLoading ? "Querying Deep Vaults..." : `Infinite Load More (${infiniteScrollCount}/${filteredAndSortedNovels.length})`}
                      </button>
                    ) : (
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">All matching vaults preloaded</span>
                    )}
                  </div>

                  {/* Standard strict Pagination triggers */}
                  {totalPages > 1 && (
                    <div className="flex items-center gap-1.5 self-center sm:self-auto">
                      <button 
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-lg text-xs hover:text-white disabled:opacity-45 transition-colors cursor-pointer"
                      >
                        Prev
                      </button>
                      
                      {[...Array(totalPages)].map((_, idx) => (
                        <button 
                          key={idx}
                          onClick={() => setCurrentPage(idx + 1)}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-mono border ${
                            currentPage === idx + 1 
                              ? 'bg-[var(--accent-purple)]/10 border-[var(--accent-purple)] text-[var(--accent-purple)] font-bold' 
                              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                          } cursor-pointer transition-all`}
                        >
                          {idx + 1}
                        </button>
                      ))}

                      <button 
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-lg text-xs hover:text-white disabled:opacity-45 transition-colors cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  )}

                </div>

              </div>
            )}

          </motion.div>
        )}

      </AnimatePresence>

      {/* 5. HARDWARE INDEX CACHING STATS PANEL (Accessibility / Performance indicator) */}
      <div className="p-4 bg-zinc-950/45 border border-zinc-900 rounded-xl max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div>
          <span className="text-[8px] font-mono uppercase text-[var(--text-muted)] block">SEARCH MATRIX LATENCY</span>
          <strong className="text-xs font-mono text-[var(--accent-gold)]">{searchExecutionLatency} ms</strong>
        </div>
        <div>
          <span className="text-[8px] font-mono uppercase text-[var(--text-muted)] block">CACHED TERM INDEX KEYS</span>
          <strong className="text-xs font-mono text-zinc-200">1,482 keys</strong>
        </div>
        <div>
          <span className="text-[8px] font-mono uppercase text-[var(--text-muted)] block">COGNITIVE MATCH ALGORITHM</span>
          <strong className="text-xs font-mono text-[var(--accent-purple)]">TF-IDF Vector</strong>
        </div>
        <div>
          <span className="text-[8px] font-mono uppercase text-[var(--text-muted)] block">COMPILER CACHE STATUS</span>
          <strong className="text-xs font-mono text-emerald-400 flex items-center justify-center gap-1">
            <Check className="w-3 h-3 text-emerald-500" /> ACTIVE
          </strong>
        </div>
      </div>

    </div>
  );
}
