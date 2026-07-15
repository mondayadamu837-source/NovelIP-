import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, Star, ThumbsUp, ThumbsDown, Flag, Edit3, Trash2, Pin, Lock, Unlock, 
  Users, Check, Plus, Search, Filter, TrendingUp, UserCheck, UserPlus, Quote, Heart, 
  Sparkles, AlertTriangle, CheckCircle2, HelpCircle, Send, Eye, EyeOff, UserX, ShieldCheck, 
  Activity, Award, BookOpen, Info, Bookmark, AlertCircle, Settings, ChevronDown, ChevronUp, 
  RefreshCw, MoreVertical, ShieldAlert, BadgeAlert, Share2, Calendar, Smile
} from 'lucide-react';
import { FEATURED_NOVELS } from '../data';

// ==========================================
// TYPE DEFINITIONS FOR COMMUNITY LAYERS
// ==========================================

export type UserRole = 'Reader' | 'Author' | 'Moderator';

export interface UserProfile {
  username: string;
  role: UserRole;
  badge: string;
  avatar: string;
  reputationPoints: number;
}

export interface ChapterComment {
  id: string;
  novelTitle: string;
  chapterNumber: number;
  username: string;
  role: UserRole;
  badge: string;
  content: string;
  timestamp: Date;
  likes: number;
  dislikes: number;
  voted?: 'like' | 'dislike';
  parentId?: string; // For threaded comments
  isReported: boolean;
  isPrivate: boolean; // True for private notes
  reactions: { [emoji: string]: number };
  userReactions?: string[];
  contentRemoved?: boolean;
}

export interface NovelReview {
  id: string;
  novelTitle: string;
  username: string;
  badge: string;
  auraRating: number; // Spiritual Aura (1-5)
  ingenuityRating: number; // Plot Ingenuity (1-5)
  worlddepthRating: number; // Worldbuilding Depth (1-5)
  cadenceRating: number; // Writing Cadence (1-5)
  averageRating: number;
  content: string;
  timestamp: Date;
  helpfulCount: number;
  userVotedHelpful?: boolean;
  authorReply?: {
    username: string;
    content: string;
    timestamp: Date;
  };
  moderationState: 'approved' | 'pending' | 'flagged' | 'removed';
}

export interface DiscussionThread {
  id: string;
  title: string;
  category: 'Lore' | 'Kingdom Building' | 'Sect Wars' | 'Alchemy' | 'Q&A' | 'Announcements';
  author: string;
  role: UserRole;
  badge: string;
  content: string;
  timestamp: Date;
  repliesCount: number;
  likes: number;
  userVotedLike?: boolean;
  isPinned: boolean;
  isLocked: boolean;
  isReported: boolean;
}

export interface QuoteHighlight {
  id: string;
  novelTitle: string;
  chapterText: string;
  quote: string;
  username: string;
  badge: string;
  timestamp: Date;
  reactions: { [emoji: string]: number };
}

export interface ModerationReport {
  id: string;
  contentType: 'comment' | 'review' | 'thread';
  contentId: string;
  reportedUser: string;
  reporterReason: string;
  contentSnippet: string;
  timestamp: Date;
  status: 'pending' | 'dismissed' | 'removed';
}

// ==========================================
// INITIAL SEED MOCK DATA
// ==========================================

const INITIAL_PROFILE: UserProfile = {
  username: 'Daoist_Grand_Sky',
  role: 'Reader',
  badge: 'Golden Core Elder',
  avatar: '☯️',
  reputationPoints: 1250
};

const INITIAL_COMMENTS: ChapterComment[] = [
  {
    id: 'comm-1',
    novelTitle: 'A Sage Rising from the Mud',
    chapterNumber: 343,
    username: 'Grandmaster Void',
    role: 'Author',
    badge: 'Sect Patriarch',
    content: 'Cultivators! This chapter contains the core formula for the Sovereign Nine-Soul Cauldron. Let me know if you spots any spiritual anomalies in the dao rhymes.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10),
    likes: 154,
    dislikes: 2,
    isReported: false,
    isPrivate: false,
    reactions: { '🔥': 24, '🙏': 15, '💎': 8 }
  },
  {
    id: 'comm-2',
    novelTitle: 'A Sage Rising from the Mud',
    chapterNumber: 343,
    username: 'AlchemyFanatic99',
    role: 'Reader',
    badge: 'Outer Disciple',
    content: 'Wow, I love how detailed the refinement stages are here. Finally, an author who understands that Qi circulation isn\'t just random chanting!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
    likes: 42,
    dislikes: 1,
    isReported: false,
    isPrivate: false,
    reactions: { '👍': 12, '💡': 6 }
  },
  {
    id: 'comm-3',
    novelTitle: 'A Sage Rising from the Mud',
    chapterNumber: 343,
    username: 'ShadowSlayer',
    role: 'Reader',
    badge: 'Core Disciple',
    content: 'I agree @AlchemyFanatic99! But what about the third ingredient? The silver snow lotus usually reacts poorly to solar flame core Qi. Did Lu Chen use defensive spiritual array protections to bypass this?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 7),
    likes: 19,
    dislikes: 0,
    parentId: 'comm-2',
    isReported: false,
    isPrivate: false,
    reactions: { '🤔': 9 }
  },
  {
    id: 'comm-4',
    novelTitle: 'A Sage Rising from the Mud',
    chapterNumber: 343,
    username: 'SpamImmortal',
    role: 'Reader',
    badge: 'Mortal Soul',
    content: 'CHEAP SPIRIT STONES HERE!!! Visit http://spirittrade-scam-domain.com to buy 10,000 stones for 1 gold coin!!! FAST DELIVERY!!!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    likes: 1,
    dislikes: 49,
    isReported: true,
    isPrivate: false,
    reactions: { '💩': 35 }
  }
];

const INITIAL_REVIEWS: NovelReview[] = [
  {
    id: 'rev-1',
    novelTitle: 'A Sage Rising from the Mud',
    username: 'Celestial_Sovereign',
    badge: 'Tribulation Survivor',
    auraRating: 5,
    ingenuityRating: 5,
    worlddepthRating: 4,
    cadenceRating: 5,
    averageRating: 4.75,
    content: 'An absolute masterclass in Eastern Xianxia progression. The alchemy sub-system is remarkably coherent and doesn\'t rely on convenient system prompt handouts. Lu Chen struggles for every single level of breakthrough. The prose carries a grand rhythmic tempo, echoing classic dynastic chronicles.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    helpfulCount: 182,
    authorReply: {
      username: 'Grandmaster Void',
      content: 'Gratitude, Daoist Sovereign. Your spiritual recognition fuels my furnace for the chapters to come! I spent three sleepless nights outlining the meridian arrays.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2)
    },
    moderationState: 'approved'
  },
  {
    id: 'rev-2',
    novelTitle: 'Nanotech Sword Sovereign',
    username: 'SectElderWren',
    badge: 'Golden Core Elder',
    auraRating: 4,
    ingenuityRating: 5,
    worlddepthRating: 5,
    cadenceRating: 4,
    averageRating: 4.5,
    content: 'The synthesis of cybernetic nanotechnology and pure Sword Dao Qi is brilliant. Normally, high-tech crossovers dilute the spiritual elegance of cultivation, but Cyber Quill pulls it off by turning nanites into artificial meridians. Highly recommended for fans of progression sci-fi.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    helpfulCount: 94,
    moderationState: 'approved'
  },
  {
    id: 'rev-3',
    novelTitle: 'My Sect is Full of Gods',
    username: 'TrollImmortal',
    badge: 'Mortal Soul',
    auraRating: 1,
    ingenuityRating: 1,
    worlddepthRating: 2,
    cadenceRating: 1,
    averageRating: 1.25,
    content: 'TRASH BOOK. MC is too dumb, sect building is super slow, and I hated the comedy. Don\'t waste your time reading this garbage.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1),
    helpfulCount: 3,
    moderationState: 'flagged'
  }
];

const INITIAL_THREADS: DiscussionThread[] = [
  {
    id: 'thr-1',
    title: '📢 GRAND TRIBULATION: 2026 Writeathon Registrations Open!',
    category: 'Announcements',
    author: 'SectElderModerator',
    role: 'Moderator',
    badge: 'Sect Admin',
    content: 'Scribes of all realms! The sacred bells have rung. Register today to claim your spot in the Writeathon. 500,000 Spirit Stones and contract opportunities are waiting for those who can complete 100k words in 30 days! Rules: 1. Original IPs only, 2. No copy-pasting scriptures.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    repliesCount: 68,
    likes: 312,
    isPinned: true,
    isLocked: false,
    isReported: false
  },
  {
    id: 'thr-2',
    title: 'Help: Spiritual Meridian blockages in alchemy path',
    category: 'Q&A',
    author: 'LostCultivator',
    role: 'Reader',
    badge: 'Outer Disciple',
    content: 'Fellow Daoists, I am writing a story where the protagonist has a shattered solar meridian, but needs to master pure Yin liquid alchemy. What is the most lore-friendly bypass? Should they ingest Frost dragon marrow, or utilize a reverse-polarity cauldron grid?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
    repliesCount: 14,
    likes: 28,
    isPinned: false,
    isLocked: false,
    isReported: false
  },
  {
    id: 'thr-3',
    title: 'Official Q&A: Ask Cyber Quill Anything about Nanotech Cultivation!',
    category: 'Announcements',
    author: 'Cyber Quill',
    role: 'Author',
    badge: 'Cyber Scribe',
    content: 'Hello everyone! I will be answering questions about Nanotech Sword Sovereign lore, the sci-fi system integration, and writing techniques for the next 24 hours. Leave your scroll questions below!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    repliesCount: 45,
    likes: 95,
    isPinned: true,
    isLocked: false,
    isReported: false
  },
  {
    id: 'thr-4',
    title: 'Xianxia power level scaling discussion (unregulated debate)',
    category: 'Lore',
    author: 'AetherSlasher',
    role: 'Reader',
    badge: 'Tribulation Survivor',
    content: 'Let\'s argue! Golden Core realm in traditional Xianxia can easily destroy a planet. Cyberpunk nanotechnology cannot even survive orbital lasers. Therefore Sci-fi cultivation power limits are severely underpowered compared to pure fantasy. Discuss!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    repliesCount: 89,
    likes: 47,
    isPinned: false,
    isLocked: false,
    isReported: false
  }
];

const INITIAL_QUOTES: QuoteHighlight[] = [
  {
    id: 'q-1',
    novelTitle: 'A Sage Rising from the Mud',
    chapterText: 'Chapter 143: Sovereign Cauldron Unites',
    quote: '"If the heavens deem my clay meridians worthless, then I shall forge the soil itself into my sovereign furnace, and refine the golden dome above into my supreme medicinal pellet!"',
    username: 'Daoist_Phoenix',
    badge: 'Vanguard Daoist',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    reactions: { '⚡': 18, '🔥': 22, '🙏': 10 }
  },
  {
    id: 'q-2',
    novelTitle: 'Nanotech Sword Sovereign',
    chapterText: 'Chapter 28: Digital Satori',
    quote: '"The steel sword does not rust because of molecular decay; it rusts because the swordsman\'s code has lost its cellular coherence."',
    username: 'CyberPunkSage',
    badge: 'Core Disciple',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18),
    reactions: { '💡': 14, '😎': 8 }
  }
];

export default function CommunitySystem({ onTriggerToast }: { onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void }) {
  
  // ==========================================
  // CORE STATE ENGINE
  // ==========================================
  
  // Navigation / Tabs
  const [activeTab, setActiveTab] = useState<'feed' | 'comments' | 'reviews' | 'discussions' | 'moderator'>('feed');
  
  // Custom Role & Profile Sandbox
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [customUsername, setCustomUsername] = useState(INITIAL_PROFILE.username);
  
  // Sub-data states
  const [comments, setComments] = useState<ChapterComment[]>(INITIAL_COMMENTS);
  const [reviews, setReviews] = useState<NovelReview[]>(INITIAL_REVIEWS);
  const [threads, setThreads] = useState<DiscussionThread[]>(INITIAL_THREADS);
  const [quotes, setQuotes] = useState<QuoteHighlight[]>(INITIAL_QUOTES);
  
  // Blocked / Muted list for anti-abuse
  const [mutedUsers, setMutedUsers] = useState<string[]>(['SpammerAbuser99']);
  
  // Interaction followings
  const [followedAuthors, setFollowedAuthors] = useState<string[]>(['Grandmaster Void']);
  const [followedNovels, setFollowedNovels] = useState<string[]>(['A Sage Rising from the Mud']);

  // Filters & Selected entities
  const [selectedNovel, setSelectedNovel] = useState<string>(FEATURED_NOVELS[0].title);
  const [selectedChapter, setSelectedChapter] = useState<number>(343);
  const [commentSort, setCommentSort] = useState<'newest' | 'oldest' | 'top'>('top');
  const [reviewSort, setReviewSort] = useState<'helpful' | 'newest' | 'rating'>('helpful');
  const [threadCategoryFilter, setThreadCategoryFilter] = useState<string>('All');
  const [threadSearch, setThreadSearch] = useState('');
  
  // New input states
  const [newCommentText, setNewCommentText] = useState('');
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [newReplyText, setNewReplyText] = useState('');
  const [privateNoteMode, setPrivateNoteMode] = useState(false); // To toggle between public comments and private notes
  
  // Review inputs
  const [reviewText, setReviewText] = useState('');
  const [auraRating, setAuraRating] = useState(5);
  const [ingenuityRating, setIngenuityRating] = useState(5);
  const [worlddepthRating, setWorlddepthRating] = useState(5);
  const [cadenceRating, setCadenceRating] = useState(5);
  
  // New thread inputs
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadCategory, setNewThreadCategory] = useState<'Lore' | 'Kingdom Building' | 'Sect Wars' | 'Alchemy' | 'Q&A' | 'Announcements'>('Lore');
  const [newThreadContent, setNewThreadContent] = useState('');

  // Quote creator
  const [newQuoteText, setNewQuoteText] = useState('');
  const [newQuoteChapter, setNewQuoteChapter] = useState('');
  const [showQuoteCreator, setShowQuoteCreator] = useState(false);

  // Edit comment state
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingCommentText, setEditingCommentText] = useState('');

  // Simulation controls
  const [simulateConnectionError, setSimulateConnectionError] = useState(false);
  const [demonHeartInvasion, setDemonHeartInvasion] = useState(false); // Permission denied simulation

  // ==========================================
  // HELPERS & DERIVED VALUES
  // ==========================================

  // Mod badge descriptions based on Points / badges
  const reputationBadgeInfo = useMemo(() => {
    const pts = userProfile.reputationPoints;
    if (pts >= 2000) return { title: 'Celestial Monarch', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' };
    if (pts >= 1200) return { title: 'Golden Core Elder', color: 'text-amber-500 border-amber-500/30 bg-amber-500/10' };
    if (pts >= 500) return { title: 'Inner Sect Disciple', color: 'text-teal-400 border-teal-500/30 bg-teal-500/10' };
    return { title: 'Outer Sect Scribe', color: 'text-zinc-400 border-zinc-700 bg-zinc-800/50' };
  }, [userProfile.reputationPoints]);

  // Report handling queue (dynamic calculated from state reports)
  const reportQueue: ModerationReport[] = useMemo(() => {
    const list: ModerationReport[] = [];
    
    // Add reported comments
    comments.forEach(c => {
      if (c.isReported && !c.contentRemoved) {
        list.push({
          id: `rep-c-${c.id}`,
          contentType: 'comment',
          contentId: c.id,
          reportedUser: c.username,
          reporterReason: 'Flagged by Qi safety automated scanners.',
          contentSnippet: c.content,
          timestamp: c.timestamp,
          status: 'pending'
        });
      }
    });

    // Add flagged reviews
    reviews.forEach(r => {
      if (r.moderationState === 'flagged') {
        list.push({
          id: `rep-r-${r.id}`,
          contentType: 'review',
          contentId: r.id,
          reportedUser: r.username,
          reporterReason: 'Inappropriate star criteria mismatch / suspected spam.',
          contentSnippet: r.content,
          timestamp: r.timestamp,
          status: 'pending'
        });
      }
    });

    // Add reported threads
    threads.forEach(t => {
      if (t.isReported) {
        list.push({
          id: `rep-t-${t.id}`,
          contentType: 'thread',
          contentId: t.id,
          reportedUser: t.author,
          reporterReason: 'Topic flagged for inflammatory meridian debates.',
          contentSnippet: t.content,
          timestamp: t.timestamp,
          status: 'pending'
        });
      }
    });

    return list;
  }, [comments, reviews, threads]);

  // Handle reputation points changes
  const addReputationPoints = (pts: number) => {
    setUserProfile(prev => ({
      ...prev,
      reputationPoints: Math.max(0, prev.reputationPoints + pts)
    }));
  };

  // ==========================================
  // 1. READER INTERACTION HANDLERS
  // ==========================================

  const toggleFollowAuthor = (authorName: string) => {
    const isFollowing = followedAuthors.includes(authorName);
    if (isFollowing) {
      setFollowedAuthors(prev => prev.filter(a => a !== authorName));
      onTriggerToast('info', 'Soul Connection Severed', `You stopped tracking ${authorName}'s spiritual outputs.`);
      addReputationPoints(-5);
    } else {
      setFollowedAuthors(prev => [...prev, authorName]);
      onTriggerToast('gold', 'Disciple Bound', `You bound your soul link with the venerable ${authorName}!`);
      addReputationPoints(15);
    }
  };

  const toggleFollowNovel = (novelTitle: string) => {
    const isFollowing = followedNovels.includes(novelTitle);
    if (isFollowing) {
      setFollowedNovels(prev => prev.filter(n => n !== novelTitle));
      onTriggerToast('info', 'Scripture Shelf Cleared', `"${novelTitle}" removed from your private library scroll.`);
    } else {
      setFollowedNovels(prev => [...prev, novelTitle]);
      onTriggerToast('success', 'Scripture Bookmarked', `"${novelTitle}" secured in your private library scroll. Tracking notifications.`);
      addReputationPoints(10);
    }
  };

  // ==========================================
  // 2. CHAPTER COMMENTS PLAYGROUND HANDLERS
  // ==========================================

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    if (demonHeartInvasion) {
      onTriggerToast('error', 'Demon Heart Blockage', 'Invasion active. Your cultivation core rejected this broadcast.');
      return;
    }

    if (mutedUsers.includes(userProfile.username)) {
      onTriggerToast('error', 'Aura Sealed', 'You are temporarily muted from writing comment scriptures.');
      return;
    }

    // Mention recognition: simple regex matching "@username"
    const words = newCommentText.split(' ');
    const containsMentions = words.some(w => w.startsWith('@'));
    
    const newComment: ChapterComment = {
      id: `c-added-${Date.now()}`,
      novelTitle: selectedNovel,
      chapterNumber: selectedChapter,
      username: userProfile.username,
      role: userProfile.role,
      badge: reputationBadgeInfo.title,
      content: newCommentText,
      timestamp: new Date(),
      likes: 1,
      dislikes: 0,
      isReported: false,
      isPrivate: privateNoteMode,
      reactions: {}
    };

    setComments(prev => [newComment, ...prev]);
    setNewCommentText('');
    onTriggerToast(
      privateNoteMode ? 'info' : 'success', 
      privateNoteMode ? 'Private Note Etched' : 'Spiritual Insight Published', 
      privateNoteMode ? 'Saved securely. This is invisible to other disciples.' : 'Your commentary was refined and injected into this scripture chapter.'
    );
    addReputationPoints(8);

    if (containsMentions) {
      onTriggerToast('gold', 'Aura Resonance Sparked', 'Your mention sparked spiritual resonance on distant telecommunication screens.');
    }
  };

  const handlePostReply = (parentId: string) => {
    if (!newReplyText.trim()) return;

    if (demonHeartInvasion) {
      onTriggerToast('error', 'Permission Terminated', 'Reply failed due to heart demon invasion.');
      return;
    }

    const newReply: ChapterComment = {
      id: `c-added-${Date.now()}`,
      novelTitle: selectedNovel,
      chapterNumber: selectedChapter,
      username: userProfile.username,
      role: userProfile.role,
      badge: reputationBadgeInfo.title,
      content: newReplyText,
      timestamp: new Date(),
      likes: 1,
      dislikes: 0,
      parentId,
      isReported: false,
      isPrivate: false,
      reactions: {}
    };

    setComments(prev => [...prev, newReply]);
    setNewReplyText('');
    setReplyTargetId(null);
    onTriggerToast('success', 'Thread Reply Refined', 'Your nested reply has branched successfully.');
    addReputationPoints(5);
  };

  const handleVoteComment = (commentId: string, type: 'like' | 'dislike') => {
    setComments(prev => prev.map(c => {
      if (c.id !== commentId) return c;

      let likesDiff = 0;
      let dislikesDiff = 0;
      let newVoted: 'like' | 'dislike' | undefined = type;

      if (c.voted === type) {
        // Undo vote
        if (type === 'like') likesDiff = -1;
        else dislikesDiff = -1;
        newVoted = undefined;
      } else {
        // Toggle vote or fresh vote
        if (c.voted === 'like') {
          likesDiff = -1;
          dislikesDiff = 1;
        } else if (c.voted === 'dislike') {
          likesDiff = 1;
          dislikesDiff = -1;
        } else {
          if (type === 'like') likesDiff = 1;
          else dislikesDiff = 1;
        }
      }

      return {
        ...c,
        likes: Math.max(0, c.likes + likesDiff),
        dislikes: Math.max(0, c.dislikes + dislikesDiff),
        voted: newVoted
      };
    }));
  };

  const handleReactComment = (commentId: string, emoji: string) => {
    setComments(prev => prev.map(c => {
      if (c.id !== commentId) return c;
      const count = c.reactions[emoji] || 0;
      const alreadyReacted = c.userReactions?.includes(emoji) ?? false;
      
      const updatedReactions = { ...c.reactions };
      let updatedUserReactions = [...(c.userReactions || [])];

      if (alreadyReacted) {
        updatedReactions[emoji] = Math.max(0, count - 1);
        if (updatedReactions[emoji] === 0) delete updatedReactions[emoji];
        updatedUserReactions = updatedUserReactions.filter(e => e !== emoji);
      } else {
        updatedReactions[emoji] = count + 1;
        updatedUserReactions.push(emoji);
      }

      return {
        ...c,
        reactions: updatedReactions,
        userReactions: updatedUserReactions
      };
    }));
  };

  const handleReportComment = (commentId: string) => {
    setComments(prev => prev.map(c => c.id === commentId ? { ...c, isReported: true } : c));
    onTriggerToast('warning', 'Report Sealed', 'Content reported to Sect Elders. Automated protection masks may temporarily cover it.');
  };

  const handleEditComment = (commentId: string, newText: string) => {
    setComments(prev => prev.map(c => c.id === commentId ? { ...c, content: newText, timestamp: new Date() } : c));
    setEditingCommentId(null);
    onTriggerToast('info', 'Inscription Restructured', 'Your comment was successfully edited in the central scroll database.');
  };

  const handleDeleteComment = (commentId: string) => {
    setComments(prev => prev.filter(c => c.id !== commentId));
    onTriggerToast('error', 'Insight Vaporized', 'Your commentary has been dissolved into standard Qi.');
  };

  // ==========================================
  // 3. NOVEL REVIEW PAVILION HANDLERS
  // ==========================================

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;

    if (demonHeartInvasion) {
      onTriggerToast('error', 'Heart Demon active', 'Review failed to submit.');
      return;
    }

    const avg = (auraRating + ingenuityRating + worlddepthRating + cadenceRating) / 4;

    const newReview: NovelReview = {
      id: `rev-added-${Date.now()}`,
      novelTitle: selectedNovel,
      username: userProfile.username,
      badge: reputationBadgeInfo.title,
      auraRating,
      ingenuityRating,
      worlddepthRating,
      cadenceRating,
      averageRating: avg,
      content: reviewText,
      timestamp: new Date(),
      helpfulCount: 0,
      moderationState: 'approved'
    };

    setReviews(prev => [newReview, ...prev]);
    setReviewText('');
    onTriggerToast('gold', 'Sacred Critique Inscribed', `Review submitted with a dynamic spiritual rating of ${avg.toFixed(1)} stars!`);
    addReputationPoints(25);
  };

  const handleVoteHelpfulReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => {
      if (r.id !== reviewId) return r;
      const isVoted = r.userVotedHelpful;
      return {
        ...r,
        helpfulCount: r.helpfulCount + (isVoted ? -1 : 1),
        userVotedHelpful: !isVoted
      };
    }));
    onTriggerToast('success', 'Critique Appreciated', 'Helpful scroll marker toggled. Recalculating review credibility.');
  };

  const handleAuthorReplyReview = (reviewId: string, replyText: string) => {
    if (!replyText.trim()) return;
    setReviews(prev => prev.map(r => {
      if (r.id !== reviewId) return r;
      return {
        ...r,
        authorReply: {
          username: userProfile.username,
          content: replyText,
          timestamp: new Date()
        }
      };
    }));
    onTriggerToast('gold', 'Scribe Response Released', 'Highlighted author feedback published. Disciples informed.');
  };

  // ==========================================
  // 4. DISCUSSION BOARD HANDLERS
  // ==========================================

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreadTitle.trim() || !newThreadContent.trim()) return;

    const newThread: DiscussionThread = {
      id: `thr-${Date.now()}`,
      title: newThreadTitle,
      category: newThreadCategory,
      author: userProfile.username,
      role: userProfile.role,
      badge: reputationBadgeInfo.title,
      content: newThreadContent,
      timestamp: new Date(),
      repliesCount: 0,
      likes: 1,
      isPinned: false,
      isLocked: false,
      isReported: false
    };

    setThreads(prev => [newThread, ...prev]);
    setShowNewThreadModal(false);
    setNewThreadTitle('');
    setNewThreadContent('');
    onTriggerToast('success', 'Spiritual Topic Anchored', `New topic [${newThreadCategory}] has been anchored on the main forums.`);
    addReputationPoints(15);
  };

  const handleVoteThread = (threadId: string) => {
    setThreads(prev => prev.map(t => {
      if (t.id !== threadId) return t;
      const isLiked = t.userVotedLike;
      return {
        ...t,
        likes: t.likes + (isLiked ? -1 : 1),
        userVotedLike: !isLiked
      };
    }));
  };

  const handleTogglePinThread = (threadId: string) => {
    if (userProfile.role !== 'Moderator' && userProfile.role !== 'Author') {
      onTriggerToast('error', 'Imperial Seal Required', 'Only Sect Elders or Authors may pin this topic.');
      return;
    }
    setThreads(prev => prev.map(t => t.id === threadId ? { ...t, isPinned: !t.isPinned } : t));
    onTriggerToast('gold', 'Topic Anchor Toggled', 'Spiritual pinned flags restructured.');
  };

  const handleToggleLockThread = (threadId: string) => {
    if (userProfile.role !== 'Moderator' && userProfile.role !== 'Author') {
      onTriggerToast('error', 'Abyssal Barrier Unallowed', 'Only Sect Administrators or Authors may toggle topic seals.');
      return;
    }
    setThreads(prev => prev.map(t => t.id === threadId ? { ...t, isLocked: !t.isLocked } : t));
    onTriggerToast('warning', 'Spiritual Seal Activated', 'Comment flows on this topic locked/unlocked.');
  };

  // ==========================================
  // 5. QUOTE GENERATOR
  // ==========================================

  const handlePostQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuoteText.trim()) return;

    const newQuote: QuoteHighlight = {
      id: `q-${Date.now()}`,
      novelTitle: selectedNovel,
      chapterText: newQuoteChapter || 'Chapter Highlights',
      quote: newQuoteText,
      username: userProfile.username,
      badge: reputationBadgeInfo.title,
      timestamp: new Date(),
      reactions: {}
    };

    setQuotes(prev => [newQuote, ...prev]);
    setNewQuoteText('');
    setNewQuoteChapter('');
    setShowQuoteCreator(false);
    onTriggerToast('success', 'Spiritual Quote Etched', 'Your highlight quote is now trending on the global pavilion feed.');
    addReputationPoints(12);
  };

  const handleReactQuote = (quoteId: string, emoji: string) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      const count = q.reactions[emoji] || 0;
      return {
        ...q,
        reactions: {
          ...q.reactions,
          [emoji]: count + 1
        }
      };
    }));
  };

  // ==========================================
  // 6. MODERATION QUEUE HANDLERS
  // ==========================================

  const handleModerateReport = (report: ModerationReport, action: 'keep' | 'dismiss' | 'mute') => {
    if (userProfile.role !== 'Moderator') {
      onTriggerToast('error', 'Guardian Permission Denied', 'You need a Sect Admin identity to operate the Soul Seals.');
      return;
    }

    if (action === 'keep') {
      // Remove or flag content
      if (report.contentType === 'comment') {
        setComments(prev => prev.map(c => c.id === report.contentId ? { ...c, content: '⚔️ [This insight was vaporized by Sect Guardians for non-optimal Qi alignment]', contentRemoved: true } : c));
      } else if (report.contentType === 'review') {
        setReviews(prev => prev.map(r => r.id === report.contentId ? { ...r, moderationState: 'removed', content: '❌ [Spiritual Critique removed for guidelines violation]' } : r));
      } else if (report.contentType === 'thread') {
        setThreads(prev => prev.map(t => t.id === report.contentId ? { ...t, content: '🚫 [Topic archived and contents dissolved]', isLocked: true } : t));
      }
      onTriggerToast('error', 'Content Dissolved', `Report accepted. Content of ${report.reportedUser} was vaporized.`);
    } else if (action === 'dismiss') {
      // Reset reported states
      if (report.contentType === 'comment') {
        setComments(prev => prev.map(c => c.id === report.contentId ? { ...c, isReported: false } : c));
      } else if (report.contentType === 'review') {
        setReviews(prev => prev.map(r => r.id === report.contentId ? { ...r, moderationState: 'approved' } : r));
      } else if (report.contentType === 'thread') {
        setThreads(prev => prev.map(t => t.id === report.contentId ? { ...t, isReported: false } : t));
      }
      onTriggerToast('success', 'Report Banished', 'False alarms banished. Spiritual integrity verified.');
    } else if (action === 'mute') {
      // Mute user
      setMutedUsers(prev => [...prev, report.reportedUser]);
      onTriggerToast('warning', 'Soul Seal Invoked', `Soul of ${report.reportedUser} temporarily sealed from all scroll writing.`);
    }
  };

  // ==========================================
  // COMPUTED SUB-FEED AND SORT FILTER CHANNELS
  // ==========================================

  // Sort and filter comments
  const processedComments = useMemo(() => {
    const list = comments.filter(c => 
      c.novelTitle === selectedNovel && 
      c.chapterNumber === selectedChapter &&
      !c.parentId && // Only top-level first
      (!c.isPrivate || c.username === userProfile.username) // Only see your own private notes
    );

    return [...list].sort((a, b) => {
      if (commentSort === 'newest') return b.timestamp.getTime() - a.timestamp.getTime();
      if (commentSort === 'oldest') return a.timestamp.getTime() - b.timestamp.getTime();
      return b.likes - a.likes; // Top
    });
  }, [comments, selectedNovel, selectedChapter, commentSort, userProfile.username]);

  // Nested replies map helper
  const getCommentReplies = (parentId: string) => {
    return comments.filter(c => c.parentId === parentId);
  };

  // Filter reviews
  const processedReviews = useMemo(() => {
    const list = reviews.filter(r => r.novelTitle === selectedNovel);
    return [...list].sort((a, b) => {
      if (reviewSort === 'newest') return b.timestamp.getTime() - a.timestamp.getTime();
      if (reviewSort === 'rating') return b.averageRating - a.averageRating;
      return b.helpfulCount - a.helpfulCount; // Helpful
    });
  }, [reviews, selectedNovel, reviewSort]);

  // Filter discussions
  const processedThreads = useMemo(() => {
    return threads.filter(t => {
      const matchCategory = threadCategoryFilter === 'All' || t.category === threadCategoryFilter;
      const matchSearch = t.title.toLowerCase().includes(threadSearch.toLowerCase()) || 
                          t.content.toLowerCase().includes(threadSearch.toLowerCase());
      return matchCategory && matchSearch;
    }).sort((a, b) => {
      // Pinned threads always stay on top
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.timestamp.getTime() - a.timestamp.getTime();
    });
  }, [threads, threadCategoryFilter, threadSearch]);

  return (
    <div className="space-y-8 select-text" id="novel-community-matrix">
      
      {/* ==========================================
          A. BRAND HERO HEADER & SIMULATION DECK
          ========================================== */}
      <div className="p-6 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 relative z-10">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[var(--accent-gold)] uppercase font-bold block">
            SACRED SOCIAL PAVILION
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
            Daoist Community Core
          </h2>
          <p className="text-xs text-[var(--text-secondary)] max-w-xl">
            Scribe announcements, chapter comments, comprehensive review metrics, locked debate threads, private scholar notes, and real-time moderator review engines.
          </p>
        </div>

        {/* Dynamic Sandbox Role Toggle & Avatar Deck */}
        <div className="p-4 bg-zinc-950/90 border border-zinc-800 rounded-xl space-y-3 relative z-10 md:w-80">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider">IDENTITY TRANSLATOR</span>
            <div className={`px-2 py-0.5 rounded text-[8px] font-bold font-mono uppercase ${reputationBadgeInfo.color}`}>
              {reputationBadgeInfo.title}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{userProfile.avatar}</span>
            <div className="flex-1 min-w-0">
              {isEditingUsername ? (
                <div className="flex gap-1">
                  <input 
                    type="text" 
                    value={customUsername} 
                    onChange={(e) => setCustomUsername(e.target.value)}
                    className="bg-zinc-900 border border-zinc-700 text-xs px-1.5 py-0.5 rounded text-white focus:outline-none w-28"
                  />
                  <button 
                    onClick={() => {
                      setUserProfile(prev => ({ ...prev, username: customUsername }));
                      setIsEditingUsername(false);
                      onTriggerToast('success', 'Aura Renamed', 'Your public inscription stamp has been updated.');
                    }}
                    className="p-1 bg-amber-500 text-black rounded hover:bg-amber-400 cursor-pointer"
                  >
                    <Check className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <strong className="text-xs text-[var(--text-primary)] truncate block">{userProfile.username}</strong>
                  <button onClick={() => setIsEditingUsername(true)} className="text-[var(--text-muted)] hover:text-white cursor-pointer">
                    <Edit3 className="w-3 h-3" />
                  </button>
                </div>
              )}
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[9px] text-[var(--text-muted)]">Karma: <strong>{userProfile.reputationPoints} Qi</strong></span>
                <span className="text-zinc-600 font-mono text-[9px]">•</span>
                <span className="text-[9px] text-[var(--accent-gold)] font-bold">{userProfile.role} Portal</span>
              </div>
            </div>
          </div>

          {/* Core role selection toggles */}
          <div className="grid grid-cols-3 gap-1 pt-1 bg-zinc-900 p-0.5 rounded-lg border border-zinc-800">
            {(['Reader', 'Author', 'Moderator'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => {
                  setUserProfile(prev => ({ ...prev, role: r }));
                  onTriggerToast('gold', 'Sect Role Translated', `Switched projection channel to [${r}]. Dynamic permissions synced.`);
                }}
                className={`py-1 rounded text-[9px] font-bold uppercase transition-all cursor-pointer ${
                  userProfile.role === r 
                    ? 'bg-[var(--accent-purple)] text-white shadow-xs' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute top-0 right-0 w-80 h-80 bg-[var(--accent-purple)] opacity-[0.02] rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* ==========================================
          SIMULATION / ERROR RECOVERY TOGGLE DECK
          ========================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-950/40 p-4 border border-zinc-900 rounded-xl text-xs">
        <div className="space-y-1">
          <span className="font-bold text-white flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            Vanguard Sandbox Controls
          </span>
          <p className="text-[10px] text-[var(--text-muted)]">Simulate error states, connection blocks, or permission rejections gracefully.</p>
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-end">
          <button 
            onClick={() => {
              setSimulateConnectionError(!simulateConnectionError);
              onTriggerToast(simulateConnectionError ? 'success' : 'error', simulateConnectionError ? 'Portal Handshake Cleaned' : 'Qi Wave Interference', simulateConnectionError ? 'Spiritual flow to the database restored.' : 'Database sync timeout simulated.');
            }}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
              simulateConnectionError 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)]'
            }`}
          >
            {simulateConnectionError ? 'Disable Portal Failure' : 'Simulate API Outage'}
          </button>
          
          <button 
            onClick={() => {
              setDemonHeartInvasion(!demonHeartInvasion);
              onTriggerToast(demonHeartInvasion ? 'success' : 'warning', demonHeartInvasion ? 'Heart-Demons Banished' : 'Demon Heart Invasion', demonHeartInvasion ? 'Full writing permissions recovered.' : 'Permission denied errors simulated for all posts.');
            }}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
              demonHeartInvasion 
                ? 'bg-orange-600 text-white animate-pulse' 
                : 'bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)]'
            }`}
          >
            {demonHeartInvasion ? 'Cure Heart-Demons' : 'Simulate Forbidden Role'}
          </button>
        </div>
      </div>

      {/* ==========================================
          B. PRIMARY SUB-NAVIGATION SYSTEM
          ========================================== */}
      <div className="flex border-b border-[var(--border-color)] justify-start gap-1 p-1 bg-zinc-950/40 rounded-full max-w-2xl overflow-x-auto scrollbar-none">
        {[
          { id: 'feed', label: 'Spiritual Hub', icon: Activity },
          { id: 'comments', label: 'Chapter Comments', icon: MessageSquare },
          { id: 'reviews', label: 'Review Pavilion', icon: Star },
          { id: 'discussions', label: 'Forum Debates', icon: Users },
          { id: 'moderator', label: 'Sect Guardians', icon: ShieldCheck, isModOnly: false }
        ].map((tab) => {
          const IconComp = tab.icon;
          const isSelected = activeTab === tab.id;
          
          return (
            <button 
              key={tab.id}
              onClick={() => {
                if (simulateConnectionError) {
                  onTriggerToast('error', 'Spiritual Qi Broken', 'The server is currently unresponsive. Recover portal status first.');
                  return;
                }
                setActiveTab(tab.id as any);
              }}
              className={`py-2 px-3.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                isSelected 
                  ? 'bg-[var(--accent-purple)] text-white shadow-md' 
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.id === 'moderator' && reportQueue.length > 0 && (
                <span className="bg-red-500 text-white text-[9px] px-1 rounded-full font-mono animate-pulse">
                  {reportQueue.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ==========================================
          C. MAIN INTERACTIVE CONTENT WINDOW GATES
          ========================================== */}
      <AnimatePresence mode="wait">
        
        {/* CONNECTION API OUTAGE STATE */}
        {simulateConnectionError ? (
          <motion.div 
            key="error-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="p-12 text-center bg-red-950/10 border border-red-500/25 rounded-2xl space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto text-red-500 animate-pulse">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h4 className="font-display font-black text-sm text-red-400">Failed to Query the Spiritual Sea</h4>
              <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                Your connection to the NovelIP community databases timed out. The local spirit array failed its handshake.
              </p>
            </div>
            <button 
              onClick={() => {
                setSimulateConnectionError(false);
                onTriggerToast('success', 'Oracle Connected', 'Spiritual signal path recovered successfully.');
              }}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Core Signal
            </button>
          </motion.div>
        ) : (
          
          <>
            {/* 1. TAB: FEED (SPIRITUAL HUB) */}
            {activeTab === 'feed' && (
              <motion.div 
                key="feed-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Community Stats Highlights Ticker */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Active Scribes', value: '14,240', desc: 'Inscribing spiritual lore', icon: Users, color: 'text-amber-500' },
                    { label: 'Chapter Commentary', value: '45,820', desc: 'Insightful debate lines', icon: MessageSquare, color: 'text-purple-400' },
                    { label: 'Sacred Critiques', value: '8,410', desc: 'Sect review scorecards', icon: Star, color: 'text-indigo-400' },
                    { label: 'Total Karma Pool', value: '1,245,000', desc: 'Reputation Qi circulation', icon: Award, color: 'text-emerald-400' }
                  ].map((stat, i) => {
                    const StatIcon = stat.icon;
                    return (
                      <div key={i} className="p-4 bg-zinc-950/60 border border-[var(--border-color)] rounded-xl flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                          <StatIcon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <div>
                          <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase block">{stat.label}</span>
                          <strong className="text-sm font-display font-black text-white block leading-none my-1">{stat.value}</strong>
                          <span className="text-[9px] text-[var(--text-secondary)] leading-none">{stat.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Main Feed split */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left Column: Trending Quotes & Follow Activities */}
                  <div className="lg:col-span-2 space-y-6">
                    
                    {/* Quotes section Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Quote className="w-4 h-4 text-[var(--accent-gold)]" />
                        <h3 className="font-display font-black text-sm text-[var(--text-primary)] uppercase tracking-wider">
                          Vanguard Quotes & Highlights
                        </h3>
                      </div>
                      <button 
                        onClick={() => setShowQuoteCreator(!showQuoteCreator)}
                        className="text-xs text-[var(--accent-gold)] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" /> Inscribe Quote
                      </button>
                    </div>

                    {/* Quote Creator form collapsible */}
                    {showQuoteCreator && (
                      <form onSubmit={handlePostQuote} className="p-4 bg-zinc-950 border border-amber-500/30 rounded-xl space-y-3">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Etch quote onto the pavilion</h4>
                        
                        <div className="space-y-2">
                          <label className="text-[10px] text-zinc-400 block uppercase font-mono">Novel Reference</label>
                          <select 
                            value={selectedNovel} 
                            onChange={(e) => setSelectedNovel(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white"
                          >
                            {FEATURED_NOVELS.map(n => <option key={n.title} value={n.title}>{n.title}</option>)}
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] text-zinc-400 block uppercase font-mono">Chapter Title / Context</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Chapter 45: The Cauldron Shatters" 
                            value={newQuoteChapter} 
                            onChange={(e) => setNewQuoteChapter(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white focus:outline-none"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] text-zinc-400 block uppercase font-mono">Quote Scripture</label>
                          <textarea 
                            rows={3} 
                            placeholder="Type the profound scripture sentence here..." 
                            value={newQuoteText} 
                            onChange={(e) => setNewQuoteText(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white focus:outline-none"
                            required
                          ></textarea>
                        </div>

                        <div className="flex justify-end gap-2 text-xs">
                          <button type="button" onClick={() => setShowQuoteCreator(false)} className="px-3 py-1 bg-zinc-900 rounded text-zinc-400">Cancel</button>
                          <button type="submit" className="px-3 py-1 bg-amber-500 text-black font-bold rounded">Engrave</button>
                        </div>
                      </form>
                    )}

                    {/* Live Quotes list */}
                    <div className="space-y-4">
                      {quotes.map((q) => (
                        <div key={q.id} className="p-5 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl relative space-y-3">
                          <span className="absolute right-4 top-4 text-zinc-700"><Quote className="w-8 h-8 opacity-25" /></span>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-[var(--accent-gold)] font-bold uppercase">{q.novelTitle} • {q.chapterText}</span>
                            <p className="text-xs italic text-[var(--text-primary)] leading-relaxed bg-zinc-950/40 p-3 rounded-lg border border-zinc-900">
                              {q.quote}
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-secondary)] font-sans">
                              <span>Etched by:</span>
                              <strong className="text-white">{q.username}</strong>
                              <span className="text-zinc-600">({q.badge})</span>
                            </div>

                            {/* React Emojis clickers */}
                            <div className="flex gap-1.5 items-center">
                              {['🔥', '💡', '🙏', '😎'].map(emoji => (
                                <button 
                                  key={emoji}
                                  onClick={() => {
                                    handleReactQuote(q.id, emoji);
                                    onTriggerToast('info', 'Emotion Circulated', 'Vanguard core reacted with emotional Qi.');
                                  }}
                                  className="px-2 py-1 bg-zinc-950/80 border border-zinc-850 rounded hover:border-zinc-700 text-[10px] text-zinc-300 transition-all flex items-center gap-1 cursor-pointer"
                                >
                                  <span>{emoji}</span>
                                  <span className="text-[9px] font-mono font-bold text-zinc-500">{q.reactions[emoji] || 0}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Hot Discussions Summary */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 border-t border-zinc-850 pt-6">
                        <TrendingUp className="w-4 h-4 text-purple-400" />
                        <h3 className="font-display font-black text-sm text-[var(--text-primary)] uppercase tracking-wider">
                          Hot Debates & announcements
                        </h3>
                      </div>

                      <div className="space-y-3">
                        {threads.slice(0, 3).map((thr) => (
                          <div 
                            key={thr.id} 
                            onClick={() => {
                              setActiveTab('discussions');
                              setThreadCategoryFilter('All');
                              onTriggerToast('info', 'Fusing Thread Connection', `Teleporting soul matrix to topic: "${thr.title}"`);
                            }}
                            className="p-4 bg-zinc-950/50 hover:bg-zinc-950/80 border border-[var(--border-color)] hover:border-zinc-700 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-4"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                {thr.isPinned && <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-1 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-mono">PINNED</span>}
                                {thr.isLocked && <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-1 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-mono">LOCKED</span>}
                                <span className="bg-zinc-900 border border-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase font-mono">{thr.category}</span>
                              </div>
                              <h4 className="text-xs font-bold text-white">{thr.title}</h4>
                              <p className="text-[10px] text-[var(--text-muted)] font-sans line-clamp-1">{thr.content}</p>
                            </div>

                            <div className="flex items-center gap-3 shrink-0 font-mono text-right text-[10px]">
                              <div>
                                <span className="text-[9px] text-[var(--text-muted)] block">VOTES</span>
                                <strong className="text-white">{thr.likes}</strong>
                              </div>
                              <div>
                                <span className="text-[9px] text-[var(--text-muted)] block">REPLIES</span>
                                <strong className="text-[var(--accent-gold)]">{thr.repliesCount}</strong>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Column: Reputation system and Library following indexes */}
                  <div className="space-y-6">
                    
                    {/* Reputation & Badges sandbox info card */}
                    <div className="p-5 bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-zinc-950 border border-amber-500/20 rounded-2xl space-y-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-[var(--accent-gold)] animate-bounce" />
                        <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
                          Your Spiritual Reputation
                        </h4>
                      </div>

                      <p className="text-[11px] text-[var(--text-secondary)]">
                        Helpful critique reviews, comments, and topic anchors earn you reputation Qi. Ascend your soul realm rank instantly!
                      </p>

                      <div className="space-y-2 bg-zinc-950/80 p-3 rounded-lg border border-zinc-900">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[var(--text-muted)] font-mono">SOUL PATH:</span>
                          <span className="text-white font-bold">{reputationBadgeInfo.title}</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] transition-all duration-500"
                            style={{ width: `${Math.min(100, (userProfile.reputationPoints / 2500) * 100)}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-[9px] text-[var(--text-muted)] font-mono">
                          <span>0 Qi</span>
                          <span className="text-[var(--accent-gold)] font-bold">{userProfile.reputationPoints} Qi Points</span>
                          <span>2,500 Qi</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-white block uppercase font-mono tracking-wider">Sect Badges Earned</span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[9px] rounded font-bold">🧪 Alchemy Master</span>
                          <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] rounded font-bold">📚 Ancient Scholar</span>
                          <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 text-[9px] rounded font-bold">🛡️ Sect Shield</span>
                        </div>
                      </div>
                    </div>

                    {/* Following Authors and Novels dashboard widget */}
                    <div className="p-5 bg-zinc-900/30 border border-[var(--border-color)] rounded-2xl space-y-4">
                      <div className="flex items-center gap-2">
                        <Bookmark className="w-4 h-4 text-purple-400" />
                        <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
                          My Bookmark Scrolls
                        </h4>
                      </div>

                      {/* Authors Followed */}
                      <div className="space-y-2">
                        <span className="text-[10px] text-zinc-400 block font-mono uppercase">Venerable Scribes Following ({followedAuthors.length})</span>
                        {followedAuthors.length === 0 ? (
                          <div className="text-[10px] text-[var(--text-muted)] italic">No author souls bound yet.</div>
                        ) : (
                          <div className="space-y-1.5">
                            {followedAuthors.map(authName => (
                              <div key={authName} className="flex items-center justify-between p-2 bg-zinc-950/40 rounded border border-zinc-900">
                                <span className="text-xs text-white">👑 {authName}</span>
                                <button 
                                  onClick={() => toggleFollowAuthor(authName)}
                                  className="text-[9px] text-red-400 hover:underline cursor-pointer"
                                >
                                  Unbind
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Novels Bookmarked */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[10px] text-zinc-400 block font-mono uppercase">Library Tracks ({followedNovels.length})</span>
                        {followedNovels.length === 0 ? (
                          <div className="text-[10px] text-[var(--text-muted)] italic">Library shelf empty.</div>
                        ) : (
                          <div className="space-y-1.5">
                            {followedNovels.map(title => (
                              <div key={title} className="flex items-center justify-between p-2 bg-zinc-950/40 rounded border border-zinc-900">
                                <span className="text-xs text-zinc-300 truncate max-w-[150px]">📖 {title}</span>
                                <button 
                                  onClick={() => toggleFollowNovel(title)}
                                  className="text-[9px] text-zinc-500 hover:text-white cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>
            )}

            {/* 2. TAB: CHAPTER COMMENTS PLAYGROUND */}
            {activeTab === 'comments' && (
              <motion.div 
                key="comments-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* Book & Chapter SELECTOR row */}
                <div className="p-4 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase text-zinc-500 block">ACTIVE NOVEL PORTAL</label>
                      <select 
                        value={selectedNovel} 
                        onChange={(e) => setSelectedNovel(e.target.value)}
                        className="bg-zinc-950 border border-zinc-800 p-2 rounded text-xs text-white focus:outline-none focus:border-purple-500"
                      >
                        {FEATURED_NOVELS.map(n => <option key={n.title} value={n.title}>{n.title}</option>)}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase text-zinc-500 block font-bold">Chapter Scripture</label>
                      <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded">
                        <button 
                          onClick={() => setSelectedChapter(prev => Math.max(1, prev - 1))}
                          className="px-2.5 py-2 text-zinc-400 hover:text-white border-r border-zinc-800"
                        >
                          -
                        </button>
                        <span className="px-4 text-xs font-bold text-white">Ch. {selectedChapter}</span>
                        <button 
                          onClick={() => setSelectedChapter(prev => prev + 1)}
                          className="px-2.5 py-2 text-zinc-400 hover:text-white border-l border-zinc-800"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bookmark Novel button */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleFollowNovel(selectedNovel)}
                      className={`px-3 py-1.5 text-xs font-bold uppercase rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        followedNovels.includes(selectedNovel)
                          ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-gold)]'
                          : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {followedNovels.includes(selectedNovel) ? 'Library Tracked' : 'Track Scripture'}
                    </button>
                  </div>
                </div>

                {/* Primary comments grid split: Private notes versus public thread comments */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left Column: Comments list and posting engine */}
                  <div className="lg:col-span-2 space-y-6">
                    
                    {/* Sort & Trigger toolbar */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white uppercase tracking-wider block">
                        Chapter Commentary ({comments.filter(c => c.novelTitle === selectedNovel && c.chapterNumber === selectedChapter && !c.parentId && !c.isPrivate).length})
                      </span>
                      
                      {/* Sort Toggles */}
                      <div className="flex items-center bg-zinc-950 p-0.5 rounded border border-zinc-850 text-[10px]">
                        {[
                          { id: 'top', label: 'Top Insights' },
                          { id: 'newest', label: 'Newest' },
                          { id: 'oldest', label: 'Ancient' }
                        ].map((sortOption) => (
                          <button
                            key={sortOption.id}
                            onClick={() => setCommentSort(sortOption.id as any)}
                            className={`px-2 py-1 rounded text-[9px] font-bold uppercase cursor-pointer ${
                              commentSort === sortOption.id 
                                ? 'bg-[var(--accent-purple)] text-white' 
                                : 'text-zinc-500 hover:text-white'
                            }`}
                          >
                            {sortOption.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* New Comment Submission Block */}
                    <form onSubmit={handlePostComment} className="p-4 bg-zinc-900/30 border border-[var(--border-color)] rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-zinc-400 font-mono uppercase block">Add your inscription insight</span>
                        
                        {/* Private Note Toggle */}
                        <button
                          type="button"
                          onClick={() => {
                            setPrivateNoteMode(!privateNoteMode);
                            onTriggerToast('info', privateNoteMode ? 'Public Channel Engaged' : 'Private Journal Engaged', privateNoteMode ? 'Your post will now be visible to all cultivators.' : 'Your post will now be stored as a secret notebook entry.');
                          }}
                          className={`px-2.5 py-1 text-[9px] font-mono uppercase font-bold rounded border transition-all cursor-pointer flex items-center gap-1 ${
                            privateNoteMode 
                              ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                              : 'bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-white'
                          }`}
                        >
                          {privateNoteMode ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          <span>{privateNoteMode ? 'Secret Note mode' : 'Public comment'}</span>
                        </button>
                      </div>

                      <div className="relative">
                        <textarea 
                          rows={3}
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          placeholder={privateNoteMode ? "Reflect on this chapter's lessons. These notes are completely hidden from other readers..." : "Type deep realization... Use @username to call out other sages!"}
                          className="w-full bg-zinc-950 border border-zinc-850 p-3 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                        ></textarea>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-zinc-500">Supports markdown tags and basic character tracking.</span>
                        <button 
                          type="submit"
                          className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <Send className="w-3 h-3" />
                          <span>Etch realization</span>
                        </button>
                      </div>
                    </form>

                    {/* Comments Render loop */}
                    {processedComments.length === 0 ? (
                      <div className="p-12 text-center bg-zinc-950/20 border border-zinc-900 rounded-2xl space-y-3">
                        <MessageSquare className="w-10 h-10 text-zinc-600 mx-auto" />
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">No commentaries refined yet</h4>
                        <p className="text-[11px] text-[var(--text-muted)] max-w-sm mx-auto">
                          Be the first to hit the golden gong of this scripture! Comment below to unlock your daily spiritual feedback bonuses.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {processedComments.map((c) => {
                          const replies = getCommentReplies(c.id);
                          const isOwn = c.username === userProfile.username;
                          
                          return (
                            <div key={c.id} className="space-y-3 border-b border-zinc-850 pb-5">
                              
                              {/* Comment card itself */}
                              <div className={`p-4 rounded-xl border relative space-y-2 transition-all ${
                                isOwn 
                                  ? 'bg-zinc-900/30 border-purple-500/20' 
                                  : 'bg-zinc-950/40 border-[var(--border-color)]'
                              }`}>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-white">{c.username}</span>
                                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold font-mono uppercase ${
                                      c.role === 'Author' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                                      c.role === 'Moderator' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                                      'bg-zinc-900 text-zinc-400'
                                    }`}>
                                      {c.role === 'Author' ? '👑 Scribe' : c.role === 'Moderator' ? '🛡️ Guardian' : c.badge}
                                    </span>
                                  </div>

                                  <div className="text-[10px] text-zinc-500 font-mono">
                                    {c.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </div>
                                </div>

                                {/* EDITING STATE CONTAINER */}
                                {editingCommentId === c.id ? (
                                  <div className="space-y-2 pt-1">
                                    <textarea 
                                      value={editingCommentText}
                                      onChange={(e) => setEditingCommentText(e.target.value)}
                                      className="w-full bg-zinc-900 border border-zinc-700 p-2 rounded text-xs text-white focus:outline-none"
                                    />
                                    <div className="flex justify-end gap-1.5 text-[10px]">
                                      <button onClick={() => setEditingCommentId(null)} className="px-2 py-1 bg-zinc-950 text-zinc-400 rounded">Cancel</button>
                                      <button onClick={() => handleEditComment(c.id, editingCommentText)} className="px-2 py-1 bg-amber-500 text-black font-bold rounded">Apply</button>
                                    </div>
                                  </div>
                                ) : (
                                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
                                    {/* Highlight @mentions in gold */}
                                    {c.content.split(' ').map((word, idx) => {
                                      if (word.startsWith('@')) {
                                        return <strong key={idx} className="text-[var(--accent-gold)] underline decoration-[var(--accent-gold)]/40 cursor-pointer mr-1">{word} </strong>;
                                      }
                                      return word + ' ';
                                    })}
                                  </p>
                                )}

                                {/* Card Toolbar actions */}
                                <div className="flex items-center justify-between border-t border-zinc-850/60 pt-2 text-[10px]">
                                  
                                  {/* Like / Dislike reactions count */}
                                  <div className="flex items-center gap-1">
                                    <button 
                                      onClick={() => handleVoteComment(c.id, 'like')}
                                      className={`p-1 hover:text-[var(--accent-gold)] transition-all flex items-center gap-1 ${c.voted === 'like' ? 'text-[var(--accent-gold)]' : 'text-zinc-500'}`}
                                    >
                                      <ThumbsUp className="w-3 h-3" />
                                      <span className="font-mono">{c.likes}</span>
                                    </button>

                                    <button 
                                      onClick={() => handleVoteComment(c.id, 'dislike')}
                                      className={`p-1 hover:text-red-400 transition-all flex items-center gap-1 ${c.voted === 'dislike' ? 'text-red-400' : 'text-zinc-500'}`}
                                    >
                                      <ThumbsDown className="w-3 h-3" />
                                      <span className="font-mono">{c.dislikes}</span>
                                    </button>

                                    <div className="w-[1px] h-3 bg-zinc-800 mx-1"></div>

                                    {/* Live Reaction Click Emojis */}
                                    {['🔥', '💡', '💩'].map(emoji => (
                                      <button 
                                        key={emoji}
                                        onClick={() => handleReactComment(c.id, emoji)}
                                        className="p-1 hover:bg-zinc-900 rounded transition-all flex items-center gap-0.5"
                                      >
                                        <span>{emoji}</span>
                                        <span className="text-[9px] text-zinc-600 font-mono">{(c.reactions && c.reactions[emoji]) || 0}</span>
                                      </button>
                                    ))}

                                  </div>

                                  {/* Edit, Delete, Reply, Report actions deck */}
                                  <div className="flex items-center gap-2 text-zinc-500">
                                    <button 
                                      onClick={() => {
                                        setReplyTargetId(c.id);
                                        setNewReplyText(`@${c.username} `);
                                      }}
                                      className="hover:text-white transition-all cursor-pointer flex items-center gap-0.5"
                                    >
                                      <MessageSquare className="w-3 h-3" />
                                      <span>Reply</span>
                                    </button>

                                    {isOwn ? (
                                      <>
                                        <button 
                                          onClick={() => {
                                            setEditingCommentId(c.id);
                                            setEditingCommentText(c.content);
                                          }}
                                          className="hover:text-[var(--accent-gold)] transition-all cursor-pointer"
                                        >
                                          Edit
                                        </button>
                                        <button 
                                          onClick={() => handleDeleteComment(c.id)}
                                          className="hover:text-red-400 transition-all cursor-pointer"
                                        >
                                          Delete
                                        </button>
                                      </>
                                    ) : (
                                      <button 
                                        onClick={() => handleReportComment(c.id)}
                                        className="hover:text-amber-500 transition-all cursor-pointer flex items-center gap-0.5"
                                        title="Report comment to sect admins"
                                      >
                                        <Flag className="w-3 h-3" />
                                        <span>Report</span>
                                      </button>
                                    )}
                                  </div>

                                </div>

                              </div>

                              {/* Nested replies threaded container */}
                              {replies.length > 0 && (
                                <div className="pl-6 border-l-2 border-zinc-800 space-y-2">
                                  {replies.map(rep => {
                                    const isOwnReply = rep.username === userProfile.username;
                                    return (
                                      <div key={rep.id} className="p-3 bg-zinc-950/20 border border-zinc-900/80 rounded-lg space-y-1.5 text-[11px]">
                                        <div className="flex items-center justify-between text-[10px]">
                                          <div className="flex items-center gap-1.5">
                                            <strong className="text-white">{rep.username}</strong>
                                            <span className="text-[8px] bg-zinc-900 px-1 rounded text-zinc-500 font-mono uppercase">{rep.badge}</span>
                                          </div>
                                          <span className="text-zinc-600 font-mono">{rep.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>

                                        <p className="text-zinc-300 font-sans leading-relaxed">
                                          {rep.content.split(' ').map((word, idx) => {
                                            if (word.startsWith('@')) {
                                              return <strong key={idx} className="text-[var(--accent-gold)] mr-1">{word} </strong>;
                                            }
                                            return word + ' ';
                                          })}
                                        </p>

                                        <div className="flex items-center justify-between border-t border-zinc-900/60 pt-1 text-[9px] text-zinc-500">
                                          <div className="flex items-center gap-2">
                                            <button 
                                              onClick={() => handleVoteComment(rep.id, 'like')}
                                              className={`flex items-center gap-0.5 hover:text-amber-500 ${rep.voted === 'like' ? 'text-amber-500' : ''}`}
                                            >
                                              <ThumbsUp className="w-2.5 h-2.5" />
                                              <span>{rep.likes}</span>
                                            </button>
                                          </div>

                                          {isOwnReply && (
                                            <button 
                                              onClick={() => handleDeleteComment(rep.id)}
                                              className="hover:text-red-400"
                                            >
                                              Delete
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {/* INLINE REPLY WRAPPER FOR THREADS */}
                              {replyTargetId === c.id && (
                                <div className="pl-6 pt-1 space-y-2">
                                  <div className="flex gap-2">
                                    <input 
                                      type="text" 
                                      value={newReplyText}
                                      onChange={(e) => setNewReplyText(e.target.value)}
                                      placeholder="Write your nested rebuttal..."
                                      className="flex-1 bg-zinc-950 border border-zinc-850 p-2 rounded text-xs text-white focus:outline-none"
                                    />
                                    <button 
                                      onClick={() => handlePostReply(c.id)}
                                      className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded"
                                    >
                                      Send
                                    </button>
                                    <button 
                                      onClick={() => setReplyTargetId(null)}
                                      className="px-2 py-1 bg-zinc-900 text-zinc-400 text-xs rounded"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              )}

                            </div>
                          );
                        })}
                      </div>
                    )}

                  </div>

                  {/* Right Column: Private Notes space */}
                  <div className="space-y-6">
                    
                    {/* Private Journaling info block */}
                    <div className="p-5 bg-gradient-to-br from-zinc-950 to-blue-950/20 border border-blue-500/15 rounded-2xl space-y-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-blue-400" />
                        <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
                          My Scholar Scroll Notes
                        </h4>
                      </div>

                      <p className="text-[11px] text-[var(--text-secondary)] font-sans">
                        Notes here are entirely private to your soul. Use this space for compiling plot speculation or chapter secrets.
                      </p>

                      {/* Display list of private notes */}
                      <div className="space-y-3">
                        {comments.filter(c => c.novelTitle === selectedNovel && c.chapterNumber === selectedChapter && c.isPrivate && c.username === userProfile.username).length === 0 ? (
                          <div className="p-4 rounded bg-zinc-950/80 border border-zinc-900 text-center text-[10px] text-[var(--text-muted)] italic">
                            No private notes in this chapter yet. Toggle "Secret Note mode" above to write one!
                          </div>
                        ) : (
                          comments.filter(c => c.novelTitle === selectedNovel && c.chapterNumber === selectedChapter && c.isPrivate && c.username === userProfile.username).map(note => (
                            <div key={note.id} className="p-3 bg-zinc-950 border border-blue-500/10 rounded-lg relative space-y-1.5">
                              <span className="absolute top-2 right-2 text-blue-400/30 font-mono text-[8px] uppercase font-bold">PRIVATE</span>
                              <p className="text-[11px] text-zinc-300 font-sans pr-10">{note.content}</p>
                              
                              <div className="flex items-center justify-between text-[9px] text-zinc-500 border-t border-zinc-900/60 pt-1">
                                <span>{note.timestamp.toLocaleDateString()}</span>
                                <button onClick={() => handleDeleteComment(note.id)} className="text-red-400 hover:underline">Vaporize</button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Quick anti-spam warning limits */}
                    <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl space-y-2 text-[10px] text-[var(--text-secondary)]">
                      <strong className="text-white uppercase block font-mono text-[9px]">Sect Qi Shields Active</strong>
                      <p>To avoid heart-demon corruption, comments are rate-limited to 5 per minute for low-karma disciples. High Quality contributions boost your limit.</p>
                    </div>

                  </div>

                </div>

              </motion.div>
            )}

            {/* 3. TAB: NOVEL REVIEW PAVILION */}
            {activeTab === 'reviews' && (
              <motion.div 
                key="reviews-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Book Selector Header */}
                <div className="p-4 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-[var(--accent-gold)] font-bold uppercase block">CRITIQUE CORE INDEX</span>
                    <h3 className="text-sm font-bold text-white uppercase">Inspecting reviews for: <span className="text-[var(--accent-gold)]">{selectedNovel}</span></h3>
                  </div>

                  <select 
                    value={selectedNovel} 
                    onChange={(e) => setSelectedNovel(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 p-2 rounded text-xs text-white focus:outline-none"
                  >
                    {FEATURED_NOVELS.map(n => <option key={n.title} value={n.title}>{n.title}</option>)}
                  </select>
                </div>

                {/* Left Columns Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Review lists & reply */}
                  <div className="lg:col-span-2 space-y-6">
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white uppercase tracking-wider block">
                        Spiritual Reviews Inscribed ({processedReviews.length})
                      </span>

                      <div className="flex items-center bg-zinc-950 p-0.5 rounded border border-zinc-850 text-[10px]">
                        {[
                          { id: 'helpful', label: 'Helpful Votes' },
                          { id: 'newest', label: 'Newest Critiques' },
                          { id: 'rating', label: 'By Rating Score' }
                        ].map((sortOption) => (
                          <button
                            key={sortOption.id}
                            onClick={() => setReviewSort(sortOption.id as any)}
                            className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase cursor-pointer ${
                              reviewSort === sortOption.id 
                                ? 'bg-[var(--accent-purple)] text-white' 
                                : 'text-zinc-500 hover:text-white'
                            }`}
                          >
                            {sortOption.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Active Reviews List */}
                    {processedReviews.length === 0 ? (
                      <div className="p-12 text-center bg-zinc-950/20 border border-zinc-900 rounded-2xl space-y-3">
                        <Star className="w-10 h-10 text-zinc-600 mx-auto" />
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">No critiques inscribed yet</h4>
                        <p className="text-[11px] text-[var(--text-muted)] max-w-sm mx-auto">
                          Be the first grand scholar to write a review scorecard for this novel! Reviewing awards massive Karma Qi.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {processedReviews.map((rev) => {
                          const isReplying = userProfile.role === 'Author' || userProfile.role === 'Moderator';
                          
                          return (
                            <div key={rev.id} className="p-5 bg-zinc-950/40 border border-[var(--border-color)] rounded-2xl space-y-4">
                              
                              {/* Header info */}
                              <div className="flex items-start justify-between gap-4">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <strong className="text-xs text-white">{rev.username}</strong>
                                    <span className="text-[8px] bg-zinc-900 px-1 rounded text-zinc-400 font-mono uppercase">{rev.badge}</span>
                                    {rev.moderationState === 'flagged' && (
                                      <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[8px] px-1 rounded font-bold">FLAGGED</span>
                                    )}
                                  </div>
                                  <span className="text-[9px] text-zinc-500 font-mono">{rev.timestamp.toLocaleDateString()}</span>
                                </div>

                                {/* Star Score rating overall */}
                                <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-center font-mono shrink-0">
                                  <span className="text-[9px] text-[var(--accent-gold)] block uppercase font-bold leading-none mb-1">SCORE</span>
                                  <strong className="text-sm text-white leading-none">{rev.averageRating.toFixed(2)}</strong>
                                  <span className="text-[10px] text-[var(--accent-gold)] ml-0.5">★</span>
                                </div>
                              </div>

                              {/* Specific Metrics Breakdown expandable block */}
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-zinc-950/80 p-2.5 rounded-lg border border-zinc-900 text-[10px] font-mono">
                                <div>
                                  <span className="text-zinc-500 block uppercase">Qi Aura:</span>
                                  <strong className="text-white">{rev.auraRating} / 5</strong>
                                </div>
                                <div>
                                  <span className="text-zinc-500 block uppercase">Plot Arc:</span>
                                  <strong className="text-white">{rev.ingenuityRating} / 5</strong>
                                </div>
                                <div>
                                  <span className="text-zinc-500 block uppercase">World Depth:</span>
                                  <strong className="text-white">{rev.worlddepthRating} / 5</strong>
                                </div>
                                <div>
                                  <span className="text-zinc-500 block uppercase">Prose Cadence:</span>
                                  <strong className="text-white">{rev.cadenceRating} / 5</strong>
                                </div>
                              </div>

                              {/* Content Critique text */}
                              <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
                                {rev.content}
                              </p>

                              {/* Highlighted Author Reply block if any */}
                              {rev.authorReply && (
                                <div className="p-4 bg-gradient-to-r from-amber-500/5 to-zinc-950 border-l-2 border-[var(--accent-gold)] rounded-r-xl space-y-1.5">
                                  <div className="flex items-center gap-2 text-[10px]">
                                    <strong className="text-[var(--accent-gold)]">👑 Author Highlighted Reply</strong>
                                    <span className="text-zinc-500 font-mono">• {rev.authorReply.timestamp.toLocaleDateString()}</span>
                                  </div>
                                  <p className="text-xs text-zinc-300 font-sans italic">
                                    "{rev.authorReply.content}"
                                  </p>
                                </div>
                              )}

                              {/* Action deck */}
                              <div className="flex items-center justify-between border-t border-zinc-850 pt-2 text-[10px]">
                                <button 
                                  onClick={() => handleVoteHelpfulReview(rev.id)}
                                  className={`px-3 py-1 bg-zinc-900 rounded hover:border-zinc-700 transition-all flex items-center gap-1.5 cursor-pointer ${
                                    rev.userVotedHelpful ? 'text-amber-500 border border-amber-500/25' : 'text-zinc-500 border border-zinc-850'
                                  }`}
                                >
                                  <ThumbsUp className="w-3 h-3" />
                                  <span>Was this helpful? ({rev.helpfulCount})</span>
                                </button>

                                {/* Author Reply Trigger Form */}
                                {isReplying && !rev.authorReply && (
                                  <div className="flex-1 max-w-xs pl-4">
                                    <form 
                                      onSubmit={(e) => {
                                        e.preventDefault();
                                        const input = (e.target as any).elements.reply;
                                        handleAuthorReplyReview(rev.id, input.value);
                                        input.value = '';
                                      }}
                                      className="flex gap-1.5"
                                    >
                                      <input 
                                        type="text" 
                                        name="reply"
                                        placeholder="Type author reaction..." 
                                        className="bg-zinc-950 border border-zinc-800 p-1.5 rounded text-[10px] text-white focus:outline-none flex-1"
                                        required
                                      />
                                      <button type="submit" className="px-2 py-1 bg-amber-500 text-black font-bold rounded text-[9px] uppercase tracking-wider">Reply</button>
                                    </form>
                                  </div>
                                )}
                              </div>

                            </div>
                          );
                        })}
                      </div>
                    )}

                  </div>

                  {/* Right Column: Rate and post review */}
                  <div className="space-y-6">
                    
                    <form onSubmit={handlePostReview} className="p-5 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-850">
                        <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
                        <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
                          Inscribe Critique Scorecard
                        </h4>
                      </div>

                      {/* Ratings categories with visual indicators */}
                      <div className="space-y-3.5 text-xs">
                        {[
                          { key: 'aura', state: auraRating, setter: setAuraRating, label: 'Spiritual Qi Aura', desc: 'Consistency of magic & cultivation systems.' },
                          { key: 'ingenuity', state: ingenuityRating, setter: setIngenuityRating, label: 'Plot Ingenuity', desc: 'Logic patterns, suspense, and core arcs.' },
                          { key: 'worlddepth', state: worlddepthRating, setter: setWorlddepthRating, label: 'Worldbuilding Depth', desc: 'Sect layout, dynamic economies, geography.' },
                          { key: 'cadence', state: cadenceRating, setter: setCadenceRating, label: 'Writing Prose Cadence', desc: 'Grammar stability, vocabulary, and flow.' }
                        ].map((metric) => (
                          <div key={metric.key} className="space-y-1.5">
                            <div className="flex justify-between items-center">
                              <div>
                                <span className="font-bold text-white block">{metric.label}</span>
                                <span className="text-[9px] text-[var(--text-muted)]">{metric.desc}</span>
                              </div>
                              <span className="text-xs font-mono font-bold text-[var(--accent-gold)]">{metric.state} ★</span>
                            </div>

                            {/* Simple Star Selector blocks */}
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map(num => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => metric.setter(num)}
                                  className={`flex-1 py-1 rounded font-bold font-mono text-[10px] cursor-pointer border ${
                                    metric.state >= num
                                      ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-gold)]'
                                      : 'bg-zinc-950 border-zinc-900 text-zinc-600 hover:text-white'
                                  }`}
                                >
                                  {num}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Critique text content */}
                      <div className="space-y-1.5 pt-2">
                        <label className="text-[10px] text-zinc-400 font-mono uppercase block">Critique Scroll Text</label>
                        <textarea 
                          rows={4}
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          placeholder="Write a comprehensive review. Readers appreciate balanced breakdowns explaining prose rhythm and system mechanics..."
                          className="w-full bg-zinc-950 border border-zinc-850 p-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                          required
                        ></textarea>
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs uppercase tracking-wider rounded-lg hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer shadow-md"
                      >
                        Inscribe Critique (+25 Karma Qi)
                      </button>

                    </form>

                  </div>

                </div>

              </motion.div>
            )}

            {/* 4. TAB: DISCUSSION BOARD & DEBATES */}
            {activeTab === 'discussions' && (
              <motion.div 
                key="discussions-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* Search and Category filters toolbar */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-zinc-900/30 border border-zinc-800/80 rounded-2xl">
                  
                  {/* Forum category triggers */}
                  <div className="flex flex-wrap gap-1.5">
                    {['All', 'Lore', 'Kingdom Building', 'Sect Wars', 'Alchemy', 'Q&A', 'Announcements'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setThreadCategoryFilter(cat)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                          threadCategoryFilter === cat 
                            ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-gold)] font-black' 
                            : 'bg-zinc-900 border-zinc-800/80 text-[var(--text-secondary)] hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Input search and add topic trigger */}
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-zinc-500" />
                      <input 
                        type="text" 
                        value={threadSearch}
                        onChange={(e) => setThreadSearch(e.target.value)}
                        placeholder="Search debate board..."
                        className="pl-8 pr-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-white focus:outline-none w-44"
                      />
                    </div>

                    <button 
                      onClick={() => setShowNewThreadModal(true)}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Anchor Topic
                    </button>
                  </div>

                </div>

                {/* MODAL FOR NEW THREAD ATTACHMENT */}
                {showNewThreadModal && (
                  <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl max-w-md w-full space-y-4"
                    >
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">Anchor Forum Debate Topic</h3>
                        <button onClick={() => setShowNewThreadModal(false)} className="text-zinc-400 hover:text-white font-bold text-xs">X</button>
                      </div>

                      <form onSubmit={handleCreateThread} className="space-y-4 text-xs">
                        
                        <div className="space-y-1">
                          <label className="text-[10px] text-zinc-500 font-mono uppercase block">Category</label>
                          <select 
                            value={newThreadCategory} 
                            onChange={(e) => setNewThreadCategory(e.target.value as any)}
                            className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded text-white"
                          >
                            {['Lore', 'Kingdom Building', 'Sect Wars', 'Alchemy', 'Q&A', 'Announcements'].map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] text-zinc-500 font-mono uppercase block">Topic Title</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Traditional golden core destroys modern mechanical nanite systems!" 
                            value={newThreadTitle}
                            onChange={(e) => setNewThreadTitle(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded text-white"
                            required
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] text-zinc-500 font-mono uppercase block">Debate Argument Inscription</label>
                          <textarea 
                            rows={5}
                            placeholder="State your opening argument clearly here. Encourage fellow Daoists to participate respectfully..."
                            value={newThreadContent}
                            onChange={(e) => setNewThreadContent(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded text-white"
                            required
                          ></textarea>
                        </div>

                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => setShowNewThreadModal(false)} className="px-3 py-1.5 bg-zinc-900 rounded text-zinc-400">Cancel</button>
                          <button type="submit" className="px-4 py-1.5 bg-purple-600 text-white font-bold rounded">Anchor Topic</button>
                        </div>

                      </form>

                    </motion.div>
                  </div>
                )}

                {/* Discussions debate list */}
                {processedThreads.length === 0 ? (
                  <div className="p-12 text-center bg-zinc-950/20 border border-zinc-900 rounded-2xl space-y-3">
                    <Users className="w-10 h-10 text-zinc-600 mx-auto" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">No matching topics archived</h4>
                    <p className="text-[11px] text-[var(--text-muted)] max-w-sm mx-auto">
                      Your search returned no spiritual debates in this forum sect. Try widening your keyword search or create your own topic!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {processedThreads.map((thr) => {
                      const isOwn = thr.author === userProfile.username;
                      const canModerate = userProfile.role === 'Moderator' || userProfile.role === 'Author';
                      
                      return (
                        <div key={thr.id} className="p-5 bg-zinc-950/40 border border-[var(--border-color)] rounded-2xl space-y-3">
                          
                          {/* Top row categories and tools */}
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {thr.isPinned && (
                                <span className="bg-amber-500/15 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest font-mono flex items-center gap-0.5">
                                  <Pin className="w-2.5 h-2.5" /> Pinned
                                </span>
                              )}
                              {thr.isLocked && (
                                <span className="bg-red-500/15 text-red-500 border border-red-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest font-mono flex items-center gap-0.5">
                                  <Lock className="w-2.5 h-2.5" /> Sealed
                                </span>
                              )}
                              <span className="bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded text-[8px] font-bold uppercase font-mono">{thr.category}</span>
                            </div>

                            <span className="text-[10px] text-zinc-500 font-mono">{thr.timestamp.toLocaleDateString()}</span>
                          </div>

                          {/* Title and opening */}
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-white hover:text-[var(--accent-gold)] transition-colors">{thr.title}</h4>
                            <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                              {thr.content}
                            </p>
                          </div>

                          {/* Footer row user profiles, votes, and moderation seals */}
                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-850/60 pt-3 text-[10px]">
                            
                            <div className="flex items-center gap-1.5 text-zinc-400">
                              <span>Proposed by:</span>
                              <strong className="text-white">{thr.author}</strong>
                              <span className="text-[8px] bg-zinc-900 px-1 rounded text-zinc-500 uppercase">{thr.badge}</span>
                            </div>

                            {/* Votes and lock actions */}
                            <div className="flex items-center gap-3">
                              
                              <button 
                                onClick={() => {
                                  handleVoteThread(thr.id);
                                  onTriggerToast('success', 'Realization Circulated', 'Profound agreement submitted to general registry.');
                                }}
                                className={`px-2.5 py-1 bg-zinc-900 rounded hover:border-zinc-700 transition-all flex items-center gap-1 cursor-pointer border ${
                                  thr.userVotedLike ? 'text-amber-500 border-amber-500/25' : 'text-zinc-500 border-zinc-850'
                                }`}
                              >
                                <ThumbsUp className="w-3 h-3" />
                                <span>Support ({thr.likes})</span>
                              </button>

                              {/* Pinned & Locked moderation triggers */}
                              {canModerate && (
                                <>
                                  <button 
                                    onClick={() => handleTogglePinThread(thr.id)}
                                    className="p-1 text-zinc-500 hover:text-amber-500 transition-colors cursor-pointer"
                                    title="Toggle pinned anchor state"
                                  >
                                    <Pin className="w-3.5 h-3.5" />
                                  </button>

                                  <button 
                                    onClick={() => handleToggleLockThread(thr.id)}
                                    className="p-1 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                                    title="Toggle thread lock seal"
                                  >
                                    {thr.isLocked ? <Unlock className="w-3.5 h-3.5 text-red-500" /> : <Lock className="w-3.5 h-3.5" />}
                                  </button>
                                </>
                              )}

                              {/* Simple report trigger */}
                              {!isOwn && (
                                <button 
                                  onClick={() => {
                                    setThreads(prev => prev.map(t => t.id === thr.id ? { ...t, isReported: true } : t));
                                    onTriggerToast('warning', 'Topic reported', 'Sent to Sect Admin moderation queue.');
                                  }}
                                  className="p-1 text-zinc-500 hover:text-red-400 transition-colors"
                                  title="Report inflammatory debate"
                                >
                                  <Flag className="w-3.5 h-3.5" />
                                </button>
                              )}

                            </div>

                          </div>

                          {/* Closed debate state placeholder warning if locked */}
                          {thr.isLocked && (
                            <div className="p-3 bg-red-950/10 border border-red-500/20 rounded-xl flex items-center gap-2 mt-2">
                              <Lock className="w-4 h-4 text-red-500 shrink-0" />
                              <p className="text-[10px] text-[var(--text-secondary)] font-sans leading-none">
                                <strong>Thread Sealed by Sect Guardian:</strong> Content was frozen due to excessive fire-qi corruption. Comments are closed.
                              </p>
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>
                )}

              </motion.div>
            )}

            {/* 5. TAB: MODERATOR SANCTUARY PANEL */}
            {activeTab === 'moderator' && (
              <motion.div 
                key="moderator-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* Banner alert if your selected role is not moderator */}
                {userProfile.role !== 'Moderator' && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/25 rounded-2xl flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <strong className="text-xs text-amber-400 block uppercase font-mono tracking-wider leading-none">Sanctuary Warning: Low-Integrity Projection</strong>
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        Your projection role is currently <strong>{userProfile.role}</strong>. Scribes are allowed to inspect the Sect Sanctuary logs, but they cannot invoke the Soul Seals. Switch your profile identity role to **Moderator** above to run interactive action commands!
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left columns: Active reports list */}
                  <div className="lg:col-span-2 space-y-4">
                    
                    <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                      <span className="text-xs font-bold text-white uppercase tracking-wider block">
                        Spiritual Security Reports Queue ({reportQueue.length})
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">Real-time update stream</span>
                    </div>

                    {reportQueue.length === 0 ? (
                      <div className="p-12 text-center bg-zinc-950/20 border border-zinc-900 rounded-2xl space-y-3">
                        <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Spiritual Sea Completely Harmonious</h4>
                        <p className="text-[11px] text-[var(--text-muted)] max-w-sm mx-auto">
                          Zero flagged comments or reviews in the pending pipeline. Sages are communicating with high spiritual integrity.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {reportQueue.map((rep) => (
                          <div key={rep.id} className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl space-y-3">
                            <div className="flex justify-between items-center text-[10px]">
                              <div className="flex items-center gap-2">
                                <span className="bg-red-500/15 text-red-500 border border-red-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase font-mono tracking-widest">
                                  {rep.contentType} FLAG
                                </span>
                                <span className="text-zinc-500 font-mono">Reported User: <strong>{rep.reportedUser}</strong></span>
                              </div>
                              <span className="text-zinc-500 font-mono">{rep.timestamp.toLocaleTimeString()}</span>
                            </div>

                            <div className="space-y-1 p-2 bg-zinc-950/80 rounded border border-zinc-900 text-xs italic text-zinc-400 font-sans">
                              "{rep.contentSnippet}"
                            </div>

                            <div className="text-[10px] text-zinc-500 font-sans leading-relaxed">
                              <strong>Trigger reason:</strong> {rep.reporterReason}
                            </div>

                            {/* Actions bar */}
                            <div className="flex items-center justify-end gap-2 border-t border-zinc-900/60 pt-2 text-[10px]">
                              
                              <button 
                                onClick={() => handleModerateReport(rep, 'dismiss')}
                                className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded cursor-pointer transition-all"
                              >
                                Dismiss Report
                              </button>

                              <button 
                                onClick={() => handleModerateReport(rep, 'keep')}
                                className="px-2.5 py-1 bg-red-950/40 border border-red-500/20 hover:bg-red-950 text-red-400 rounded cursor-pointer transition-all font-bold"
                              >
                                Dissolve Content
                              </button>

                              <button 
                                onClick={() => handleModerateReport(rep, 'mute')}
                                className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded cursor-pointer transition-all"
                              >
                                Seal User Soul
                              </button>

                            </div>

                          </div>
                        ))}
                      </div>
                    )}

                  </div>

                  {/* Right columns: Suspended accounts log database */}
                  <div className="space-y-6">
                    
                    {/* Locked / sealed cultivators index */}
                    <div className="p-5 bg-zinc-900/30 border border-[var(--border-color)] rounded-2xl space-y-4">
                      
                      <div className="flex items-center gap-2">
                        <UserX className="w-4 h-4 text-red-500" />
                        <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">
                          Sealed Cultivator Souls
                        </h4>
                      </div>

                      <p className="text-[11px] text-[var(--text-secondary)] font-sans">
                        Users listed here have had their spiritual channel vocal chords sealed due to bad karma alignment.
                      </p>

                      <div className="space-y-2">
                        {mutedUsers.map(u => (
                          <div key={u} className="flex items-center justify-between p-2.5 bg-zinc-950/80 rounded border border-zinc-900 text-xs text-zinc-400">
                            <span>❌ {u}</span>
                            <button 
                              onClick={() => {
                                if (userProfile.role !== 'Moderator') {
                                  onTriggerToast('error', 'Integrity check failed', 'Mute removal requires administrator credentials.');
                                  return;
                                }
                                setMutedUsers(prev => prev.filter(item => item !== u));
                                onTriggerToast('success', 'Soul Restored', `Unsealed ${u}. Voice restored.`);
                              }}
                              className="text-[10px] text-zinc-500 hover:text-white underline cursor-pointer"
                            >
                              Release Seal
                            </button>
                          </div>
                        ))}
                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>
            )}

          </>
        )}

      </AnimatePresence>

    </div>
  );
}
