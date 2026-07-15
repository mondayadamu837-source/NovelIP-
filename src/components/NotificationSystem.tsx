import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, BellOff, Mail, ShieldAlert, BadgeCheck, DollarSign, Heart, 
  MessageSquare, Star, ArrowRight, Check, CheckSquare, Trash2, Archive, 
  Settings, Sliders, Volume2, VolumeX, Sparkles, Filter, Search, Clock, 
  AlertCircle, RefreshCw, Moon, Eye, EyeOff, CheckCircle2, Inbox, Info, 
  HelpCircle, Laptop, ShieldCheck, Zap, Send, FileText, Globe, UserPlus, Calendar,
  ToggleLeft, ToggleRight
} from 'lucide-react';

// Types definition
export interface SystemNotification {
  id: string;
  type: 
    | 'chapter_published' 
    | 'new_novel' 
    | 'comment_reply' 
    | 'comment_like' 
    | 'follow' 
    | 'chapter_scheduled' 
    | 'review_received' 
    | 'mention' 
    | 'system_announcement' 
    | 'moderation_action' 
    | 'payout_update';
  category: 'reader' | 'author' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  isArchived: boolean;
  relatedEntity?: {
    type: 'novel' | 'chapter' | 'author' | 'comment' | 'payout';
    id: string;
    name: string;
    extra?: string;
  };
}

export interface UserPreferences {
  // Types
  notifyChapterPublished: boolean;
  notifyNewNovel: boolean;
  notifyCommentReply: boolean;
  notifyCommentLike: boolean;
  notifyFollow: boolean;
  notifyChapterScheduled: boolean;
  notifyReviewReceived: boolean;
  notifyMention: boolean;
  notifySystemAnnouncement: boolean;
  notifyModerationAction: boolean;
  notifyPayoutUpdate: boolean;

  // Channels
  channelInApp: boolean;
  channelEmail: boolean;
  channelPush: boolean;

  // DND / Quiet Hours
  quietHoursEnabled: boolean;
  quietHoursStart: string; // "22:00"
  quietHoursEnd: string;   // "08:00"
  
  // Frequency
  emailDigestFrequency: 'instant' | 'daily' | 'weekly' | 'disabled';
}

export interface DispatchLog {
  id: string;
  timestamp: Date;
  recipient: string;
  subject: string;
  body: string;
  status: 'sent' | 'queued' | 'suppressed_dnd';
  channel: 'email' | 'push';
}

// Initial robust notification base
const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif-1',
    type: 'chapter_published',
    category: 'reader',
    title: 'New Scripture Forged',
    message: 'Chapter 343: "The Core Re-refined" of "A Sage Rising from the Mud" has been published by Grandmaster Void.',
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
    isRead: false,
    isArchived: false,
    relatedEntity: { type: 'chapter', id: 'c-343', name: 'Chapter 343', extra: 'A Sage Rising from the Mud' }
  },
  {
    id: 'notif-2',
    type: 'comment_reply',
    category: 'reader',
    title: 'Immortal Rebuttal Received',
    message: 'Daoist_Aether replied to your review: "I disagree, the alchemy mechanics here follow strict spiritual logic!"',
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    isRead: false,
    isArchived: false,
    relatedEntity: { type: 'comment', id: 'comm-88', name: 'Daoist_Aether Review reply' }
  },
  {
    id: 'notif-3',
    type: 'payout_update',
    category: 'author',
    title: 'Spirit Stone Earnings Released',
    message: 'Your monthly royalty of 1,240,000 Spirit Stones ($12,400.00 equivalent) has been successfully disbursed to your bank anchor.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    isRead: false,
    isArchived: false,
    relatedEntity: { type: 'payout', id: 'pay-777', name: 'June Royalties' }
  },
  {
    id: 'notif-4',
    type: 'comment_like',
    category: 'author',
    title: 'Spiritual Resonance Sparked',
    message: 'Celestial_Sovereign and 4 other readers liked your note on Chapter 110 of "Eldritch Chef".',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18), // 18 hours ago
    isRead: true,
    isArchived: false,
    relatedEntity: { type: 'comment', id: 'comm-110', name: 'Chapter 110 note' }
  },
  {
    id: 'notif-5',
    type: 'system_announcement',
    category: 'system',
    title: 'Divine Tribulation: Scheduled Downtime',
    message: 'Central Dao servers will undergo a spiritual refinement update on July 18th, 02:00 to 04:00 UTC. Readers may experience brief latency spikes.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    isRead: true,
    isArchived: false
  },
  {
    id: 'notif-6',
    type: 'moderation_action',
    category: 'system',
    title: 'Critique Guidelines Reminder',
    message: 'Sect elders reviewed a reported comment on your review. The comment was removed under Section 4: Mutual Dao Respect.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    isRead: true,
    isArchived: true
  }
];

interface NotificationSystemProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

export default function NotificationSystem({ onTriggerToast }: NotificationSystemProps) {
  // Tabs for main configuration view
  const [activeSubTab, setActiveSubTab] = useState<'feed' | 'preferences' | 'logs'>('feed');

  // Core State
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);
  const [filterCategory, setFilterCategory] = useState<'all' | 'reader' | 'author' | 'system' | 'archived'>('all');
  const [filterUnreadOnly, setFilterUnreadOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Simulation switches
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [simulateErrorState, setSimulateErrorState] = useState<boolean>(false);
  const [simulatePushDenied, setSimulatePushDenied] = useState<boolean>(false);

  // Delivery preferences state
  const [preferences, setPreferences] = useState<UserPreferences>({
    notifyChapterPublished: true,
    notifyNewNovel: true,
    notifyCommentReply: true,
    notifyCommentLike: true,
    notifyFollow: true,
    notifyChapterScheduled: true,
    notifyReviewReceived: true,
    notifyMention: true,
    notifySystemAnnouncement: true,
    notifyModerationAction: true,
    notifyPayoutUpdate: true,
    
    channelInApp: true,
    channelEmail: true,
    channelPush: false,

    quietHoursEnabled: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    emailDigestFrequency: 'instant'
  });

  // Simulated system delivery logs
  const [deliveryLogs, setDeliveryLogs] = useState<DispatchLog[]>([
    {
      id: 'log-1',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      recipient: 'mondayadamu289@gmail.com',
      subject: '✨ NovelIP: New Chapter Refined - Chapter 343',
      body: 'HTML Content Preview: "Greetings Daoist, Grandmaster Void has added Chapter 343 of A Sage Rising from the Mud..."',
      status: 'sent',
      channel: 'email'
    },
    {
      id: 'log-2',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
      recipient: 'mondayadamu289@gmail.com',
      subject: '💰 Royalties Disbursed - June Spirit Stones Balance',
      body: 'HTML Content Preview: "We have transferred $12,400.00 equivalent from your NovelIP author treasury account..."',
      status: 'sent',
      channel: 'email'
    }
  ]);

  // Audio simulation trigger play sound
  const playPulseChime = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      // Pleasant dual tone: F# (739.99 Hz) to A# (932.33 Hz)
      osc.frequency.setValueAtTime(740, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(932, audioCtx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } catch (e) {
      // Audio context is locked or unsupported, ignore gracefully
    }
  };

  // Dynamic DND active state detector
  const isDNDCurrentlyActive = useMemo(() => {
    if (!preferences.quietHoursEnabled) return false;
    
    // Parse hour and minute of start and end
    const [startH, startM] = preferences.quietHoursStart.split(':').map(Number);
    const [endH, endM] = preferences.quietHoursEnd.split(':').map(Number);
    
    // Get current local time
    const now = new Date();
    const curH = now.getHours();
    const curM = now.getMinutes();
    
    const curTotal = curH * 60 + curM;
    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;
    
    if (startTotal > endTotal) {
      // Over midnight quiet hours (e.g. 22:00 to 08:00)
      return curTotal >= startTotal || curTotal <= endTotal;
    } else {
      // Quiet hours in same day (e.g. 13:00 to 15:00)
      return curTotal >= startTotal && curTotal <= endTotal;
    }
  }, [preferences.quietHoursEnabled, preferences.quietHoursStart, preferences.quietHoursEnd]);

  // Real-Time Notification Generator
  const triggerSimulatedEvent = (type: SystemNotification['type']) => {
    // Generate simulated titles / messages based on type
    let title = '';
    let message = '';
    let category: SystemNotification['category'] = 'reader';
    let related: SystemNotification['relatedEntity'] = undefined;

    switch (type) {
      case 'chapter_published':
        title = 'New Scripture Forged';
        message = 'Chapter 344: "The Immortal Cauldron Awakens" of "A Sage Rising from the Mud" has been published by Grandmaster Void.';
        category = 'reader';
        related = { type: 'chapter', id: 'c-344', name: 'Chapter 344', extra: 'A Sage Rising from the Mud' };
        break;
      case 'comment_like':
        title = 'Spiritual Resonance Sparked';
        message = 'Daoist_Spark and 8 others liked your contribution on the Xuanhuan lore boards.';
        category = 'reader';
        related = { type: 'comment', id: 'comm-454', name: 'Lore response' };
        break;
      case 'follow':
        title = 'New Disciple Recruited';
        message = 'ImmortalReader99 has bounded soul ties with your Author profile.';
        category = 'author';
        related = { type: 'author', id: 'usr-99', name: 'ImmortalReader99' };
        break;
      case 'payout_update':
        title = 'Qi Stones Bonus Transferred';
        message = 'Bonus referral program balance of 8,500 Spirit Stones ($85.00 equivalent) has cleared verification.';
        category = 'author';
        related = { type: 'payout', id: 'pay-22', name: 'Referrals June' };
        break;
      case 'system_announcement':
        title = 'Sect Decree: Grand Tournament';
        message = 'Writeathon 2026 registration is officially live! Join 10,000 scribes and claim the 500,000 Spirit Stone grand bounty.';
        category = 'system';
        break;
      case 'moderation_action':
        title = 'Divine Shield Warning';
        message = 'Automated shields flag high request rates from this domain. Ensure your VPN portal matches standard Qi alignments.';
        category = 'system';
        break;
      default:
        title = 'Dao Resonance Event';
        message = 'Your spiritual soul link reports minor activity in the surrounding mortal realm.';
        category = 'system';
    }

    const newNotif: SystemNotification = {
      id: `sim-${Date.now()}`,
      type,
      category,
      title,
      message,
      timestamp: new Date(),
      isRead: false,
      isArchived: false,
      relatedEntity: related
    };

    // Insert new notification
    setNotifications(prev => [newNotif, ...prev]);
    playPulseChime();

    // Trigger toast alerts unless DND is active
    if (isDNDCurrentlyActive) {
      onTriggerToast('warning', 'DND Mode Restricts Chime', `A quiet alert was queued silently: "${title}"`);
    } else {
      const toastType = category === 'author' ? 'gold' : category === 'system' ? 'warning' : 'success';
      onTriggerToast(toastType, title, message);
    }

    // Trigger visual Email dispatched log if channel is enabled
    if (preferences.channelEmail) {
      const newLog: DispatchLog = {
        id: `elog-${Date.now()}`,
        recipient: 'mondayadamu289@gmail.com',
        timestamp: new Date(),
        subject: `✉️ NovelIP Alert: ${title}`,
        body: `HTML Render Body: "Dear Daoist, we detected an event: ${message}. View this chapter to claim your daily cultivation bonuses..."`,
        status: isDNDCurrentlyActive ? 'suppressed_dnd' : 'sent',
        channel: 'email'
      };
      setDeliveryLogs(prev => [newLog, ...prev]);
    }

    // Push notification simulator log
    if (preferences.channelPush && !simulatePushDenied) {
      const newLog: DispatchLog = {
        id: `plog-${Date.now()}`,
        recipient: 'Browser Push Subscription ID: 3e8a4',
        timestamp: new Date(),
        subject: title,
        body: message,
        status: isDNDCurrentlyActive ? 'suppressed_dnd' : 'sent',
        channel: 'push'
      };
      setDeliveryLogs(prev => [newLog, ...prev]);
    }
  };

  // Actions
  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    onTriggerToast('success', 'Scroll Inspected', 'Notification marked as read.');
  };

  const markAsUnread = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: false } : n));
    onTriggerToast('info', 'Scroll Sealed', 'Notification marked as unread.');
  };

  const archiveNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isArchived: true } : n));
    onTriggerToast('info', 'Sect Archival Complete', 'Alert moved to ancient scroll records.');
  };

  const unarchiveNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isArchived: false } : n));
    onTriggerToast('success', 'Archival Extracted', 'Alert returned to active feeds.');
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    onTriggerToast('error', 'Alert Vaporized', 'Notification permanently deleted from the void.');
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    onTriggerToast('gold', 'All Scriptures Unrolled', 'All active alerts marked as inspected.');
  };

  const purgeAllNotifications = () => {
    setNotifications([]);
    onTriggerToast('error', 'Temple Cleared', 'All notifications and histories purged.');
  };

  // Preference change handler
  const handlePreferenceToggle = (key: keyof UserPreferences) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    onTriggerToast('success', 'Preferences Aligned', 'Spiritual transmission channels updated.');
  };

  // Unread Count computed
  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.isRead && !n.isArchived).length;
  }, [notifications]);

  // Main list builder with query searching and filters
  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      // Category filter
      if (filterCategory === 'archived') {
        if (!n.isArchived) return false;
      } else {
        if (n.isArchived) return false;
        if (filterCategory !== 'all' && n.category !== filterCategory) return false;
      }

      // Read status filter
      if (filterUnreadOnly && n.isRead) return false;

      // Search matching text
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return (
          n.title.toLowerCase().includes(query) || 
          n.message.toLowerCase().includes(query) || 
          (n.relatedEntity?.name.toLowerCase().includes(query) ?? false)
        );
      }

      return true;
    });
  }, [notifications, filterCategory, filterUnreadOnly, searchQuery]);

  // Formatted date generator helper
  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  // Type helper for rendering color and icons correctly
  const getIconData = (type: SystemNotification['type']) => {
    switch (type) {
      case 'chapter_published':
      case 'new_novel':
        return { icon: Zap, bg: 'bg-amber-500/10 border-amber-500/20', text: 'text-amber-500' };
      case 'comment_reply':
        return { icon: MessageSquare, bg: 'bg-blue-500/10 border-blue-500/20', text: 'text-blue-400' };
      case 'comment_like':
        return { icon: Heart, bg: 'bg-pink-500/10 border-pink-500/20', text: 'text-pink-400' };
      case 'follow':
        return { icon: UserPlus, bg: 'bg-emerald-500/10 border-emerald-500/20', text: 'text-emerald-400' };
      case 'chapter_scheduled':
        return { icon: Calendar, bg: 'bg-purple-500/10 border-purple-500/20', text: 'text-purple-400' };
      case 'payout_update':
        return { icon: DollarSign, bg: 'bg-yellow-500/10 border-yellow-500/20', text: 'text-yellow-400' };
      case 'system_announcement':
        return { icon: Globe, bg: 'bg-indigo-500/10 border-indigo-500/20', text: 'text-indigo-400' };
      case 'moderation_action':
        return { icon: ShieldAlert, bg: 'bg-red-500/10 border-red-500/20', text: 'text-red-400' };
      default:
        return { icon: Bell, bg: 'bg-zinc-800 border-zinc-700', text: 'text-zinc-400' };
    }
  };

  return (
    <div className="space-y-8 select-text" id="notification-core-matrix">
      
      {/* 1. BRAND HEADER BLOCK */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl relative overflow-hidden">
        <div className="space-y-1.5 relative z-10">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[var(--accent-gold)] uppercase font-bold block">
            SACRED ALERT MATRICES
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
            Notification Pavilion
          </h2>
          <p className="text-xs text-[var(--text-secondary)] max-w-xl">
            A secure real-time notification engine with channel options, quiet hour triggers, and customizable delivery settings built on our high-performance design structure.
          </p>
        </div>

        {/* Counter Widget and Sound Options */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="px-4 py-2.5 bg-zinc-950/80 border border-zinc-900 rounded-xl flex items-center gap-3">
            <div className="relative">
              <Bell className={`w-5 h-5 text-amber-500 ${unreadCount > 0 ? 'animate-bounce' : ''}`} />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-zinc-950">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="text-left font-mono">
              <span className="text-[9px] text-[var(--text-muted)] block uppercase">Unread scrolls</span>
              <strong className="text-xs text-[var(--text-primary)]">{unreadCount} Active</strong>
            </div>
          </div>

          <button 
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              onTriggerToast('info', soundEnabled ? 'Audio Silent' : 'Chime Chanted', soundEnabled ? 'Simulation alerts muted.' : 'Harmonic Qi bell enabled.');
            }}
            className="p-3 bg-zinc-950/80 border border-zinc-900 hover:border-zinc-700 rounded-xl text-[var(--text-secondary)] hover:text-white transition-all cursor-pointer"
            title={soundEnabled ? 'Mute Sim Audio' : 'Unmute Sim Audio'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[var(--accent-gold)]" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
          </button>
        </div>

        <div className="absolute top-0 right-0 w-80 h-80 bg-[var(--accent-purple)] opacity-[0.02] rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* 2. DYNAMIC REAL-TIME EVENT GENERATOR PANELS */}
      <div className="bg-zinc-950/50 border border-amber-500/15 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
          <h4 className="font-display font-black text-xs uppercase tracking-widest text-white mt-0.5">
            Divine Event Conjurer (Simulate Incoming Activity)
          </h4>
        </div>
        
        <p className="text-[11px] text-[var(--text-secondary)] font-sans">
          Click any event below to simulate a real-time system dispatcher broadcast. This demonstrates dynamic badge increments, toast alert banners, and instant logs.
        </p>

        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => triggerSimulatedEvent('chapter_published')}
            className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-amber-400/20" />
            + New Chapter Pub
          </button>
          
          <button 
            onClick={() => triggerSimulatedEvent('comment_like')}
            className="px-3 py-1.5 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/20 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 fill-pink-400/20" />
            + Comment Like
          </button>

          <button 
            onClick={() => triggerSimulatedEvent('follow')}
            className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            + Reader Follow
          </button>

          <button 
            onClick={() => triggerSimulatedEvent('payout_update')}
            className="px-3 py-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/20 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <DollarSign className="w-3.5 h-3.5" />
            + Royalty Disburse
          </button>

          <button 
            onClick={() => triggerSimulatedEvent('system_announcement')}
            className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" />
            + Sect Announcement
          </button>

          <button 
            onClick={() => triggerSimulatedEvent('moderation_action')}
            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            + Security Action
          </button>
        </div>
      </div>

      {/* 3. SUB NAVIGATION PANEL CHANGER */}
      <div className="flex border-b border-[var(--border-color)] justify-start gap-1.5 p-1 bg-zinc-950/40 rounded-xl max-w-md">
        <button 
          onClick={() => setActiveSubTab('feed')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeSubTab === 'feed' 
              ? 'bg-[var(--accent-purple)] text-white shadow-md' 
              : 'text-[var(--text-secondary)] hover:text-white'
          }`}
        >
          <Bell className="w-3.5 h-3.5 inline mr-1.5" />
          Active Feeds
        </button>
        <button 
          onClick={() => setActiveSubTab('preferences')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeSubTab === 'preferences' 
              ? 'bg-[var(--accent-purple)] text-white shadow-md' 
              : 'text-[var(--text-secondary)] hover:text-white'
          }`}
        >
          <Settings className="w-3.5 h-3.5 inline mr-1.5" />
          DNA Channels
        </button>
        <button 
          onClick={() => setActiveSubTab('logs')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
            activeSubTab === 'logs' 
              ? 'bg-[var(--accent-purple)] text-white shadow-md' 
              : 'text-[var(--text-secondary)] hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5 inline mr-1.5" />
          Dispatch Ledger
        </button>
      </div>

      {/* 4. ACTIVE SUB TABS WINDOW */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: ACTIVE FEED AND CONTROLS */}
        {activeSubTab === 'feed' && (
          <motion.div 
            key="feed-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* SEARCH AND GROUP FILTER UTILITIES */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 bg-zinc-900/30 border border-zinc-800/80 rounded-2xl">
              
              {/* Category selector filters */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Alerts' },
                  { id: 'reader', label: 'Reader Feed' },
                  { id: 'author', label: 'Author Feed' },
                  { id: 'system', label: 'System Announcements' },
                  { id: 'archived', label: 'Archived Scrolls' }
                ].map((cat) => (
                  <button 
                    key={cat.id}
                    onClick={() => {
                      setFilterCategory(cat.id as any);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                      filterCategory === cat.id 
                        ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-gold)] font-black' 
                        : 'bg-zinc-900 border-zinc-800/80 text-[var(--text-secondary)] hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Text Search Field and Unread Check */}
              <div className="flex flex-wrap items-center gap-3">
                
                {/* Checkbox Unread Filter */}
                <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] select-none cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={filterUnreadOnly}
                    onChange={(e) => setFilterUnreadOnly(e.target.checked)}
                    className="accent-amber-500 rounded border-zinc-800 cursor-pointer h-3.5 w-3.5"
                  />
                  <span>Unread Only</span>
                </label>

                {/* Text input search */}
                <div className="relative">
                  <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-zinc-500" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search scrolls..."
                    className="pl-8 pr-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:border-amber-500/50 w-44"
                  />
                </div>

              </div>

            </div>

            {/* ERROR SIMULATION & RECOVERY CONTROLLER */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-950/40 p-4 border border-zinc-900 rounded-xl text-xs">
              <div className="space-y-1">
                <span className="font-bold text-white block">Simulate Error Recovery Mode</span>
                <p className="text-[10px] text-[var(--text-muted)]">Verify empty feeds, latency dropouts, or permission rejections gracefully.</p>
              </div>

              <div className="flex flex-wrap gap-2 items-center justify-end">
                <button 
                  onClick={() => {
                    setSimulateErrorState(!simulateErrorState);
                    onTriggerToast(simulateErrorState ? 'success' : 'error', simulateErrorState ? 'Network Repaired' : 'Connection Dropped', simulateErrorState ? 'Scripture logs successfully synced.' : 'Database sync timeout simulated.');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                    simulateErrorState 
                      ? 'bg-red-500 text-white' 
                      : 'bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)]'
                  }`}
                >
                  {simulateErrorState ? 'Disable Error State' : 'Simulate API Failure'}
                </button>
                
                {filterCategory !== 'archived' && notifications.length > 0 && (
                  <button 
                    onClick={markAllRead}
                    className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-[var(--text-primary)] border border-zinc-800 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1"
                  >
                    <CheckSquare className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                    Mark All Read
                  </button>
                )}

                {notifications.length > 0 && (
                  <button 
                    onClick={purgeAllNotifications}
                    className="px-3 py-1.5 bg-red-950/30 hover:bg-red-950/50 text-red-400 border border-red-500/20 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Purge Void
                  </button>
                )}
              </div>
            </div>

            {/* ACTIVE LIST CONTAINER GATES */}
            {simulateErrorState ? (
              // EXTREME FAILURE FALLBACK STATE
              <div className="p-12 text-center bg-red-950/10 border border-red-500/25 rounded-2xl space-y-4">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto text-red-500 animate-pulse">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-black text-sm text-red-400">Failed to Connect to Spiritual Oracle</h4>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                    The alert dispatch network failed its database handshake due to a high latency bottleneck in the Spirit Cauldron. (Simulated API error state).
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setSimulateErrorState(false);
                    onTriggerToast('success', 'Oracle Connected', 'Channel flow restored successfully.');
                  }}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retry Sync handshakes
                </button>
              </div>
            ) : filteredNotifications.length === 0 ? (
              // EMPTY OR ALL CAUGHT UP STATE
              <div className="p-12 text-center bg-zinc-900/10 border border-zinc-800/60 rounded-2xl space-y-3">
                <Inbox className="w-12 h-12 text-zinc-600 mx-auto" />
                <h4 className="font-display font-black text-sm text-[var(--text-primary)]">
                  {searchQuery ? 'No matched scriptures found' : 'All Cultivated Alerts Answered'}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto">
                  {searchQuery 
                    ? `We searched your alert log for "${searchQuery}" but returned no results from the void.` 
                    : 'Your notifications feed has been completely refined. You are completely caught up with all sect events!'}
                </p>
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-xs text-white rounded-lg cursor-pointer"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              // ACTIVE FEED RENDERED WITH INTERACTIVE CARDS
              <div className="space-y-3">
                {filteredNotifications.map((notif) => {
                  const uiData = getIconData(notif.type);
                  const IconComponent = uiData.icon;
                  
                  return (
                    <motion.div 
                      key={notif.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className={`p-4 rounded-xl border transition-all relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden ${
                        !notif.isRead 
                          ? 'bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border-zinc-700/80' 
                          : 'bg-[var(--bg-secondary)]/40 border-[var(--border-color)] opacity-75 hover:opacity-100'
                      }`}
                    >
                      {/* Left glowing marker for unread */}
                      {!notif.isRead && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-gold)]"></div>
                      )}

                      {/* Info & Core Body */}
                      <div className="flex gap-3 items-start flex-1">
                        
                        {/* Circle Icon Badge */}
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${uiData.bg}`}>
                          <IconComponent className={`w-5 h-5 ${uiData.text}`} />
                        </div>

                        <div className="space-y-1 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {/* Read / Unread Status Badge */}
                            {!notif.isRead && (
                              <span className="px-1.5 py-0.5 bg-[var(--accent-gold)]/15 border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] text-[8px] uppercase tracking-wider font-bold rounded-sm">
                                NEW ALERT
                              </span>
                            )}
                            
                            <h5 className="font-display font-black text-xs text-[var(--text-primary)]">
                              {notif.title}
                            </h5>
                          </div>

                          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                            {notif.message}
                          </p>

                          {/* Related metadata entities tag */}
                          {notif.relatedEntity && (
                            <div className="flex items-center gap-2 text-[10px] text-[var(--accent-gold)] font-mono">
                              <span className="text-[var(--text-muted)]">Related to:</span>
                              <strong className="underline decoration-[var(--accent-gold)]/40">
                                {notif.relatedEntity.name}
                              </strong>
                              {notif.relatedEntity.extra && (
                                <span className="text-[var(--text-muted)]">({notif.relatedEntity.extra})</span>
                              )}
                            </div>
                          )}

                          {/* Time Indicator */}
                          <div className="flex items-center gap-1.5 text-[9px] text-[var(--text-muted)] font-mono">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            <span>{formatTimeAgo(notif.timestamp)} ({notif.timestamp.toLocaleTimeString()})</span>
                          </div>

                        </div>
                      </div>

                      {/* Right-aligned action deck */}
                      <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0 border-t sm:border-0 pt-2 sm:pt-0 border-zinc-800/60">
                        
                        {/* Quick action buttons according to related links */}
                        {notif.relatedEntity && (
                          <button 
                            onClick={() => {
                              onTriggerToast('success', 'Vault Access Granted', `Teleporting soul matrix to related ${notif.relatedEntity?.type}: "${notif.relatedEntity?.name}"`);
                            }}
                            className="px-2.5 py-1.5 bg-zinc-900 hover:bg-[var(--accent-gold)] hover:text-black border border-zinc-800 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1"
                            title="Ascend to Related Record"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}

                        {/* Read Toggle */}
                        {notif.isRead ? (
                          <button 
                            onClick={() => markAsUnread(notif.id)}
                            className="p-1.5 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 rounded-lg text-zinc-500 hover:text-zinc-200 transition-all cursor-pointer"
                            title="Mark as unread"
                          >
                            <EyeOff className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button 
                            onClick={() => markAsRead(notif.id)}
                            className="p-1.5 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 rounded-lg text-[var(--accent-gold)] hover:text-amber-400 transition-all cursor-pointer"
                            title="Mark as read"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Archival Toggle */}
                        {notif.isArchived ? (
                          <button 
                            onClick={() => unarchiveNotification(notif.id)}
                            className="p-1.5 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 rounded-lg text-amber-500 hover:text-amber-400 transition-all cursor-pointer"
                            title="Extract from Archive"
                          >
                            <Bell className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button 
                            onClick={() => archiveNotification(notif.id)}
                            className="p-1.5 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 rounded-lg text-zinc-500 hover:text-zinc-200 transition-all cursor-pointer"
                            title="Archive Scroll"
                          >
                            <Archive className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Delete permanently */}
                        <button 
                          onClick={() => deleteNotification(notif.id)}
                          className="p-1.5 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 hover:bg-red-950/20 rounded-lg text-red-500/70 hover:text-red-500 transition-all cursor-pointer"
                          title="Vaporize from Matrix"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                      </div>

                    </motion.div>
                  );
                })}
              </div>
            )}

          </motion.div>
        )}

        {/* TAB 2: PERSONALIZED PREFERENCES & DNA SETTINGS */}
        {activeSubTab === 'preferences' && (
          <motion.div 
            key="preferences-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            
            {/* L. PREFERENCES LIST */}
            <div className="lg:col-span-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 space-y-6">
              
              <div className="border-b border-zinc-800/80 pb-3 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[var(--accent-gold)]" />
                <h3 className="font-display font-black text-sm text-[var(--text-primary)] leading-none mt-0.5">
                  Type specific notification triggers
                </h3>
              </div>

              {/* Toggles categories */}
              <div className="space-y-3.5 text-xs">
                
                {/* 1. READER ALERTS */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-amber-500 tracking-widest block font-bold">Reader Alerts</span>
                  
                  {[
                    { key: 'notifyChapterPublished', label: 'New chapter published', desc: 'Alert when a followed story releases a new chapter' },
                    { key: 'notifyNewNovel', label: 'New novel from followed author', desc: 'Alert when an author you follow starts a brand new novel' },
                    { key: 'notifyCommentReply', label: 'Replies to comments', desc: 'Alert when someone answers your reviews or board contributions' }
                  ].map((p) => (
                    <div key={p.key} className="flex items-center justify-between p-3 bg-zinc-950/30 rounded-xl border border-zinc-900 hover:border-zinc-850">
                      <div>
                        <span className="font-bold text-white block">{p.label}</span>
                        <span className="text-[10px] text-[var(--text-muted)]">{p.desc}</span>
                      </div>
                      <button 
                        onClick={() => handlePreferenceToggle(p.key as any)}
                        className="text-[var(--accent-gold)]"
                      >
                        {preferences[p.key as keyof UserPreferences] ? (
                          <div className="w-9 h-5 rounded-full bg-[var(--accent-purple)] p-0.5 flex justify-end items-center cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-white shadow"></div>
                          </div>
                        ) : (
                          <div className="w-9 h-5 rounded-full bg-zinc-800 p-0.5 flex justify-start items-center cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-zinc-600 shadow"></div>
                          </div>
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                {/* 2. AUTHOR ALERTS */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono uppercase text-purple-400 tracking-widest block font-bold">Author Studio Alerts</span>
                  
                  {[
                    { key: 'notifyFollow', label: 'New readers following you', desc: 'Alert when readers bookmark your novel or follow your profile' },
                    { key: 'notifyChapterScheduled', label: 'Scheduled chapters released', desc: 'Receipt notice when your queue scheduler publishes a draft' },
                    { key: 'notifyReviewReceived', label: 'Reviews / Critiques received', desc: 'Alert when a novel reviewer leaves star critique guides' },
                    { key: 'notifyPayoutUpdate', label: 'Spirit Stones and Royalties', desc: 'Alert for clearance, payments, and store purchases' }
                  ].map((p) => (
                    <div key={p.key} className="flex items-center justify-between p-3 bg-zinc-950/30 rounded-xl border border-zinc-900 hover:border-zinc-850">
                      <div>
                        <span className="font-bold text-white block">{p.label}</span>
                        <span className="text-[10px] text-[var(--text-muted)]">{p.desc}</span>
                      </div>
                      <button 
                        onClick={() => handlePreferenceToggle(p.key as any)}
                        className="text-[var(--accent-gold)]"
                      >
                        {preferences[p.key as keyof UserPreferences] ? (
                          <div className="w-9 h-5 rounded-full bg-[var(--accent-purple)] p-0.5 flex justify-end items-center cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-white shadow"></div>
                          </div>
                        ) : (
                          <div className="w-9 h-5 rounded-full bg-zinc-800 p-0.5 flex justify-start items-center cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-zinc-600 shadow"></div>
                          </div>
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                {/* 3. SYSTEM & SECURITY */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono uppercase text-red-400 tracking-widest block font-bold">System Decree Alerts</span>
                  
                  {[
                    { key: 'notifySystemAnnouncement', label: 'General Announcements', desc: 'Receive policy updates and writeathon announcements' },
                    { key: 'notifyModerationAction', label: 'Moderation activity reminders', desc: 'Safety cautions, spam protections, or reported comment notifications' }
                  ].map((p) => (
                    <div key={p.key} className="flex items-center justify-between p-3 bg-zinc-950/30 rounded-xl border border-zinc-900 hover:border-zinc-850">
                      <div>
                        <span className="font-bold text-white block">{p.label}</span>
                        <span className="text-[10px] text-[var(--text-muted)]">{p.desc}</span>
                      </div>
                      <button 
                        onClick={() => handlePreferenceToggle(p.key as any)}
                        className="text-[var(--accent-gold)]"
                      >
                        {preferences[p.key as keyof UserPreferences] ? (
                          <div className="w-9 h-5 rounded-full bg-[var(--accent-purple)] p-0.5 flex justify-end items-center cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-white shadow"></div>
                          </div>
                        ) : (
                          <div className="w-9 h-5 rounded-full bg-zinc-800 p-0.5 flex justify-start items-center cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-zinc-600 shadow"></div>
                          </div>
                        )}
                      </button>
                    </div>
                  ))}
                </div>

              </div>

            </div>

            {/* R. DELIVERY METHODS & DND SCHEDULER */}
            <div className="space-y-6">
              
              {/* DELIVERY CHANNELS */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 space-y-4">
                <div className="border-b border-zinc-800/80 pb-3 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[var(--accent-gold)]" />
                  <h3 className="font-display font-black text-xs uppercase tracking-wider text-white">
                    Delivery Gateways
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Channel: In-App */}
                  <div className="flex justify-between items-center p-2 bg-zinc-950/40 rounded-lg">
                    <div>
                      <span className="font-bold block text-white">In-App Alerts</span>
                      <span className="text-[10px] text-[var(--text-muted)]">Live dropdown notices</span>
                    </div>
                    <button onClick={() => handlePreferenceToggle('channelInApp')}>
                      {preferences.channelInApp ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Clock className="w-5 h-5 text-zinc-600" />}
                    </button>
                  </div>

                  {/* Channel: Email */}
                  <div className="flex justify-between items-center p-2 bg-zinc-950/40 rounded-lg">
                    <div>
                      <span className="font-bold block text-white">Email Dispatches</span>
                      <span className="text-[10px] text-[var(--text-muted)]">Dispatch to verified inbox</span>
                    </div>
                    <button onClick={() => handlePreferenceToggle('channelEmail')}>
                      {preferences.channelEmail ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Clock className="w-5 h-5 text-zinc-600" />}
                    </button>
                  </div>

                  {/* Channel: Push */}
                  <div className="flex justify-between items-center p-2 bg-zinc-950/40 rounded-lg">
                    <div>
                      <span className="font-bold block text-white">Browser Push Alerts</span>
                      <span className="text-[10px] text-[var(--text-muted)]">Popups even when tab is closed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {simulatePushDenied && (
                        <span className="text-[8px] uppercase font-mono text-red-500 font-bold bg-red-500/10 border border-red-500/20 px-1 py-0.5 rounded">DENIED</span>
                      )}
                      <button 
                        onClick={() => {
                          if (simulatePushDenied) {
                            setSimulatePushDenied(false);
                            onTriggerToast('success', 'Push Permissions Handled', 'Simulated browser push token approved successfully.');
                          } else {
                            handlePreferenceToggle('channelPush');
                          }
                        }}
                      >
                        {preferences.channelPush && !simulatePushDenied ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Clock className="w-5 h-5 text-zinc-600" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Force simulate push decline toggle */}
                  <button 
                    onClick={() => {
                      setSimulatePushDenied(!simulatePushDenied);
                      if (!simulatePushDenied) {
                        setPreferences(prev => ({ ...prev, channelPush: false }));
                      }
                      onTriggerToast(simulatePushDenied ? 'info' : 'error', simulatePushDenied ? 'Push Resetted' : 'Push Blocked', simulatePushDenied ? 'Simulated push notification channels initialized.' : 'Simulated browser prompt returned "Permission Denied".');
                    }}
                    className="w-full text-center py-1 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-mono text-zinc-400 rounded-lg border border-zinc-800"
                  >
                    {simulatePushDenied ? 'Resolve Push Permission Block' : 'Simulate Browser Deny Permission'}
                  </button>

                </div>
              </div>

              {/* DND HOURS SCHEDULER */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 space-y-4">
                <div className="border-b border-zinc-800/80 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Moon className="w-4 h-4 text-purple-400" />
                    <h3 className="font-display font-black text-xs uppercase tracking-wider text-white">
                      Quiet hours (DND)
                    </h3>
                  </div>

                  {/* DND State badge */}
                  <span className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase font-bold tracking-wider ${
                    isDNDCurrentlyActive 
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                      : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                  }`}>
                    {isDNDCurrentlyActive ? '● QUIET HOURS ACTIVED' : '● NORMAL HOURS'}
                  </span>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white block">Sect Quiet Hours</span>
                      <span className="text-[10px] text-[var(--text-muted)]">Suppress push / chimes over specific times</span>
                    </div>

                    <button 
                      onClick={() => handlePreferenceToggle('quietHoursEnabled')}
                      className="text-[var(--accent-gold)]"
                    >
                      {preferences.quietHoursEnabled ? (
                        <ToggleRight className="w-7 h-7 text-[var(--accent-gold)]" />
                      ) : (
                        <ToggleLeft className="w-7 h-7 text-[var(--text-muted)]" />
                      )}
                    </button>
                  </div>

                  {preferences.quietHoursEnabled && (
                    <div className="grid grid-cols-2 gap-3 p-3 bg-zinc-950/40 border border-zinc-900 rounded-xl">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-[var(--text-muted)] block mb-1">Silence Starts</span>
                        <input 
                          type="time" 
                          value={preferences.quietHoursStart}
                          onChange={(e) => setPreferences(prev => ({ ...prev, quietHoursStart: e.target.value }))}
                          className="bg-zinc-900 text-white border border-zinc-800 rounded px-2 py-1 focus:outline-none w-full"
                        />
                      </div>
                      
                      <div>
                        <span className="text-[10px] uppercase font-mono text-[var(--text-muted)] block mb-1">Silence Ends</span>
                        <input 
                          type="time" 
                          value={preferences.quietHoursEnd}
                          onChange={(e) => setPreferences(prev => ({ ...prev, quietHoursEnd: e.target.value }))}
                          className="bg-zinc-900 text-white border border-zinc-800 rounded px-2 py-1 focus:outline-none w-full"
                        />
                      </div>
                    </div>
                  )}

                  {isDNDCurrentlyActive && (
                    <div className="p-3 bg-purple-950/20 border border-purple-500/20 text-purple-300 rounded-lg text-[10px] flex gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>It is currently <strong>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong>. All simulator notifications triggered during quiet hours will suppress toasts and be stored silently in the ledger.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* EMAIL DIGEST FREQUENCY */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 space-y-4">
                <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] tracking-widest block">Email Digest Cadence</span>
                
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {[
                    { id: 'instant', label: 'Instant' },
                    { id: 'daily', label: 'Daily Digest' },
                    { id: 'weekly', label: 'Weekly Summary' },
                    { id: 'disabled', label: 'Muted' }
                  ].map((freq) => (
                    <button
                      key={freq.id}
                      onClick={() => {
                        setPreferences(prev => ({ ...prev, emailDigestFrequency: freq.id as any }));
                        onTriggerToast('info', 'Digest Tuned', `Email summary rate set to: ${freq.label}`);
                      }}
                      className={`py-2 px-3 border rounded-lg text-[10px] font-bold uppercase transition-all text-center cursor-pointer ${
                        preferences.emailDigestFrequency === freq.id
                          ? 'bg-[var(--accent-purple)]/20 border-[var(--accent-purple)] text-white'
                          : 'bg-zinc-950 border-zinc-900 text-[var(--text-secondary)] hover:text-white'
                      }`}
                    >
                      {freq.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        )}

        {/* TAB 3: DISPATCH LEDGER LOGS (EMAIL SIMULATOR) */}
        {activeSubTab === 'logs' && (
          <motion.div 
            key="logs-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* LEDGER HEADER INFO */}
            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl text-xs space-y-2">
              <span className="font-bold text-white flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[var(--accent-gold)]" />
                Outgoing Dispatch Ledger
              </span>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                This is a developer audit ledger illustrating email and push dispatch payloads generated by your user preferences. When you trigger simulation events, their correspond mock emails are logged here with status details.
              </p>
            </div>

            {/* THE DISPATCH CARDS VIEW */}
            <div className="space-y-4">
              {deliveryLogs.map((log) => (
                <div 
                  key={log.id} 
                  className="bg-[var(--bg-secondary)]/50 border border-zinc-900 rounded-xl p-4 space-y-3 font-mono"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-900 pb-2.5 text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded uppercase font-bold text-[8px] ${
                        log.channel === 'email' 
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                          : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      }`}>
                        {log.channel}
                      </span>
                      <span className="text-[var(--text-muted)]">ID: <strong>{log.id}</strong></span>
                      <span className="text-[var(--text-muted)]">•</span>
                      <span className="text-[var(--text-muted)]">{log.timestamp.toLocaleString()}</span>
                    </div>

                    {/* STATUS BADGE */}
                    <span className={`px-1.5 py-0.5 rounded uppercase font-bold text-[8px] ${
                      log.status === 'sent' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : log.status === 'queued'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-purple-500/15 text-purple-300 border border-purple-500/25'
                    }`}>
                      {log.status === 'sent' ? '✓ SENT' : log.status === 'queued' ? '⌛ QUEUED' : '🔇 QUEUED FOR DND'}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div>
                      <span className="text-[var(--text-muted)] text-[10px] uppercase">TO:</span>
                      <span className="text-[var(--text-primary)] ml-2">{log.recipient}</span>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)] text-[10px] uppercase">SUBJECT:</span>
                      <span className="text-[var(--text-primary)] ml-2 font-bold">{log.subject}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-950/80 border border-zinc-900 rounded-lg text-[11px] text-[var(--text-secondary)] line-clamp-3">
                    {log.body}
                  </div>

                </div>
              ))}

              {deliveryLogs.length === 0 && (
                <div className="p-12 text-center bg-zinc-900/10 border border-zinc-800/60 rounded-2xl">
                  <p className="text-xs text-[var(--text-secondary)] font-mono">No outgoing dispatches have been registered in this session yet.</p>
                </div>
              )}
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}


