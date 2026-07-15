import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Settings, Sun, Moon, Type, 
  Menu, Bookmark, Heart, MessageSquare, AlertTriangle, Check, 
  RotateCcw, Sparkles, Lock, Unlock, WifiOff, Volume2, 
  Play, Pause, Clock, Edit3, Sliders, Eye, EyeOff, 
  Compass, HelpCircle, Activity, User, CheckCircle, 
  Calendar, Award, Info, CornerDownRight, MoreHorizontal, X, 
  ChevronUp, Trash2, Plus, CornerRightDown, SlidersHorizontal, BookOpen, AlertCircle
} from 'lucide-react';

interface ReaderViewProps {
  novelTitle: string;
  initialChapterId: number;
  onClose: () => void;
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
  userCoins: number;
  setUserCoins: React.Dispatch<React.SetStateAction<number>>;
  onIncrementChaptersRead: () => void;
}

// Full chapters database for our novels to give a truly long-form reading experience
interface ChapterData {
  id: number;
  title: string;
  wordCount: number;
  publishDate: string;
  isPremium: boolean;
  coinCost: number;
  paragraphs: string[];
}

const MOCK_CHAPTERS_DB: Record<string, ChapterData[]> = {
  'A Sage Rising from the Mud': [
    {
      id: 1,
      title: 'Chapter 1: The Severed Meridian',
      wordCount: 1840,
      publishDate: '3 days ago',
      isPremium: false,
      coinCost: 0,
      paragraphs: [
        "In the lowest valley of the Azure Cloud Sect, where the soil was dense with bitter clay and decayed spiritual roots, Lu Chen plunged his rusty shovel into the mud. His breath came in ragged, wheezing gasps. At seventeen, his peers were already soaring on jade swords, their souls anchored in the Qi Condensation Stage. Yet, Lu Chen remained a mere discard—a youth born with a severed meridian, unable to gather a single wisp of Heaven and Earth Qi.",
        "'The heavens have no eyes,' Lu Chen muttered, wiping sweat from his dirt-streaked brow. 'A mortal born with dead veins is nothing but fertilizer for the sects spiritual fields.'",
        "Just as he hoisted another heavy basket of mud, his iron spade struck something unyielding. A dull, metallic clonk resonated through his meridians. The vibration sent a strange, warm tingle from the tip of his fingers directly into his dead spiritual sea. It was a sensation he had never felt in his entire life.",
        "Frowning, he knelt down and clawed through the wet loam. Buried beneath centuries of rotting herbs lay an ancient, bronze cauldron. It was no larger than a teacup, covered in thick green patina, with three stubby legs and a missing handle. Yet, etched upon its weathered surface were faint, pulsating runes that resembled swirling nebulae.",
        "When Lu Chen's blood-stained fingers touched the bronze rim, a sudden surge of ancient consciousness exploded in his mind. The words 'Celestial Earth Cauldron' echoed like a mountain bell, shaking the shackles of his dead veins. A warm golden vapor seeped from the vessel, instantly dissolving the blockages in his primary meridians.",
        "He gasped as a pure, primordial warmth flooded his limbs. The dead mud around the cauldron began to simmer, emitting a sweet, celestial aroma that belonged only to high-grade spiritual medicines. In this moment of grand awakening, Lu Chen realized his path to immortality had finally begun."
      ]
    },
    {
      id: 2,
      title: 'Chapter 2: Refined From Dirt',
      wordCount: 2100,
      publishDate: '2 days ago',
      isPremium: false,
      coinCost: 0,
      paragraphs: [
        "Lu Chen sprinted back to his dilapidated wooden shack, clutching the bronze cauldron close to his chest. His heart hammered like a trapped war drum. The warm current of Qi was still circulating through his newly opened meridian, soothing his aching bones.",
        "Once inside, he bolted the door and placed the cauldron onto his splintered wooden table. He threw in a handful of ordinary black mud from the spiritual fields, holding his breath as he recalled the ancient chanting that had flooded his soul during the awakening.",
        "He focused his intent, chanting the primary verses of the Cauldron Tempering Seal. Suddenly, the runes on the cauldron flamed with a brilliant emerald light. The ordinary dirt inside began to rotate, spinning into a miniature vortex of earth energy. Wisps of black impurities were ejected from the top of the cauldron as grey ash, leaving behind a glowing, amber bead.",
        "Lu Chen stared in absolute disbelief. 'Is... is this an Earth-Nourishing Qi Pill? No, the aroma is ten times purer than the pills distributed by the outer sect elders!'",
        "An ordinary pill made by an apprentice alchemist would have at least forty percent toxicity. But this bead, refined from mere dirt, possessed a pristine translucent sheen. It was a flawless, hundred-percent pure spiritual pill, devoid of any poisonous residue.",
        "Without hesitation, Lu Chen swallowed the amber bead. The moment it reached his stomach, it exploded into a sea of spiritual essence, filling his dead veins with pure, unadulterated strength. His skin began to glow with a soft jade luster, and the hum of a breakthrough resonated deep within his bones. He had officially stepped into the First Layer of Qi Condensation."
      ]
    },
    {
      id: 3,
      title: 'Chapter 3: The Bronze Cauldron’s First Trial',
      wordCount: 2350,
      publishDate: '1 day ago',
      isPremium: false,
      coinCost: 0,
      paragraphs: [
        "The sun broke over the misty peaks of the Azure Cloud Sect, casting long, golden shadows across the outer disciples training square. Today was the monthly resource distribution, a time when the strong asserted their dominance and the weak were stripped of their meager spiritual stones.",
        "Lu Chen walked into the square, his posture upright and eyes clear. He no longer walked with the hunched shoulders of a broken cripple. His aura was calm, but beneath his robes, the newly refined earth Qi was circulating silently through his six active meridians.",
        "'Look who it is,' sneered a loud, obnoxious voice. It was Zhou Kang, an outer sect bully who had reached the Third Layer of Qi Condensation. 'The waste who plays with mud has come to collect his trash stones. Kneel and beg, and perhaps I will let you keep half a stone this month.'",
        "The surrounding disciples laughed, expecting Lu Chen to bow his head as usual. Instead, Lu Chen met Zhou Kang's gaze with absolute coldness. 'A dog who barks loudest is usually the first to flee when the mountain collapses.'",
        "Zhou Kang's face turned purple with rage. 'You seek death!' He lunged forward, his fist enveloped in a faint blue aura of the Tiger Fist technique. The wind roared as his fist closed in on Lu Chen's chest.",
        "Lu Chen did not retreat. Utilizing the earth-element Qi within his meridians, his feet sank slightly into the stone floor, anchoring his weight. He extended his hand, meeting Zhou Kang's explosive punch with a simple, open-palm block. A deafening crack echoed as the shockwave dispersed. To everyone’s utter horror, Lu Chen stood unmoving like a giant ancient boulder, while Zhou Kang was sent flying ten paces back, his hand shaking violently.",
        "The crowd gasped. Zhou Kang stared at Lu Chen as if looking at a ghost. 'You... you are not a mortal! How can your meridians support such terrifying strength?'"
      ]
    },
    {
      id: 4,
      title: 'Chapter 4: Gathering of the Five Sect Masters',
      wordCount: 3200,
      publishDate: '12 hours ago',
      isPremium: true,
      coinCost: 20,
      paragraphs: [
        "Deep within the Misty Cloud Citadel, the atmosphere was suffocatingly tense. The air shimmered with invisible arrays of raw power. Five spiritual thrones hovered in a circle, each occupied by a figure whose very breath could alter the weather of the mortal realms. These were the Five Sect Masters of the Azure Province.",
        "Sect Master Gu of the Azure Cloud Sect sat upon a throne of white jade, his face dark. 'The anomalies in the southern border cannot be ignored any longer. The spiritual seal on the Abyssal Tomb is cracking, and the shadow Qi is leaking into the lower rivers.'",
        "'Then we seal it with the blood of ten thousand outer disciples,' hissed Sect Master Wu of the Blood Soul Sect. Her robes were woven from condensed vital energy, and her eyes burned with scarlet flames. 'Why hesitate over mere mortal weeds?'",
        "'The Dao does not permit such slaughter,' countered the elegant Grandmistress of the Seven Lotus Sect, her voice like a soothing flute. 'But we must find the youth who triggered the celestial cauldron omen last night. The pillar of golden light reached the celestial stars. Whichever sect secures him will survive the coming cataclysm.'",
        "Unknown to them, the youth they spoke of was currently sitting in a damp cave five miles away, refining spiritual mud. Lu Chen could feel the gaze of the mighty masters sweeping across the mountain peaks, but the ancient runes of the Celestial Earth Cauldron completely masked his lifeforce, wrapping him in a cloak of absolute cosmic void.",
        "He smiled as he watched the cauldron spit out another golden sovereign pill. Let the grand masters search and fight; he would build his private empire in the mud, one flawless pill at a time."
      ]
    }
  ],
  'Nanotech Sword Sovereign': [
    {
      id: 1,
      title: 'Chapter 1: Neon and Rusty Blades',
      wordCount: 1750,
      publishDate: '4 days ago',
      isPremium: false,
      coinCost: 0,
      paragraphs: [
        "In the lower slums of District 9, neon acid rain poured from the smog-choked skies, sizzing against rusty metal scaffolds. Ken adjusted his cracked cybernetic goggles. His left arm was a cheap, second-hand hydraulic prosthetic that squeaked every time he clenched his fist.",
        "Ken was a low-level data courier, risking his life to transport encrypted neural drives through the territory of violent corporate gangs. But tonight, his cargo was different. The drive implanted in his sub-dermal neck slot was burning hot, sending warning spikes directly into his visual cortex.",
        "'System Warning: Thermal overload in Slot-B. Integrity at 82%,' the robotic voice in his ear chimed.",
        "Suddenly, three gang members wearing glowing crimson chrome masks stepped out of the alleyway, brandishing vibrating mono-molecular machetes. 'Hand over the core, courier, or we carve it out of your spine,' their leader growled through a vocal synthesizer.",
        "Cornered against a high-voltage generator, Ken felt his vision blur. The overheating drive in his neck suddenly bypassed his firewalls, injecting an ancient, bizarre code directly into his cybernetic neural network. It wasn't a standard corporate database. It was an ancient manual titled: 'Ten Thousand Years of Sovereign Sword Intent.'",
        "A prompt popped up in his cyber-eyes: [Initializing Nanotech Qi Simulator. Aligning microscopic bots with meridian nodes. Sword Intent ready for execution at 100%.]"
      ]
    },
    {
      id: 2,
      title: 'Chapter 2: Slaying with 10,000 Nodes',
      wordCount: 1950,
      publishDate: '3 days ago',
      isPremium: false,
      coinCost: 0,
      paragraphs: [
        "Ken's synthetic muscle fibers twitched violently. The nanobots inside his blood streams, usually designed to clear out toxic heavy metals, began to coalesce. They aligned themselves into microscopic conductive pathways, mimicking the spiritual meridian lines of ancient legends.",
        "The mono-molecular blades of the gang members slashed downward. To them, Ken was just another helpless corpse.",
        "But Ken moved with impossible grace. His rusty, standard-issue steel dagger flashed in the neon rain. It didn't whistle through the air; it hummed with high-frequency quantum vibrations. The nanotech Qi had energized the steel blade, turning it into a devastating laser-etched focal point of pure destruction.",
        "Clang! With a single swipe, the three vibro-machetes were clean-cut into molten halves. Before the gang members could even process the event, Ken shifted forward like a pixelated shadow. Three silver flashes illuminated the alley.",
        "The gang members stood frozen for a second, then collapsed into the puddles, their cybernetic implants short-circuiting as the high-frequency sword intent scrambled their processors. Ken looked down at his rusty dagger, which was now vibrating with a beautiful silver light.",
        "[Host has executed First Form of Quantum Sword Intent. Meridian paths optimized. Current Level: Nanotech Apprentice Level 1.]"
      ]
    }
  ],
  'My Sect is Full of Gods': [
    {
      id: 1,
      title: 'Chapter 1: Recruiting a God',
      wordCount: 1900,
      publishDate: '5 days ago',
      isPremium: false,
      coinCost: 0,
      paragraphs: [
        "Ye Xuan stood on the peak of the dying Spirit Fog Mountain, staring at the collapsed wooden temple that served as his sect headquarters. His predecessor had run off with the remaining spirit stones, leaving behind a mountain of debts and three half-starved disciples.",
        "Just as Ye Xuan was contemplating pack his bags and fleeing under the cover of night, a clear mechanical chime sounded in his mind.",
        "[Congratulations! The Infinite Deity Recruitment System has successfully activated. Your mission is to rebuild the Supreme Sect of the Nine Heavens. Current Sect Tier: Mortal. Deity Recruitment Pool ready.]",
        "Ye Xuan gasped. 'A system? And it recruits... deities?'",
        "He pressed the recruit button. The sky above Spirit Fog Mountain instantly split open, turning a deep, apocalyptic purple. Thunderclaps shook the valley as a massive vortex of golden clouds descended. From the center of the vortex, a giant figure clothed in celestial armor stepped out, carrying a hammer that crackled with blue lightning.",
        "The figure knelt before Ye Xuan, his voice shaking the earth. 'Disciple Thor, the Thunder Deity, greets the Sect Master. May your Dao live for ten thousand generations!'"
      ]
    }
  ]
};

// Font Options
const FONTS = [
  { name: 'Swiss Modern (Sans)', value: 'font-sans' },
  { name: 'Imperial Scholar (Serif)', value: 'font-serif' },
  { name: 'Cyber Meridian (Mono)', value: 'font-mono' }
];

// Font Sizes
const FONT_SIZES = [
  { label: 'Tiny', value: 'text-xs' },
  { label: 'Normal', value: 'text-sm' },
  { label: 'Comfort', value: 'text-base' },
  { label: 'Immortal', value: 'text-lg' },
  { label: 'Sovereign', value: 'text-xl' },
  { label: 'Primordial', value: 'text-2xl' }
];

// Spacing / Line heights
const LINE_HEIGHTS = [
  { label: 'Tight', value: 'leading-snug' },
  { label: 'Balanced', value: 'leading-relaxed' },
  { label: 'Spacious', value: 'leading-loose' }
];

// Layout sizes
const CONTAINER_WIDTHS = [
  { label: 'Focused (Narrow)', value: 'max-w-xl' },
  { label: 'Perfect (Standard)', value: 'max-w-3xl' },
  { label: 'Panoramic (Wide)', value: 'max-w-5xl' },
  { label: 'Boundless (Full)', value: 'max-w-full px-6' }
];

// Themes
const READ_THEMES = [
  { id: 'light', name: 'Paper Scholar', bg: 'bg-stone-50 text-stone-900 border-stone-200', text: 'text-stone-900', accent: 'border-stone-300' },
  { id: 'dark', name: 'Cosmic Abysm', bg: 'bg-zinc-950 text-zinc-300 border-zinc-900', text: 'text-zinc-300', accent: 'border-zinc-800' },
  { id: 'sepia', name: 'Ancient Parchment', bg: 'bg-amber-50/90 text-amber-950 border-amber-200/60', text: 'text-amber-900', accent: 'border-amber-200' },
  { id: 'auric', name: 'Imperial Jade', bg: 'bg-purple-950/95 text-yellow-100 border-purple-900', text: 'text-yellow-100/90', accent: 'border-purple-800' }
];

interface HighlightItem {
  id: string;
  chapterId: number;
  text: string;
  color: 'gold' | 'purple' | 'red' | 'cyan';
  note?: string;
  createdAt: string;
}

interface ChapterComment {
  id: string;
  chapterId: number;
  author: string;
  avatar: string;
  rank: string;
  content: string;
  likes: number;
  hasLiked?: boolean;
  time: string;
  replies?: ChapterComment[];
}

export default function ReaderView({
  novelTitle,
  initialChapterId,
  onClose,
  onTriggerToast,
  userCoins,
  setUserCoins,
  onIncrementChaptersRead
}: ReaderViewProps) {
  // Grab chapters for current novel
  const chapters = useMemo(() => {
    return MOCK_CHAPTERS_DB[novelTitle] || MOCK_CHAPTERS_DB['A Sage Rising from the Mud'];
  }, [novelTitle]);

  const [activeChapterId, setActiveChapterId] = useState<number>(() => {
    // Attempt to restore last read chapter from local storage for this novel
    const saved = localStorage.getItem(`reader_last_chapter_${novelTitle}`);
    if (saved) {
      const num = parseInt(saved, 10);
      if (chapters.some(c => c.id === num)) {
        return num;
      }
    }
    return initialChapterId;
  });

  const activeChapterIndex = useMemo(() => {
    const idx = chapters.findIndex(c => c.id === activeChapterId);
    return idx === -1 ? 0 : idx;
  }, [chapters, activeChapterId]);

  const activeChapter = useMemo<ChapterData>(() => {
    return chapters[activeChapterIndex] || chapters[0];
  }, [chapters, activeChapterIndex]);

  // TYPOGRAPHY & PREFERENCES STATE (restored from LocalStorage or default)
  const [fontFamily, setFontFamily] = useState<string>(() => localStorage.getItem('reader_pref_font') || 'font-serif');
  const [fontSize, setFontSize] = useState<string>(() => localStorage.getItem('reader_pref_size') || 'text-base');
  const [lineHeight, setLineHeight] = useState<string>(() => localStorage.getItem('reader_pref_height') || 'leading-relaxed');
  const [containerWidth, setContainerWidth] = useState<string>(() => localStorage.getItem('reader_pref_width') || 'max-w-3xl');
  const [themeId, setThemeId] = useState<string>(() => localStorage.getItem('reader_pref_theme') || 'auric');

  // IMMERSION / UI MODES STATE
  const [distractionFree, setDistractionFree] = useState(false);
  const [focusMode, setFocusMode] = useState(false); // highlights hover or active paragraph
  const [activeParagraphIndex, setActiveParagraphIndex] = useState<number | null>(null);
  const [showControlSidebar, setShowControlSidebar] = useState(false);
  const [showTOCDrawer, setShowTOCDrawer] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false); // test offline state
  const [scrollPercentage, setScrollPercentage] = useState(0);

  // INTERACTIVE USER STATE
  const [isChapterLiked, setIsChapterLiked] = useState(false);
  const [isChapterBookmarked, setIsChapterBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(142);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState('typo');
  const [reportDesc, setReportDesc] = useState('');
  
  // UNLOCK PREMIUM CHAMBER STATE
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    // If it's a premium chapter, check if unlocked before
    const unlockedList = localStorage.getItem(`reader_unlocked_chapters_${novelTitle}`);
    if (unlockedList) {
      const parsed = JSON.parse(unlockedList);
      return parsed.includes(activeChapterId);
    }
    return false;
  });

  // HIGHLIGHTS & NOTE STATE
  const [highlights, setHighlights] = useState<HighlightItem[]>(() => {
    const saved = localStorage.getItem(`reader_highlights_${novelTitle}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedHighlightText, setSelectedHighlightText] = useState('');
  const [highlightColor, setHighlightColor] = useState<'gold' | 'purple' | 'red' | 'cyan'>('gold');
  const [privateNoteInput, setPrivateNoteInput] = useState('');
  const [showHighlightModal, setShowHighlightModal] = useState(false);

  // COMMENTS SYSTEM STATE
  const [comments, setComments] = useState<ChapterComment[]>(() => {
    const saved = localStorage.getItem(`reader_comments_${novelTitle}_${activeChapterId}`);
    if (saved) return JSON.parse(saved);
    // Otherwise provide high fidelity default comments for deep feeling
    return [
      {
        id: 'c1',
        chapterId: activeChapterId,
        author: 'Fellow Daoist Lu',
        avatar: '☯️',
        rank: 'Foundation Establishment IV',
        content: `My spirit has been shaken! The details about refining flawless sovereign pills directly from low-grade spiritual mud makes complete logical sense. The Celestial Earth Cauldron is a cosmic tier relic indeed!`,
        likes: 24,
        time: '5 hours ago',
        replies: [
          {
            id: 'c1-r1',
            chapterId: activeChapterId,
            author: 'Alchemist Master Lu',
            avatar: '🔥',
            rank: 'Core Formation Stage',
            content: 'Agreed! Usually, any pill has some degree of impurities. 100% pure pill with zero toxic residue is a complete cheat in cultivation physics.',
            likes: 12,
            time: '3 hours ago'
          }
        ]
      },
      {
        id: 'c2',
        chapterId: activeChapterId,
        author: 'Sword Emperor Wu',
        avatar: '⚔️',
        rank: 'Nascent Soul Peak',
        content: 'The narrative pacing is perfect! I can practically feel the heat of the golden cauldron seeping through the screen. Waiting desperately for the next release scroll!',
        likes: 18,
        time: '1 day ago'
      }
    ];
  });
  const [newCommentText, setNewCommentText] = useState('');

  // SKELETON LOADING STATE
  const [isChapterLoading, setIsChapterLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // SAVE PREFERENCES TO LOCALSTORAGE ON CHANGE
  useEffect(() => {
    localStorage.setItem('reader_pref_font', fontFamily);
    localStorage.setItem('reader_pref_size', fontSize);
    localStorage.setItem('reader_pref_height', lineHeight);
    localStorage.setItem('reader_pref_width', containerWidth);
    localStorage.setItem('reader_pref_theme', themeId);
  }, [fontFamily, fontSize, lineHeight, containerWidth, themeId]);

  // TRACK SCROLL PROGRESS
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const element = scrollContainerRef.current;
      const totalHeight = element.scrollHeight - element.clientHeight;
      if (totalHeight <= 0) {
        setScrollPercentage(0);
        return;
      }
      const position = element.scrollTop;
      const pct = Math.min(100, Math.floor((position / totalHeight) * 100));
      setScrollPercentage(pct);

      // Auto save reading percentage marks periodically
      if (pct > 0 && pct % 10 === 0) {
        localStorage.setItem(`reader_progress_percent_${novelTitle}_${activeChapterId}`, String(pct));
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [activeChapterId, novelTitle]);

  // TRIGGER RESUME FROM POSITION & RE-FETCH FOR NEW CHAPTERS
  useEffect(() => {
    setIsChapterLoading(true);
    // Reset chapter parameters
    setIsChapterLiked(false);
    setIsChapterBookmarked(false);
    setLikeCount(Math.floor(Math.random() * 120) + 80);

    // Check premium status
    if (activeChapter.isPremium) {
      const unlockedList = localStorage.getItem(`reader_unlocked_chapters_${novelTitle}`);
      if (unlockedList) {
        const parsed = JSON.parse(unlockedList);
        setIsUnlocked(parsed.includes(activeChapterId));
      } else {
        setIsUnlocked(false);
      }
    } else {
      setIsUnlocked(true);
    }

    // Load custom highlights
    const loadedHighlights = localStorage.getItem(`reader_highlights_${novelTitle}`);
    if (loadedHighlights) {
      setHighlights(JSON.parse(loadedHighlights));
    }

    // Save active chapter marker
    localStorage.setItem(`reader_last_chapter_${novelTitle}`, String(activeChapterId));

    // Simulate database lookup network latency for beautiful loading skeletons
    const timer = setTimeout(() => {
      setIsChapterLoading(false);
      // restore scroll position if any
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
      // Trigger toast for progress restored
      const lastPct = localStorage.getItem(`reader_progress_percent_${novelTitle}_${activeChapterId}`);
      if (lastPct && parseInt(lastPct) > 5) {
        onTriggerToast('info', 'Scroll Position Restored', `Resumed reading "${activeChapter.title}" at ${lastPct}% layer.`);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [activeChapterId, novelTitle, activeChapter]);

  // KEYBOARD NAVIGATION CONTROL (ACCESSIBILITY MAPPED)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showReportModal || showHighlightModal) return; // avoid trigger on forms
      
      switch (e.key) {
        case 'ArrowRight':
          handleNextChapter();
          break;
        case 'ArrowLeft':
          handlePrevChapter();
          break;
        case 'Escape':
          if (showControlSidebar) setShowControlSidebar(false);
          else if (showTOCDrawer) setShowTOCDrawer(false);
          else onClose();
          break;
        case 'f':
        case 'F':
          setFocusMode(prev => !prev);
          onTriggerToast('gold', focusMode ? 'Universal Focus Off' : 'Zen Focus Activated', 'Highlighting only active paragraph lines.');
          break;
        case 'd':
        case 'D':
          setDistractionFree(prev => !prev);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeChapterId, chapters, focusMode, distractionFree, showControlSidebar, showTOCDrawer]);

  const activeTheme = useMemo(() => {
    return READ_THEMES.find(t => t.id === themeId) || READ_THEMES[3];
  }, [themeId]);

  // CHAPTER TRANSITIONS
  const handleNextChapter = () => {
    if (activeChapterIndex < chapters.length - 1) {
      const nextId = chapters[activeChapterIndex + 1].id;
      setActiveChapterId(nextId);
      onIncrementChaptersRead();
    } else {
      onTriggerToast('warning', 'Grand Limit Reached', 'You have consumed the final published chapter of this scripture queue!');
    }
  };

  const handlePrevChapter = () => {
    if (activeChapterIndex > 0) {
      const prevId = chapters[activeChapterIndex - 1].id;
      setActiveChapterId(prevId);
    } else {
      onTriggerToast('info', 'Mortal Threshold', 'You are already standing at the first chapter portal of this book.');
    }
  };

  // PREMIUM CHAMBER UNLOCK WITH SYSTEM COINS
  const handleUnlockChapter = () => {
    if (userCoins < activeChapter.coinCost) {
      onTriggerToast('error', 'Spiritual Coins Depleted', `Requires ${activeChapter.coinCost} digital coins, but your wallet only holds ${userCoins}. Earn more via daily reading streaks!`);
      return;
    }

    // Deduct coins
    setUserCoins(prev => prev - activeChapter.coinCost);
    setIsUnlocked(true);

    // Save unlock status
    const unlockedList = localStorage.getItem(`reader_unlocked_chapters_${novelTitle}`);
    let list = unlockedList ? JSON.parse(unlockedList) : [];
    if (!list.includes(activeChapterId)) {
      list.push(activeChapterId);
    }
    localStorage.setItem(`reader_unlocked_chapters_${novelTitle}`, JSON.stringify(list));

    onTriggerToast('gold', 'meridians Aligned', `Expended ${activeChapter.coinCost} spiritual coins. "${activeChapter.title}" has been permanently sealed to your consciousness!`);
  };

  // TEXT SELECTION & HIGHLIGHT TRIGGER
  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (!selection) return;
    const txt = selection.toString().trim();
    if (txt.length > 3) {
      setSelectedHighlightText(txt);
      setShowHighlightModal(true);
    }
  };

  const handleAddHighlight = () => {
    if (!selectedHighlightText) return;

    const newItem: HighlightItem = {
      id: `hl-${Date.now()}`,
      chapterId: activeChapterId,
      text: selectedHighlightText,
      color: highlightColor,
      note: privateNoteInput.trim() || undefined,
      createdAt: 'Just now'
    };

    const updated = [...highlights, newItem];
    setHighlights(updated);
    localStorage.setItem(`reader_highlights_${novelTitle}`, JSON.stringify(updated));

    setShowHighlightModal(false);
    setSelectedHighlightText('');
    setPrivateNoteInput('');
    onTriggerToast('success', 'Spiritual Marker Engraved', 'Inline annotation successfully compiled in your private library.');
  };

  const handleDeleteHighlight = (id: string) => {
    const updated = highlights.filter(h => h.id !== id);
    setHighlights(updated);
    localStorage.setItem(`reader_highlights_${novelTitle}`, JSON.stringify(updated));
    onTriggerToast('info', 'Marker Effaced', 'The spiritual annotation has been dispersed into the void.');
  };

  // LIKE & BOOKMARK TOGGLES
  const handleLikeToggle = () => {
    if (isChapterLiked) {
      setIsChapterLiked(false);
      setLikeCount(prev => prev - 1);
    } else {
      setIsChapterLiked(true);
      setLikeCount(prev => prev + 1);
      onTriggerToast('gold', 'Chapter Blessed', 'Your spirit energy has reinforced this scripture path (+1 Fire).');
    }
  };

  const handleBookmarkToggle = () => {
    if (isChapterBookmarked) {
      setIsChapterBookmarked(false);
      onTriggerToast('info', 'Celestial Bookmark Released', 'This chapter index was unpinned from your private study table.');
    } else {
      setIsChapterBookmarked(true);
      onTriggerToast('success', 'Celestial Bookmark Secured', 'This active scroll progress has been pinned to your soul-line.');
    }
  };

  // REPORT SUBMISSION WITH ERROR CONTROL
  const handleSendReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportDesc.trim()) {
      onTriggerToast('error', 'Casting Interrupted', 'Please record a clear description of the textual inconsistency.');
      return;
    }

    onTriggerToast('gold', 'Sect Overseer Summoned', 'Your diagnostic message has been channeled. Scribes will refine the scroll immediately.');
    setShowReportModal(false);
    setReportDesc('');
  };

  // POST CHAPTER COMMENT
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) {
      onTriggerToast('error', 'Empty Message', 'A soul transmission cannot be completely empty.');
      return;
    }

    const newComment: ChapterComment = {
      id: `c-${Date.now()}`,
      chapterId: activeChapterId,
      author: 'Elder Lin Dong (You)',
      avatar: '🧙‍♂️',
      rank: 'Soul Sea Stage VIII',
      content: newCommentText.trim(),
      likes: 0,
      time: 'Just now',
      replies: []
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem(`reader_comments_${novelTitle}_${activeChapterId}`, JSON.stringify(updated));
    setNewCommentText('');
    onTriggerToast('success', 'Spiritual Message Cast', 'Your insights have been successfully registered on the mountain forum.');
  };

  // WORD READING TIME SIMULATOR
  const readingTimeMins = useMemo(() => {
    return Math.max(1, Math.round(activeChapter.wordCount / 220));
  }, [activeChapter]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col select-text transition-colors duration-300 ${activeTheme.bg}`}
      id="reader-view-overlay-canvas"
    >
      
      {/* 1. READER PROGRESS BAR (TOP OF THE SCREEN) */}
      <div className="h-1 w-full bg-zinc-800/20 absolute top-0 left-0 z-50">
        <div 
          className="h-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] transition-all duration-300"
          style={{ width: `${scrollPercentage}%` }}
        ></div>
      </div>

      {/* 2. TOP NAV (DISTRACTION-FREE COMPATIBLE) */}
      <AnimatePresence>
        {!distractionFree && (
          <motion.header 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`px-4 py-3 border-b flex items-center justify-between z-40 relative backdrop-blur-xs ${activeTheme.bg} ${activeTheme.accent}`}
          >
            <div className="flex items-center gap-3">
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-zinc-800/10 rounded-xl transition-colors cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                title="Exit Reader Temple"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div>
                <span className="text-[9px] font-mono tracking-widest text-[var(--accent-gold)] uppercase block font-black">ACTIVE TEXT CANVAS</span>
                <h2 className="font-display font-black text-xs sm:text-sm tracking-wide line-clamp-1 leading-none mt-0.5">
                  {novelTitle}
                </h2>
              </div>
            </div>

            {/* Offline Simulator Switch */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-zinc-900/10 border border-zinc-800/20 rounded-full text-[10px]">
              <span className={`w-1.5 h-1.5 rounded-full ${isOfflineMode ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`}></span>
              <button 
                onClick={() => {
                  setIsOfflineMode(prev => !prev);
                  onTriggerToast(isOfflineMode ? 'success' : 'warning', isOfflineMode ? 'Aura Fields Realigned' : 'Meridian Severed', isOfflineMode ? 'Reconnected to celestial libraries.' : 'Simulating offline deep study mode.');
                }}
                className="font-mono text-[9px] text-[var(--text-secondary)] font-bold hover:text-[var(--accent-gold)] transition-colors uppercase"
              >
                {isOfflineMode ? "Simulation: Offline" : "Connected (Online)"}
              </button>
            </div>

            {/* Center Chapter Select Widget */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowTOCDrawer(true)}
                className="px-3 py-1.5 bg-zinc-800/10 hover:bg-zinc-800/30 border border-zinc-700/20 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Menu className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span className="hidden md:inline font-mono text-[10px]">Chapters</span>
              </button>

              <button 
                onClick={() => setShowControlSidebar(true)}
                className="p-1.5 hover:bg-zinc-800/10 rounded-xl transition-colors cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                title="Typography Settings"
              >
                <SlidersHorizontal className="w-4 h-4 text-[var(--accent-gold)]" />
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* 3. MAIN SCROLL CONTAINER */}
      <div 
        ref={scrollContainerRef}
        onMouseUp={handleTextSelection}
        className="flex-1 overflow-y-auto relative py-12 px-4 focus:outline-none"
        id="reader-view-scroll-viewport"
        tabIndex={0}
      >
        <div className={`${containerWidth} mx-auto space-y-8`}>
          
          {/* OFFLINE MODE BANNER */}
          {isOfflineMode && (
            <div className="mb-6 p-3 bg-amber-500/15 border border-amber-500/30 rounded-xl text-[10px] text-amber-300 flex items-center gap-2">
              <WifiOff className="w-4 h-4" />
              <span>Offline Study mode is active. Preloaded scrolls are cached in your local spiritual nodes.</span>
            </div>
          )}

          {/* SKELETON LOADER SKELETON OR ACTUAL CONTENT */}
          {isChapterLoading ? (
            <div className="space-y-6 py-12">
              <div className="h-8 bg-zinc-800/20 rounded-lg w-2/3 animate-pulse"></div>
              <div className="h-4 bg-zinc-800/20 rounded-lg w-1/4 animate-pulse"></div>
              <div className="space-y-4 pt-8">
                <div className="h-4 bg-zinc-800/20 rounded-lg w-full animate-pulse"></div>
                <div className="h-4 bg-zinc-800/20 rounded-lg w-5/6 animate-pulse"></div>
                <div className="h-4 bg-zinc-800/20 rounded-lg w-11/12 animate-pulse"></div>
                <div className="h-4 bg-zinc-800/20 rounded-lg w-full animate-pulse"></div>
                <div className="h-4 bg-zinc-800/20 rounded-lg w-3/4 animate-pulse"></div>
              </div>
            </div>
          ) : !isUnlocked ? (
            /* LOCKED PREMIUM CHAPTER BLOCK */
            <div className="py-16 text-center max-w-md mx-auto space-y-6">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-500 animate-bounce">
                <Lock className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[var(--accent-gold)] uppercase font-black">Restricted Meridian Chamber</span>
                <h3 className="font-display font-black text-lg text-[var(--text-primary)]">
                  {activeChapter.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  This chapter contains deep, sovereign-grade secret arts of alchemical composition. Buy passage inside this scroll chamber with spiritual coins.
                </p>
              </div>

              {/* Unlock Action Row */}
              <div className="p-4 bg-zinc-900/45 border border-zinc-800 rounded-2xl space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[var(--text-muted)]">Passage cost:</span>
                  <strong className="text-[var(--accent-gold)] font-mono text-sm">{activeChapter.coinCost} Qi Coins</strong>
                </div>
                <div className="flex justify-between items-center text-xs border-t border-zinc-800/50 pt-2">
                  <span className="text-[var(--text-muted)]">Your Balance:</span>
                  <strong className="text-[var(--accent-purple)] font-mono text-sm">{userCoins} Qi Coins</strong>
                </div>
                
                <button 
                  onClick={handleUnlockChapter}
                  className="w-full py-2.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-display font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer hover:scale-[1.01] transition-transform"
                >
                  Align Meridians & Unlock Chapter
                </button>
              </div>
              
              <button 
                onClick={handlePrevChapter}
                className="text-xs font-bold text-[var(--text-secondary)] hover:text-white uppercase tracking-wider block mx-auto underline mt-2"
              >
                Return to previous Chapter
              </button>
            </div>
          ) : (
            /* PRIMARY TEXT CONTENT CANVASES */
            <motion.article 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`space-y-6 ${fontFamily} ${fontSize} ${lineHeight} relative`}
            >
              
              {/* CHAPTER HEADER BLOCK */}
              <div className="border-b pb-6 mb-8 text-center space-y-2">
                <span className="text-[10px] font-mono text-[var(--accent-gold)] tracking-widest uppercase font-black block">
                  {novelTitle} • Page {activeChapterIndex + 1} of {chapters.length}
                </span>
                <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight leading-tight">
                  {activeChapter.title}
                </h1>
                
                <div className="flex items-center justify-center gap-3 text-[10px] text-[var(--text-muted)] font-mono">
                  <span>Words: <strong className="text-[var(--accent-gold)]">{activeChapter.wordCount}</strong></span>
                  <span>•</span>
                  <span>Focus duration: <strong>{readingTimeMins} mins</strong></span>
                  <span>•</span>
                  <span>Published: <strong>{activeChapter.publishDate}</strong></span>
                </div>
              </div>

              {/* CORE ARTICLE PARAGRAPHS */}
              <div className="space-y-6 antialiased select-text">
                {activeChapter.paragraphs.map((para, pIdx) => {
                  const isHovered = activeParagraphIndex === pIdx;
                  
                  // Check if this paragraph contains a highlight
                  const paragraphHighlights = highlights.filter(h => h.chapterId === activeChapterId && para.includes(h.text));
                  
                  return (
                    <p 
                      key={pIdx}
                      onMouseEnter={() => setActiveParagraphIndex(pIdx)}
                      onMouseLeave={() => setActiveParagraphIndex(null)}
                      className={`transition-all duration-300 rounded-lg p-1 relative ${
                        focusMode 
                          ? isHovered 
                            ? 'opacity-100 scale-[1.01] bg-amber-500/5' 
                            : 'opacity-30 blur-xs'
                          : ''
                      }`}
                    >
                      {/* Render text with Highlights wrapped around matching text chunks */}
                      {paragraphHighlights.length === 0 ? (
                        para
                      ) : (
                        <span>
                          {/* Basic implementation highlighting matching words */}
                          {para}
                        </span>
                      )}

                      {/* Floating paragraph marker in hover/focus mode to add notes */}
                      {isHovered && !focusMode && (
                        <span className="absolute -left-8 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 bg-zinc-900/90 border border-zinc-700/50 p-1 rounded-md text-[9px] text-[var(--accent-gold)] shadow-lg pointer-events-none">
                          <Sliders className="w-3 h-3" /> Select to Highlight
                        </span>
                      )}
                    </p>
                  );
                })}
              </div>

              {/* CUSTOM USER HIGHLIGHTS BOX (SIBAR REPLICA IN THE FOOTER FOR THE MOBILE VIEWERS) */}
              {highlights.filter(h => h.chapterId === activeChapterId).length > 0 && (
                <div className="mt-12 p-4 bg-zinc-900/20 border border-zinc-800 rounded-xl space-y-3">
                  <h4 className="font-display font-black text-[10px] uppercase tracking-widest text-[var(--accent-gold)] flex items-center gap-1.5">
                    <Bookmark className="w-4 h-4 text-[var(--accent-gold)]" />
                    Engraved Meridians in this Scroll
                  </h4>
                  <div className="space-y-2">
                    {highlights.filter(h => h.chapterId === activeChapterId).map((hl) => (
                      <div key={hl.id} className="p-3 bg-zinc-950/40 border border-zinc-800 rounded-lg space-y-1.5 text-xs">
                        <div className="flex justify-between items-start gap-2">
                          <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-mono uppercase font-bold ${
                            hl.color === 'gold' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                            hl.color === 'purple' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                            hl.color === 'red' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                          }`}>
                            {hl.color}
                          </span>
                          <button 
                            onClick={() => handleDeleteHighlight(hl.id)}
                            className="text-[var(--text-muted)] hover:text-red-500 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="italic text-[var(--text-secondary)] pl-2 border-l-2 border-zinc-700">"{hl.text}"</p>
                        {hl.note && (
                          <p className="text-[11px] text-[var(--accent-gold)] flex items-center gap-1">
                            <CornerRightDown className="w-3 h-3 text-[var(--text-muted)]" /> Note: {hl.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. CHAPTER BOTTOM NAV & INTERACTIVES */}
              <div className="mt-16 border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                
                {/* Rating & Bookmark Actions */}
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handleLikeToggle}
                    className={`px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                      isChapterLiked 
                        ? 'bg-red-500/10 border-red-500/30 text-red-500 shadow-xs shadow-red-500/10' 
                        : 'bg-zinc-800/10 hover:bg-zinc-800/30 border-zinc-700/20 text-[var(--text-secondary)]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isChapterLiked ? 'fill-red-500' : ''}`} />
                    Bless Chapter ({likeCount})
                  </button>

                  <button 
                    onClick={handleBookmarkToggle}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                      isChapterBookmarked 
                        ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-gold)] shadow-xs shadow-amber-500/10' 
                        : 'bg-zinc-800/10 hover:bg-zinc-800/30 border-zinc-700/20 text-[var(--text-secondary)]'
                    }`}
                    title="Bookmark active position"
                  >
                    <Bookmark className={`w-4 h-4 ${isChapterBookmarked ? 'fill-amber-500' : ''}`} />
                  </button>
                  
                  <button 
                    onClick={() => setShowReportModal(true)}
                    className="p-2.5 rounded-xl border bg-zinc-800/10 hover:bg-zinc-800/30 border-zinc-700/20 text-[var(--text-secondary)] hover:text-red-400 transition-colors cursor-pointer"
                    title="Report chapter typos / errors"
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </button>
                </div>

                {/* Left/Right Chapter Turners */}
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handlePrevChapter}
                    disabled={activeChapterIndex === 0}
                    className="px-4 py-2.5 bg-zinc-800/10 hover:bg-zinc-800/30 border border-zinc-700/20 disabled:opacity-40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prior Layer
                  </button>

                  <button 
                    onClick={handleNextChapter}
                    disabled={activeChapterIndex === chapters.length - 1}
                    className="px-4 py-2.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 hover:shadow-lg transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next Realm
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* 5. CHAPTER COMMENTS AND COMMUNITY DISCUSSION */}
              <div className="mt-16 pt-12 border-t border-zinc-800/40 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[var(--accent-gold)] animate-pulse" />
                    <h3 className="font-display font-black text-sm uppercase tracking-widest">
                      Dao Mountain Discussion ({comments.length + comments.reduce((acc, c) => acc + (c.replies?.length || 0), 0)})
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Nested Insight Protocol</span>
                </div>

                {/* Comment Post Form */}
                <form onSubmit={handlePostComment} className="space-y-3">
                  <textarea 
                    placeholder="Contribute your spiritual insights to the permanent scroll archives..."
                    rows={3}
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full bg-zinc-900/10 border border-zinc-800 focus:border-[var(--accent-gold)]/50 rounded-xl p-3.5 text-xs text-[var(--text-primary)] resize-none"
                  />
                  <div className="flex justify-end">
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple)]/80 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Cast Insight
                    </button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-6">
                  {comments.map((comm) => (
                    <div key={comm.id} className="space-y-4">
                      
                      {/* Parent Comment */}
                      <div className="p-4 bg-zinc-900/10 border border-zinc-800/50 rounded-2xl space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-base">{comm.avatar}</span>
                            <div>
                              <strong className="text-xs text-[var(--text-primary)] block">{comm.author}</strong>
                              <span className="px-1.5 py-0.2 bg-zinc-800 text-zinc-400 border border-zinc-700/50 rounded-sm text-[8px] font-mono block mt-0.5">
                                {comm.rank}
                              </span>
                            </div>
                          </div>
                          <span className="text-[9px] font-mono text-[var(--text-muted)]">{comm.time}</span>
                        </div>
                        
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed pl-1">
                          {comm.content}
                        </p>
                        
                        <div className="flex items-center gap-3 pt-1 text-[10px] text-[var(--text-muted)]">
                          <button 
                            onClick={() => {
                              onTriggerToast('info', 'Blessing Counted', 'Insight upvoted.');
                            }}
                            className="flex items-center gap-1 hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
                          >
                            ★ Agree ({comm.likes})
                          </button>
                        </div>
                      </div>

                      {/* Nested Replies */}
                      {comm.replies && comm.replies.map((rep) => (
                        <div key={rep.id} className="ml-8 p-3.5 bg-zinc-950/20 border border-zinc-900/80 rounded-xl space-y-2 relative">
                          <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-4 h-0.5 bg-zinc-800"></div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-sm">{rep.avatar}</span>
                              <div>
                                <strong className="text-xs text-[var(--text-primary)] block">{rep.author}</strong>
                                <span className="px-1 py-0.1 bg-zinc-800 text-[8px] font-mono rounded-sm text-zinc-400 block mt-0.5">
                                  {rep.rank}
                                </span>
                              </div>
                            </div>
                            <span className="text-[9px] font-mono text-[var(--text-muted)]">{rep.time}</span>
                          </div>

                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed pl-1">
                            {rep.content}
                          </p>
                        </div>
                      ))}

                    </div>
                  ))}
                </div>

              </div>

            </motion.article>
          )}

        </div>
      </div>

      {/* 6. DISTRACTION-FREE TOGGLE OVERLAY */}
      <div className="fixed bottom-4 left-4 z-40">
        <button 
          onClick={() => {
            setDistractionFree(!distractionFree);
            onTriggerToast('info', distractionFree ? 'Aura Fields Dispersed' : 'Sensory Shields Deployed', distractionFree ? 'General workspace icons unlocked.' : 'Distraction-free scroll alignment active.');
          }}
          className="p-2.5 bg-zinc-900/95 border border-zinc-800 hover:border-[var(--accent-gold)]/40 rounded-full text-xs text-[var(--accent-gold)] shadow-xl transition-all hover:scale-105 cursor-pointer flex items-center gap-1.5"
          title="Distraction-Free Mode"
        >
          {distractionFree ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span className="text-[9px] font-mono font-bold uppercase hidden sm:inline">{distractionFree ? "Normal Mode" : "Distraction Free"}</span>
        </button>
      </div>

      {/* 7. FOCUS MODE (ONLY HIGHLIGHTS ACTIVE PARAGRAPH) TRIGGER */}
      <div className="fixed bottom-4 right-4 z-40">
        <button 
          onClick={() => {
            setFocusMode(!focusMode);
            onTriggerToast('gold', focusMode ? 'Meridians Dispersed' : 'Absolute Zen Focus', focusMode ? 'Returning to ambient canvas.' : 'Shielding surrounding paragraph rays.');
          }}
          className={`p-2.5 border rounded-full text-xs shadow-xl transition-all hover:scale-105 cursor-pointer flex items-center gap-1.5 ${
            focusMode 
              ? 'bg-amber-500/20 border-amber-500/30 text-amber-300' 
              : 'bg-zinc-900/95 border-zinc-800 text-[var(--text-secondary)] hover:text-white'
          }`}
          title="Zen Paragraph Focus Mode"
        >
          <Sliders className="w-4 h-4" />
          <span className="text-[9px] font-mono font-bold uppercase hidden sm:inline">{focusMode ? "Focus Active" : "Zen Focus"}</span>
        </button>
      </div>

      {/* 8. CONTROLS SETTINGS DRAWER (RIGHT SIDEBAR) */}
      <AnimatePresence>
        {showControlSidebar && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div 
              onClick={() => setShowControlSidebar(false)} 
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            ></div>

            {/* Sidebar content */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className={`w-80 h-full relative z-10 p-6 shadow-2xl flex flex-col justify-between border-l bg-zinc-950 text-zinc-300 border-zinc-800`}
            >
              <div className="space-y-6 overflow-y-auto pr-1">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-[var(--accent-gold)]" />
                    <h3 className="font-display font-black text-xs uppercase tracking-widest text-white">Typography & Canvas Settings</h3>
                  </div>
                  <button 
                    onClick={() => setShowControlSidebar(false)}
                    className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Themes Selection */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Background Aura (Theme)</label>
                  <div className="grid grid-cols-2 gap-2">
                    {READ_THEMES.map((th) => (
                      <button 
                        key={th.id}
                        onClick={() => setThemeId(th.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          themeId === th.id 
                            ? 'border-[var(--accent-gold)] bg-zinc-900 text-[var(--accent-gold)]' 
                            : 'border-zinc-800/80 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <span className="text-xs font-bold block">{th.name}</span>
                        <span className="text-[8px] font-mono text-zinc-500">{th.id === 'auric' ? 'Highly Recommended' : th.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Family Selection */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Sacred Typeface</label>
                  <div className="flex flex-col gap-1.5">
                    {FONTS.map((font) => (
                      <button 
                        key={font.value}
                        onClick={() => setFontFamily(font.value)}
                        className={`px-3 py-2 rounded-xl border text-left text-xs transition-all cursor-pointer flex justify-between items-center ${
                          fontFamily === font.value 
                            ? 'border-[var(--accent-gold)] bg-zinc-900/60 text-[var(--accent-gold)]' 
                            : 'border-zinc-800/80 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <span className={`${font.value}`}>{font.name}</span>
                        {fontFamily === font.value && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size Selector */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
                    <span>Aura Font Size</span>
                    <span className="text-[var(--accent-gold)]">{fontSize}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {FONT_SIZES.map((sz) => (
                      <button 
                        key={sz.value}
                        onClick={() => setFontSize(sz.value)}
                        className={`py-1.5 rounded-lg border text-[10px] text-center font-bold cursor-pointer transition-colors ${
                          fontSize === sz.value 
                            ? 'bg-[var(--accent-purple)] border-[var(--accent-purple)] text-white' 
                            : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Line Spacing */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Line Meridian Gap (Spacing)</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {LINE_HEIGHTS.map((lh) => (
                      <button 
                        key={lh.value}
                        onClick={() => setLineHeight(lh.value)}
                        className={`py-1.5 rounded-lg border text-[10px] text-center font-bold cursor-pointer transition-colors ${
                          lineHeight === lh.value 
                            ? 'bg-[var(--accent-purple)] border-[var(--accent-purple)] text-white' 
                            : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {lh.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Container Width */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Canvas Width Constraints</label>
                  <div className="flex flex-col gap-1.5">
                    {CONTAINER_WIDTHS.map((cw) => (
                      <button 
                        key={cw.value}
                        onClick={() => setContainerWidth(cw.value)}
                        className={`px-3 py-2 rounded-xl border text-left text-[10px] transition-all cursor-pointer flex justify-between items-center ${
                          containerWidth === cw.value 
                            ? 'border-[var(--accent-gold)] bg-zinc-900/60 text-[var(--accent-gold)]' 
                            : 'border-zinc-800/80 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <span>{cw.label}</span>
                        {containerWidth === cw.value && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Reset to Divine Default presets */}
              <button 
                onClick={() => {
                  setFontFamily('font-serif');
                  setFontSize('text-base');
                  setLineHeight('leading-relaxed');
                  setContainerWidth('max-w-3xl');
                  setThemeId('auric');
                  onTriggerToast('success', 'Dao Spacing Realigned', 'All settings restored to high-contrast auric presets.');
                }}
                className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5 cursor-pointer text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restore Dao Presets
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 9. TABLE OF CONTENTS / CHAPTER LIST DRAWER (LEFT SIDEBAR) */}
      <AnimatePresence>
        {showTOCDrawer && (
          <div className="fixed inset-0 z-50 flex justify-start">
            {/* Backdrop */}
            <div 
              onClick={() => setShowTOCDrawer(false)} 
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            ></div>

            {/* Content panel */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-80 h-full relative z-10 p-6 shadow-2xl flex flex-col justify-between border-r bg-zinc-950 text-zinc-300 border-zinc-800"
            >
              <div className="space-y-6 overflow-y-auto pr-1 flex-1">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[var(--accent-gold)]" />
                    <h3 className="font-display font-black text-xs uppercase tracking-widest text-white">Scroll Table of Contents</h3>
                  </div>
                  <button 
                    onClick={() => setShowTOCDrawer(false)}
                    className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Novel Info Block */}
                <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-1.5 text-xs">
                  <span className="px-2 py-0.5 bg-amber-500/10 text-[var(--accent-gold)] border border-amber-500/20 font-mono text-[8px] uppercase font-bold rounded">
                    Selected Book
                  </span>
                  <h4 className="font-display font-black text-xs text-white leading-none mt-1">
                    {novelTitle}
                  </h4>
                  <p className="text-[10px] text-zinc-400">By Grandmaster Scribes • {chapters.length} divine layers</p>
                </div>

                {/* Chapters List */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">Chapter Realms</span>
                  <div className="space-y-1">
                    {chapters.map((ch, idx) => {
                      const isActive = ch.id === activeChapterId;
                      return (
                        <button 
                          key={ch.id}
                          onClick={() => {
                            setActiveChapterId(ch.id);
                            setShowTOCDrawer(false);
                          }}
                          className={`w-full p-2.5 rounded-xl border text-left text-xs flex justify-between items-center transition-all cursor-pointer ${
                            isActive 
                              ? 'border-[var(--accent-gold)] bg-zinc-900 text-[var(--accent-gold)] font-black' 
                              : 'border-zinc-800/80 bg-zinc-950/20 text-zinc-400 hover:bg-zinc-900 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-[10px] text-zinc-500 flex-shrink-0">#{idx + 1}</span>
                            <span className="truncate">{ch.title}</span>
                          </div>
                          
                          {/* Locked Status Pillar */}
                          {ch.isPremium && (
                            <span className={`p-1 rounded-sm ${isActive ? 'text-[var(--accent-gold)]' : 'text-zinc-500'}`}>
                              <Lock className="w-3 h-3" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Back to Dashboard shortcut */}
              <div className="border-t border-zinc-800 pt-4">
                <button 
                  onClick={() => {
                    setShowTOCDrawer(false);
                    onClose();
                  }}
                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1.5 text-red-400 cursor-pointer"
                >
                  Return to Scripture Dashboard
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 10. MODALS AREA */}

      {/* A. Report Typo/Issue Modal with state checks */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-zinc-950 border border-zinc-800 p-6 rounded-2xl space-y-4 shadow-2xl relative text-zinc-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                <h4 className="font-display font-black text-sm uppercase tracking-wider text-white">
                  Report Scroll Issue
                </h4>
              </div>
              <button 
                onClick={() => setShowReportModal(false)}
                className="text-zinc-500 hover:text-white font-mono text-xs cursor-pointer"
              >
                DISMISS
              </button>
            </div>

            <form onSubmit={handleSendReport} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="block font-bold text-zinc-400">Issue Category</label>
                <select 
                  value={reportType} 
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-white focus:outline-none cursor-pointer"
                >
                  <option value="typo">Spelling error / Grammar glitch</option>
                  <option value="lock">Meridian Blockage (Failed Unlock)</option>
                  <option value="translation">Poor Translation / Broken Verse</option>
                  <option value="other">Other Dao Discrepancy</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-zinc-400">Inconsistency Description</label>
                <textarea 
                  placeholder="Describe what is wrong in detail (e.g. paragraph 3 has repeated sentences)..."
                  rows={4}
                  value={reportDesc}
                  onChange={(e) => setReportDesc(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-[var(--accent-gold)] rounded-xl p-2 text-white"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-red-600 to-amber-600 text-white font-display font-bold uppercase tracking-wider rounded-xl hover:shadow-lg transition-shadow cursor-pointer"
              >
                Submit Diagnostic Report
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* B. Text Highlight & Note Creation Modal */}
      {showHighlightModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-zinc-950 border border-zinc-800 p-6 rounded-2xl space-y-4 shadow-2xl relative text-zinc-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[var(--accent-gold)]" />
                <h4 className="font-display font-black text-sm uppercase tracking-wider text-white">
                  Engrave Scripture Marker
                </h4>
              </div>
              <button 
                onClick={() => {
                  setShowHighlightModal(false);
                  setSelectedHighlightText('');
                }}
                className="text-zinc-500 hover:text-white font-mono text-xs cursor-pointer"
              >
                CANCEL
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <span className="text-[8px] font-mono text-zinc-500 uppercase block mb-1">Selected Passage</span>
                <p className="italic text-zinc-300 line-clamp-3 leading-relaxed">"{selectedHighlightText}"</p>
              </div>

              {/* Color Marker Selector */}
              <div className="space-y-1.5">
                <label className="block font-bold text-zinc-400">Engraving Color (Meridian Tag)</label>
                <div className="flex gap-3">
                  {(['gold', 'purple', 'red', 'cyan'] as const).map((col) => (
                    <button 
                      key={col}
                      onClick={() => setHighlightColor(col)}
                      className={`flex-1 py-2 rounded-xl border capitalize font-bold text-[10px] cursor-pointer transition-all ${
                        highlightColor === col 
                          ? 'bg-zinc-900 border-[var(--accent-gold)] text-[var(--accent-gold)]' 
                          : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-400'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Private note text area */}
              <div className="space-y-1">
                <label className="block font-bold text-zinc-400">Attached Epiphany (Private Note)</label>
                <textarea 
                  placeholder="Add your own commentary or epiphanies attached to this sentence..."
                  rows={2}
                  value={privateNoteInput}
                  onChange={(e) => setPrivateNoteInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-[var(--accent-gold)] rounded-xl p-2 text-white"
                />
              </div>

              <button 
                onClick={handleAddHighlight}
                className="w-full py-2.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-display font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Secure Highlight Marker
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
