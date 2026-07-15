import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Shield, ShieldAlert, FileText, MessageSquare, Settings, Activity, 
  TrendingUp, TrendingDown, BarChart2, Clock, Lock, Unlock, Search, Filter, 
  Trash2, CheckCircle, XCircle, Plus, ChevronDown, ChevronUp, RefreshCw, 
  AlertCircle, Coins, DollarSign, Globe, Volume2, ListFilter, Check, Eye, 
  EyeOff, CornerDownRight, MoreVertical, Send, UserX, UserCheck, ShieldCheck,
  AlertTriangle, Award, Heart, HelpCircle, FileCheck, Info, Sparkles, Scale,
  BookOpen, Landmark
} from 'lucide-react';
import { FEATURED_NOVELS } from '../data';

// ==========================================
// SYSTEM TYPE DEFINITIONS FOR ADMIN CONSOLE
// ==========================================

export type AdminRole = 'archon_admin' | 'justiciar_mod' | 'elder_auditor';

export interface UserAccount {
  id: string;
  username: string;
  email: string;
  role: 'Reader' | 'Author' | 'Moderator' | 'Admin';
  status: 'Active' | 'Suspended' | 'Banned';
  registrationDate: Date;
  karmaScore: number; // Reader/Author behavior score
  spiritStoneBalance: number;
  isVerifiedAuthor: boolean;
  novelsCount: number;
  warningCount: number;
  recentActivity: string;
}

export interface ModerationReport {
  id: string;
  targetId: string;
  targetType: 'novel' | 'chapter' | 'comment' | 'review';
  targetTitle: string; // Title of novel/chapter or snippet of comment
  reportedItemAuthor: string;
  reporterUsername: string;
  reason: 'plagiarism' | 'mature_violation' | 'spam' | 'harassment' | 'hate_speech';
  priority: 'critical' | 'high' | 'medium' | 'low';
  timestamp: Date;
  status: 'pending' | 'resolved' | 'dismissed';
  notes?: string;
  resolvedBy?: string;
}

export interface AdminAuditLog {
  id: string;
  timestamp: Date;
  actor: string;
  actorRole: string;
  actionType: 'user_ban' | 'user_unban' | 'role_update' | 'content_takedown' | 'refund_approve' | 'payout_clear' | 'settings_change' | 'announcement_publish';
  description: string;
  ipAddress: string;
  status: 'success' | 'failed';
}

export interface AdminPayoutTask {
  id: string;
  authorName: string;
  amountUSD: number;
  accruedStones: number;
  method: 'bank_transfer' | 'paypal' | 'stripe';
  taxFormStatus: 'verified' | 'unverified';
  status: 'pending' | 'approved' | 'rejected' | 'disbursed';
  novelTitle: string;
}

export interface AdminRefundRequest {
  id: string;
  transactionId: string;
  username: string;
  amountUSD: number;
  amountStones: number;
  reason: string;
  timestamp: Date;
  status: 'pending' | 'approved' | 'rejected';
}

// ==========================================
// SEED MOCK DATA FOR MANAGEMENT SIMULATOR
// ==========================================

const INITIAL_USERS: UserAccount[] = [
  { id: 'usr-001', username: 'cultivator_902', email: 'nine_tails@meridian.com', role: 'Reader', status: 'Active', registrationDate: new Date(2025, 3, 12), karmaScore: 98, spiritStoneBalance: 450, isVerifiedAuthor: false, novelsCount: 0, warningCount: 0, recentActivity: 'Purchased Chapter 342: "The Alchemy Paradox"' },
  { id: 'usr-002', username: 'Grandmaster Void', email: 'void_creator@immortal.org', role: 'Author', status: 'Active', registrationDate: new Date(2024, 1, 15), karmaScore: 100, spiritStoneBalance: 1240, isVerifiedAuthor: true, novelsCount: 2, warningCount: 0, recentActivity: 'Drafted 2,400 words in "A Sage Rising from the Mud"' },
  { id: 'usr-003', username: 'cyber_daoist_7', email: 'neon_scribe@cybernet.io', role: 'Reader', status: 'Suspended', registrationDate: new Date(2025, 8, 22), karmaScore: 45, spiritStoneBalance: 50, isVerifiedAuthor: false, novelsCount: 0, warningCount: 2, recentActivity: 'Left 4 comment flags for spam link spamming' },
  { id: 'usr-004', username: 'Cyber Quill', email: 'cyberquill@gmail.com', role: 'Author', status: 'Active', registrationDate: new Date(2025, 2, 28), karmaScore: 92, spiritStoneBalance: 3200, isVerifiedAuthor: true, novelsCount: 1, warningCount: 0, recentActivity: 'Updated "Nanotech Sword Sovereign"' },
  { id: 'usr-005', username: 'shadow_stalker', email: 'shadowstalker@abyss.com', role: 'Reader', status: 'Banned', registrationDate: new Date(2025, 11, 2), karmaScore: 10, spiritStoneBalance: 0, isVerifiedAuthor: false, novelsCount: 0, warningCount: 4, recentActivity: 'Hacked script trigger injection attempt' },
  { id: 'usr-006', username: 'Lady Phoenix', email: 'phoenix_empress@firesect.com', role: 'Reader', status: 'Active', registrationDate: new Date(2025, 0, 5), karmaScore: 99, spiritStoneBalance: 1450, isVerifiedAuthor: false, novelsCount: 0, warningCount: 0, recentActivity: 'Unlocked dynamic fast-pass chapter' },
  { id: 'usr-007', username: 'Pillmaster Rogue', email: 'roguepill@alchemy.com', role: 'Author', status: 'Active', registrationDate: new Date(2025, 5, 14), karmaScore: 81, spiritStoneBalance: 80, isVerifiedAuthor: false, novelsCount: 1, warningCount: 1, recentActivity: 'Registered account with unverified tax paperwork' }
];

const INITIAL_REPORTS: ModerationReport[] = [
  {
    id: 'rep-101',
    targetId: 'comment-781',
    targetType: 'comment',
    targetTitle: '"Check out free spirit stone hacks at shadow-gate.cheat!"',
    reportedItemAuthor: 'shadow_stalker',
    reporterUsername: 'Lady Phoenix',
    reason: 'spam',
    priority: 'critical',
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45m ago
    status: 'pending'
  },
  {
    id: 'rep-102',
    targetId: 'novel-004',
    targetType: 'novel',
    targetTitle: 'Path of the Celestial Alchemist',
    reportedItemAuthor: 'Hermit Pillmaster',
    reporterUsername: 'Grandmaster Void',
    reason: 'plagiarism',
    priority: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 180), // 3h ago
    status: 'pending'
  },
  {
    id: 'rep-103',
    targetId: 'comment-882',
    targetType: 'comment',
    targetTitle: '"This story is garbage, author should jump off a mountain."',
    reportedItemAuthor: 'cyber_daoist_7',
    reporterUsername: 'Cyber Quill',
    reason: 'harassment',
    priority: 'medium',
    timestamp: new Date(Date.now() - 1000 * 60 * 720), // 12h ago
    status: 'pending'
  },
  {
    id: 'rep-104',
    targetId: 'chapter-122',
    targetType: 'chapter',
    targetTitle: 'Chapter 12: Uncensored Dual Cultivation Depths',
    reportedItemAuthor: 'Pillmaster Rogue',
    reporterUsername: 'Sect Elder Auditor',
    reason: 'mature_violation',
    priority: 'high',
    timestamp: new Date(Date.now() - 1000 * 60 * 1440), // 1 day ago
    status: 'pending'
  }
];

const INITIAL_PAYOUT_TASKS: AdminPayoutTask[] = [
  { id: 'paytask-201', authorName: 'Grandmaster Void', amountUSD: 1240.00, accruedStones: 124000, method: 'bank_transfer', taxFormStatus: 'verified', status: 'pending', novelTitle: 'A Sage Rising from the Mud' },
  { id: 'paytask-202', authorName: 'Cyber Quill', amountUSD: 850.00, accruedStones: 85000, method: 'stripe', taxFormStatus: 'verified', status: 'pending', novelTitle: 'Nanotech Sword Sovereign' },
  { id: 'paytask-203', authorName: 'Pillmaster Rogue', amountUSD: 340.00, accruedStones: 34000, method: 'paypal', taxFormStatus: 'unverified', status: 'pending', novelTitle: 'Path of the Celestial Alchemist' }
];

const INITIAL_REFUND_REQUESTS: AdminRefundRequest[] = [
  { id: 'ref-301', transactionId: 'NIP-TX-883719', username: 'cultivator_902', amountUSD: 9.99, amountStones: 1000, reason: 'Accidentally refined gold tier stones package twice during network latency.', timestamp: new Date(Date.now() - 1000 * 60 * 120), status: 'pending' },
  { id: 'ref-302', transactionId: 'NIP-SUB-902811', username: 'cyber_daoist_7', amountUSD: 14.99, amountStones: 0, reason: 'Charged for subscription tier immediately after trial cancellation.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18), status: 'pending' }
];

const INITIAL_AUDIT_LOGS: AdminAuditLog[] = [
  { id: 'log-501', timestamp: new Date(Date.now() - 1000 * 60 * 15), actor: 'Archon_Zheng', actorRole: 'Grand Archon Admin', actionType: 'user_ban', description: 'Permanently banned spam bot shadow_stalker for malware links.', ipAddress: '192.168.1.144', status: 'success' },
  { id: 'log-502', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), actor: 'Elder_Miao', actorRole: 'Divine Justiciar Moderator', actionType: 'content_takedown', description: 'Hid comment #991 on "My Sect is Full of Gods" for racial slurs.', ipAddress: '10.0.4.92', status: 'success' },
  { id: 'log-503', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), actor: 'Archon_Zheng', actorRole: 'Grand Archon Admin', actionType: 'settings_change', description: 'Disabled Guest Comments thread dynamically site-wide.', ipAddress: '192.168.1.144', status: 'success' },
  { id: 'log-504', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), actor: 'Elder_Miao', actorRole: 'Divine Justiciar Moderator', actionType: 'role_update', description: 'Approved verified status badge for "Cyber Quill".', ipAddress: '10.0.4.91', status: 'success' }
];

interface AdminSystemProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

export default function AdminSystem({ onTriggerToast }: AdminSystemProps) {
  
  // ==========================================
  // VIEW AND AUTHENTICATION STATE CHANNELS
  // ==========================================
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [securityRole, setSecurityRole] = useState<AdminRole>('archon_admin');
  const [passcode, setPasscode] = useState<string>('');
  const [twoFactorCode, setTwoFactorCode] = useState<string>('');
  const [secAttempts, setSecAttempts] = useState<number>(3);
  
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'moderation' | 'novels' | 'payouts_refunds' | 'settings' | 'audit_logs'>('overview');
  
  // Core Domain States (Stateful Management)
  const [users, setUsers] = useState<UserAccount[]>(INITIAL_USERS);
  const [reports, setReports] = useState<ModerationReport[]>(INITIAL_REPORTS);
  const [payouts, setPayouts] = useState<AdminPayoutTask[]>(INITIAL_PAYOUT_TASKS);
  const [refunds, setRefunds] = useState<AdminRefundRequest[]>(INITIAL_REFUND_REQUESTS);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(INITIAL_AUDIT_LOGS);
  
  // Filter and Search states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  
  // Moderation filtering
  const [reportTypeFilter, setReportTypeFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [reportStatusFilter, setReportStatusFilter] = useState<string>('pending');

  // Novel oversight state
  const [novelsList, setNovelsList] = useState(FEATURED_NOVELS.map(n => ({
    title: n.title,
    author: n.author,
    category: n.category,
    tier: n.tier,
    wordCount: n.wordCount,
    chapters: n.chapters,
    status: 'Approved' as 'Approved' | 'Restricted' | 'Under_Review' | 'Flagged_Mature' | 'Hidden',
    isMature: n.tags.includes('Dark Fantasy') || n.title.includes('Abyss'),
    featuredSlot: n.ranking <= 3,
    takedownRequested: false
  })));
  const [novelStatusFilter, setNovelStatusFilter] = useState<string>('All');

  // Interactive configurations (Settings Panel)
  const [platformConfig, setPlatformConfig] = useState({
    siteName: 'NovelIP Scripture Forge',
    enableAiCopilot: true,
    freeCreditCampaign: true,
    mfaRequiredForAdmin: true,
    globalCommentThread: true,
    platformCommissionRate: 30, // 30% commission
    bannerAnnouncement: '🔥 IMMORTAL SECTOR UPDATE: System upgrade scheduled for June 15th, 02:00 UTC.',
    bannerSeverity: 'info' as 'info' | 'warning' | 'maintenance'
  });

  // Announcement publisher temp inputs
  const [tempAnnouncement, setTempAnnouncement] = useState('');
  const [tempSeverity, setTempSeverity] = useState<'info' | 'warning' | 'maintenance'>('info');

  // Sensitive action modal states
  const [sensitiveAction, setSensitiveAction] = useState<{
    type: 'ban' | 'unban' | 'role' | 'takedown' | 'clear_payout' | 'clear_refund' | 'config_update';
    title: string;
    description: string;
    targetId: string;
    extraPayload?: any;
  } | null>(null);
  const [confirmPassword, setConfirmPassword] = useState('');

  // ==========================================
  // 1. SECURITY & ROLE HANDSHAKE (RBAC)
  // ==========================================
  const handleUnlockSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulating checking credentials
    if (passcode === '9999' && twoFactorCode === '1234') {
      setIsUnlocked(true);
      onTriggerToast('gold', 'Clearance Level Verified', `Platform Access Granted. Authenticated as ${getRoleLabel(securityRole)}.`);
      
      // Post audit log entry
      addAuditEntry({
        actionType: 'role_update',
        description: `Admin console unlocked. Clearance checked. Actor IP verified.`,
        status: 'success'
      });
    } else {
      const remaining = secAttempts - 1;
      setSecAttempts(remaining);
      if (remaining <= 0) {
        onTriggerToast('error', 'PLATFORM VAULT LOCKEDDOWN', 'Maximum spiritual validation failures. Local terminal locked.');
      } else {
        onTriggerToast('warning', 'Spiritual Handshake Rejected', `Clearance keys mismatch. ${remaining} attempts remain.`);
      }
    }
  };

  const getRoleLabel = (role: AdminRole) => {
    switch (role) {
      case 'archon_admin': return 'Grand Archon Admin (Clearance Level 5)';
      case 'justiciar_mod': return 'Divine Justiciar Moderator (Clearance Level 3)';
      case 'elder_auditor': return 'Sect Elder Financial Auditor (Clearance Level 4)';
    }
  };

  const addAuditEntry = (data: Partial<AdminAuditLog>) => {
    const newLog: AdminAuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date(),
      actor: securityRole === 'archon_admin' ? 'Archon_Zheng' : securityRole === 'justiciar_mod' ? 'Elder_Miao' : 'Auditor_Bao',
      actorRole: getRoleLabel(securityRole),
      actionType: data.actionType || 'settings_change',
      description: data.description || 'System state inspected.',
      ipAddress: '192.168.1.201',
      status: data.status || 'success',
      ...data
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // ==========================================
  // 2. STATE REACTION CONTROLLERS (CRUD / MOD)
  // ==========================================

  // Users Manipulation
  const triggerUserStatusChange = (userId: string, newStatus: 'Active' | 'Suspended' | 'Banned') => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    setSensitiveAction({
      type: newStatus === 'Active' ? 'unban' : 'ban',
      title: `${newStatus === 'Active' ? 'Restore' : 'Restrict'} User Plane`,
      description: `You are about to transition cultivator "${user.username}" to [${newStatus}]. This action will restrict their key credentials, pause their reading passes, and audit their logs.`,
      targetId: userId,
      extraPayload: { status: newStatus }
    });
  };

  const handleUpdateUserRole = (userId: string, newRole: 'Reader' | 'Author' | 'Moderator' | 'Admin') => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    setSensitiveAction({
      type: 'role',
      title: `Elevate Scribe Clearance`,
      description: `Transition "${user.username}" to [${newRole}] status. This updates database credentials and platform layout accessibility features immediately.`,
      targetId: userId,
      extraPayload: { role: newRole }
    });
  };

  const handleToggleVerifiedAuthor = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextState = !u.isVerifiedAuthor;
        onTriggerToast(nextState ? 'gold' : 'info', 'Verification Altered', `Author ${u.username} verified badge set to ${nextState}`);
        addAuditEntry({
          actionType: 'role_update',
          description: `${nextState ? 'Granted' : 'Revoked'} verified author emblem to ${u.username}`
        });
        return { ...u, isVerifiedAuthor: nextState };
      }
      return u;
    }));
  };

  // Reports Resolution
  const handleResolveReport = (reportId: string, action: 'hide' | 'dismiss') => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    if (action === 'hide') {
      onTriggerToast('warning', 'Content Sequestered', `Report Resolved: Content target ID "${report.targetId}" was hidden and sequestered from public scripture feeds.`);
      addAuditEntry({
        actionType: 'content_takedown',
        description: `Takedown target ${report.targetType} (${report.targetId}) reported by ${report.reporterUsername} for [${report.reason}]`
      });

      // If comment or chapter, we hide, but let's also penalize karma
      setUsers(prev => prev.map(u => {
        if (u.username === report.reportedItemAuthor) {
          return { ...u, karmaScore: Math.max(0, u.karmaScore - 15), warningCount: u.warningCount + 1 };
        }
        return u;
      }));
    } else {
      onTriggerToast('info', 'Report Cleared', `Report flagged by "${report.reporterUsername}" dismissed. Content approved.`);
      addAuditEntry({
        actionType: 'content_takedown',
        description: `Dismissed false flag report on ${report.targetType} (${report.targetId})`
      });
    }

    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: action === 'hide' ? 'resolved' : 'dismissed', notes: `Resolved on review. Action: ${action}` } : r));
  };

  // Novels and Chapter Oversight
  const handleToggleNovelMature = (title: string) => {
    setNovelsList(prev => prev.map(n => {
      if (n.title === title) {
        const next = !n.isMature;
        onTriggerToast('info', 'Mature Toggle', `${n.title} marked as ${next ? 'Mature Content' : 'General Audience'}`);
        addAuditEntry({
          actionType: 'settings_change',
          description: `Toggled mature tag of "${n.title}" to ${next}`
        });
        return { ...n, isMature: next };
      }
      return n;
    }));
  };

  const handleUpdateNovelStatus = (title: string, newStatus: 'Approved' | 'Restricted' | 'Under_Review' | 'Flagged_Mature' | 'Hidden') => {
    setNovelsList(prev => prev.map(n => {
      if (n.title === title) {
        onTriggerToast('warning', 'Oversight Altered', `Novel state for "${title}" updated to ${newStatus}`);
        addAuditEntry({
          actionType: 'content_takedown',
          description: `Novel status "${title}" moved to ${newStatus}`
        });
        return { ...n, status: newStatus };
      }
      return n;
    }));
  };

  // Payments / Payout tasks resolution
  const handlePayoutAction = (taskId: string, action: 'approve' | 'reject') => {
    const task = payouts.find(p => p.id === taskId);
    if (!task) return;

    if (action === 'approve') {
      if (task.taxFormStatus === 'unverified') {
        onTriggerToast('error', 'Tax Validation Barrier', `Payout to "${task.authorName}" halted. W-8BEN/SSN document not validated!`);
        return;
      }
      onTriggerToast('gold', 'Disbursement Authorized', `Cleared payout of $${task.amountUSD.toFixed(2)} USD for ${task.authorName} to escrow pipeline.`);
      addAuditEntry({
        actionType: 'payout_clear',
        description: `Cleared payment of $${task.amountUSD.toFixed(2)} to ${task.authorName} via ${task.method}`
      });
    } else {
      onTriggerToast('info', 'Payout Requeued', `Author payout task returned to inspection pending list.`);
    }

    setPayouts(prev => prev.map(p => p.id === taskId ? { ...p, status: action === 'approve' ? 'disbursed' : 'rejected' } : p));
  };

  // Refund resolution
  const handleRefundAction = (refundId: string, action: 'approve' | 'reject') => {
    const ref = refunds.find(r => r.id === refundId);
    if (!ref) return;

    if (action === 'approve') {
      onTriggerToast('success', 'Refund Dispersed', `Approved refund of $${ref.amountUSD} USD (${ref.amountStones} Spirit Stones returned to ${ref.username}).`);
      addAuditEntry({
        actionType: 'refund_approve',
        description: `Refunded transaction ${ref.transactionId} to ${ref.username} for $${ref.amountUSD}`
      });

      // Dynamically refund the user stones balance
      setUsers(prev => prev.map(u => {
        if (u.username === ref.username) {
          return { ...u, spiritStoneBalance: u.spiritStoneBalance + ref.amountStones };
        }
        return u;
      }));
    } else {
      onTriggerToast('warning', 'Refund Rebuffed', `Disputed transaction refund claim rejected for user ${ref.username}.`);
      addAuditEntry({
        actionType: 'refund_approve',
        description: `Rejected dispute claim on transaction ${ref.transactionId} by ${ref.username}`
      });
    }

    setRefunds(prev => prev.map(r => r.id === refundId ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r));
  };

  // Platform configuration updates
  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempAnnouncement.trim()) {
      onTriggerToast('error', 'Vessel is Empty', 'Enter notification statement text to broadcast.');
      return;
    }

    setPlatformConfig(prev => ({
      ...prev,
      bannerAnnouncement: tempAnnouncement,
      bannerSeverity: tempSeverity
    }));

    onTriggerToast('gold', 'Announcement Broadcasted', 'System-wide notice successfully bound to client interface frames.');
    addAuditEntry({
      actionType: 'announcement_publish',
      description: `Published dynamic system announcement: "${tempAnnouncement}" [Severity: ${tempSeverity}]`
    });

    setTempAnnouncement('');
  };

  // Trigger modal confirm action
  const handleExecuteSensitiveAction = () => {
    if (!confirmPassword) {
      onTriggerToast('error', 'Validation Failure', 'You must input your master seal validation passcode to execute clearance actions.');
      return;
    }
    if (confirmPassword !== '9999') {
      onTriggerToast('error', 'Passcode Desynchronization', 'Clearance validation sequence is incorrect.');
      return;
    }

    if (!sensitiveAction) return;

    const { type, targetId, extraPayload } = sensitiveAction;

    if (type === 'ban' || type === 'unban') {
      setUsers(prev => prev.map(u => {
        if (u.id === targetId) {
          const updatedStatus = extraPayload.status;
          onTriggerToast(updatedStatus === 'Active' ? 'success' : 'error', 'Status Altered', `Cultivator ${u.username} status updated to ${updatedStatus}`);
          addAuditEntry({
            actionType: 'user_ban',
            description: `Admin executed status shift on ${u.username} to ${updatedStatus}.`
          });
          return { ...u, status: updatedStatus };
        }
        return u;
      }));
    } else if (type === 'role') {
      setUsers(prev => prev.map(u => {
        if (u.id === targetId) {
          const updatedRole = extraPayload.role;
          onTriggerToast('gold', 'Role Elevate Completed', `Clearance level changed! ${u.username} is now registered as ${updatedRole}.`);
          addAuditEntry({
            actionType: 'role_update',
            description: `Shifted role clearance of user ${u.username} to ${updatedRole}`
          });
          return { ...u, role: updatedRole };
        }
        return u;
      }));
    }

    // Reset sensitive actions
    setSensitiveAction(null);
    setConfirmPassword('');
  };

  // ==========================================
  // 3. MEMORY & SEARCH SELECTION CALCULATOR
  // ==========================================

  const filteredUsersList = useMemo(() => {
    return users.filter(u => {
      const matchSearch = u.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchRole = roleFilter === 'All' || u.role === roleFilter;
      const matchStatus = statusFilter === 'All' || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const filteredReportsList = useMemo(() => {
    return reports.filter(r => {
      const matchType = reportTypeFilter === 'All' || r.targetType === reportTypeFilter;
      const matchPriority = priorityFilter === 'All' || r.priority === priorityFilter;
      const matchStatus = reportStatusFilter === 'All' || r.status === reportStatusFilter;
      return matchType && matchPriority && matchStatus;
    });
  }, [reports, reportTypeFilter, priorityFilter, reportStatusFilter]);

  const filteredNovelsOversight = useMemo(() => {
    return novelsList.filter(n => {
      const matchStatus = novelStatusFilter === 'All' || n.status === novelStatusFilter;
      return matchStatus;
    });
  }, [novelsList, novelStatusFilter]);

  // Dynamic system-wide metric counts
  const totalUsersCount = users.length;
  const totalAuthorsCount = users.filter(u => u.role === 'Author').length;
  const pendingReportsCount = reports.filter(r => r.status === 'pending').length;
  const pendingRefundsCount = refunds.filter(r => r.status === 'pending').length;
  const pendingPayoutsCount = payouts.filter(p => p.status === 'pending').length;

  return (
    <div className="space-y-8 select-text" id="platform-admin-citadel-root">
      
      {/* ==========================================
          GATEWAY PANEL: AUTH SECURITY LOCK
          ========================================== */}
      <AnimatePresence mode="wait">
        {!isUnlocked && (
          <motion.div 
            key="security-lockscreen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-8 bg-zinc-950 border border-purple-900/40 rounded-2xl max-w-xl mx-auto space-y-6 shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 bg-purple-500/10 px-3 py-1 rounded-bl text-[9px] font-mono font-bold text-purple-400 border-l border-b border-purple-500/20">
              Clearance Gateway v4.9
            </div>

            <div className="text-center space-y-2">
              <div className="inline-flex p-4 bg-purple-950/40 border border-purple-500/20 rounded-full text-[var(--accent-gold)] mb-2">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="font-display font-black text-xl tracking-tight text-white uppercase">
                Divine Command Citadel
              </h2>
              <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto">
                Authorized platform executives and justiciars only. System audits are broadcasted live to the decentral server matrix.
              </p>
            </div>

            <form onSubmit={handleUnlockSecurity} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-[var(--text-muted)] block uppercase">Select Divine Office</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'archon_admin', label: 'Archon Admin', desc: 'Overlord rights' },
                    { id: 'justiciar_mod', label: 'Justiciar Mod', desc: 'Moderation only' },
                    { id: 'elder_auditor', label: 'Sect Elder', desc: 'Financial audit' }
                  ].map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSecurityRole(role.id as AdminRole)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        securityRole === role.id 
                          ? 'bg-purple-950/60 border-purple-500 text-white shadow-md' 
                          : 'bg-zinc-900/40 border-zinc-800 text-[var(--text-secondary)] hover:text-white'
                      }`}
                    >
                      <strong className="text-xs block capitalize">{role.label}</strong>
                      <span className="text-[9px] text-[var(--text-muted)]">{role.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-[var(--text-muted)] block uppercase">CITADEL PASSCODE</label>
                  <input 
                    type="password"
                    placeholder="••••"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-lg text-sm text-center font-mono text-white tracking-widest focus:outline-none focus:border-purple-500"
                  />
                  <span className="text-[8px] text-zinc-500 block">Default simulator passcode: <strong className="text-purple-400 font-mono">9999</strong></span>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-[var(--text-muted)] block uppercase">2FA OTP TOKEN</label>
                  <input 
                    type="text"
                    placeholder="1234"
                    maxLength={4}
                    value={twoFactorCode}
                    onChange={(e) => setTwoFactorCode(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-lg text-sm text-center font-mono text-white tracking-widest focus:outline-none focus:border-purple-500"
                  />
                  <span className="text-[8px] text-zinc-500 block">Simulated OTP token: <strong className="text-purple-400 font-mono">1234</strong></span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase rounded-lg transition-all text-xs tracking-wider cursor-pointer"
              >
                Inscribe Master Seal
              </button>
            </form>

            <div className="pt-2 text-center text-[10px] text-[var(--text-muted)] border-t border-zinc-900 flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              <span>TLS 1.3 Encryption Handshake Confirmed. No raw passwords stored.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          ADMIN PANEL DASHBOARD WORKSPACE (UNLOCKED)
          ========================================== */}
      {isUnlocked && (
        <div className="space-y-8">
          
          {/* CITADEL TOP UTILITY BAR */}
          <div className="p-4 bg-zinc-900/30 border border-[var(--border-color)] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <strong className="text-xs text-white uppercase font-mono tracking-wider">OVERLORD STATION</strong>
                  <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded text-[9px] font-mono font-bold capitalize">
                    {securityRole.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-[10px] text-[var(--text-muted)]">Authenticated session. IP: <span className="font-mono text-white">192.168.1.201</span> | TLS Encrypted</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => {
                  onTriggerToast('info', 'Refreshing Ledger state', 'Updated real-time counts and security validation logs.');
                  addAuditEntry({ actionType: 'settings_change', description: 'Triggered audit state synchronization check.' });
                }}
                className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)] hover:text-white rounded-lg transition-all cursor-pointer border border-zinc-850 text-xs flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Sync Matrix
              </button>
              
              <button 
                onClick={() => {
                  setIsUnlocked(false);
                  setPasscode('');
                  setTwoFactorCode('');
                  onTriggerToast('warning', 'Session Severed', 'Vault session locked. Overlord privileges rescinded.');
                }}
                className="p-1.5 bg-red-950/30 hover:bg-red-950/60 text-red-400 rounded-lg transition-all cursor-pointer border border-red-900/30 text-xs flex items-center gap-1 font-bold"
              >
                <XCircle className="w-3.5 h-3.5" /> Lock Gate
              </button>
            </div>
          </div>

          {/* DYNAMIC SYSTEM ANNOUNCEMENT HEADER BANNER */}
          {platformConfig.bannerAnnouncement && (
            <div className={`p-3 border rounded-lg flex items-center justify-between gap-4 text-xs ${
              platformConfig.bannerSeverity === 'warning' 
                ? 'bg-amber-950/20 border-amber-900/40 text-amber-400' 
                : platformConfig.bannerSeverity === 'maintenance'
                ? 'bg-red-950/20 border-red-900/40 text-red-400'
                : 'bg-indigo-950/20 border-indigo-900/40 text-indigo-400'
            }`}>
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>
                  <strong>LIVE BROADCAST:</strong> {platformConfig.bannerAnnouncement}
                </span>
              </div>
              <button 
                onClick={() => setPlatformConfig(prev => ({ ...prev, bannerAnnouncement: '' }))}
                className="text-[10px] hover:underline font-mono text-zinc-500 cursor-pointer"
              >
                [Dismiss]
              </button>
            </div>
          )}

          {/* PLATFORM OVERVIEW MATRIX STATS */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">TOTAL CULTIVATORS</span>
              <div className="flex items-baseline justify-between">
                <strong className="text-xl text-white font-display font-black">{totalUsersCount}</strong>
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5 font-mono">
                  <TrendingUp className="w-3 h-3" /> +12.4%
                </span>
              </div>
              <span className="text-[9px] text-zinc-500 block">Registered members</span>
            </div>

            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">MASTER SCRIBES</span>
              <div className="flex items-baseline justify-between">
                <strong className="text-xl text-white font-display font-black">{totalAuthorsCount}</strong>
                <span className="text-[10px] text-amber-400 font-bold font-mono">Verified Badge</span>
              </div>
              <span className="text-[9px] text-zinc-500 block">Active writers cataloged</span>
            </div>

            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">ACTIVE LAWS / NOVELS</span>
              <div className="flex items-baseline justify-between">
                <strong className="text-xl text-white font-display font-black">{novelsList.length}</strong>
                <span className="text-[10px] text-indigo-400 font-bold font-mono">24 Genres</span>
              </div>
              <span className="text-[9px] text-zinc-500 block">Dynamic fast-pass library</span>
            </div>

            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">TOTAL REVENUE (USD)</span>
              <div className="flex items-baseline justify-between">
                <strong className="text-xl text-[var(--accent-gold)] font-display font-black">$45.8K</strong>
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5 font-mono">
                  <TrendingUp className="w-3 h-3" /> +22.1%
                </span>
              </div>
              <span className="text-[9px] text-zinc-500 block">30% Platform Cut Split</span>
            </div>

            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">PENDING REPORTS</span>
              <div className="flex items-baseline justify-between">
                <strong className="text-xl text-white font-display font-black">{pendingReportsCount}</strong>
                {pendingReportsCount > 0 ? (
                  <span className="px-1.5 py-0.5 bg-red-950 text-red-400 text-[8px] font-bold uppercase rounded border border-red-900">
                    URGENT
                  </span>
                ) : (
                  <span className="text-emerald-400 text-[10px] font-bold">Clear</span>
                )}
              </div>
              <span className="text-[9px] text-zinc-500 block">Moderation backlog</span>
            </div>

            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">SYSTEM HEALTH</span>
              <div className="flex items-baseline justify-between">
                <strong className="text-xl text-emerald-400 font-display font-black">99.98%</strong>
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse block"></span>
              </div>
              <span className="text-[9px] text-zinc-500 block">Node Latency: <strong className="text-white">14ms</strong></span>
            </div>

          </div>

          {/* CITADEL SUB-NAV NAVIGATION BAR */}
          <div className="flex border-b border-[var(--border-color)] justify-start gap-1 p-1 bg-zinc-950/40 rounded-xl max-w-full overflow-x-auto scrollbar-none">
            {[
              { id: 'overview', label: 'Overview Matrix', icon: BarChart2 },
              { id: 'users', label: 'User Directory', icon: Users, badge: null },
              { id: 'moderation', label: 'Abuse Queue', icon: ShieldAlert, badge: pendingReportsCount },
              { id: 'novels', label: 'Novel Oversight', icon: BookOpen, badge: null },
              { id: 'payouts_refunds', label: 'Financial Clearing', icon: Landmark, badge: pendingRefundsCount + pendingPayoutsCount },
              { id: 'settings', label: 'Platform Settings', icon: Settings, badge: null },
              { id: 'audit_logs', label: 'Executive Audits', icon: Clock, badge: null }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isSelected = activeTab === tab.id;
              
              return (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2 px-3.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer shrink-0 flex items-center gap-2 ${
                    isSelected 
                      ? 'bg-purple-900/60 border border-purple-500/20 text-white shadow-md' 
                      : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge && tab.badge > 0 ? (
                    <span className="px-1.5 py-0.5 bg-red-600 text-white font-mono font-bold text-[8px] rounded-full">
                      {tab.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* TAB PAGES BODY RENDER */}
          <AnimatePresence mode="wait">
            
            {/* OVERVIEW MATRIX TAB */}
            {activeTab === 'overview' && (
              <motion.div 
                key="tab-overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* SYSTEM HEALTH AND LIVE PERFORMANCE MONITOR */}
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4 lg:col-span-2">
                    <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                      <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-emerald-400" />
                        Live Sector Infrastructure Status
                      </h3>
                      <span className="text-[10px] font-mono text-zinc-500">Database Engine: <strong className="text-white">Firestore</strong></span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1 border border-zinc-900">
                        <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">API LATENCY</span>
                        <strong className="text-sm text-white font-mono">14.2 ms</strong>
                        <div className="w-full h-1 bg-zinc-800 rounded overflow-hidden">
                          <div className="w-[85%] h-full bg-emerald-500"></div>
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1 border border-zinc-900">
                        <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">CPU CORE LOAD</span>
                        <strong className="text-sm text-white font-mono">18.4 %</strong>
                        <div className="w-full h-1 bg-zinc-800 rounded overflow-hidden">
                          <div className="w-[18%] h-full bg-indigo-500"></div>
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1 border border-zinc-900">
                        <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">MEMORY DISPATCH</span>
                        <strong className="text-sm text-white font-mono">4.2 GB / 8 GB</strong>
                        <div className="w-full h-1 bg-zinc-800 rounded overflow-hidden">
                          <div className="w-[52%] h-full bg-purple-500"></div>
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1 border border-zinc-900">
                        <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">ACTIVE CULTIVATORS</span>
                        <strong className="text-sm text-white font-mono">1,482 online</strong>
                        <span className="text-[8px] text-emerald-400 block font-mono">● Real-time sockets</span>
                      </div>
                    </div>

                    {/* INTERACTIVE MOCK MINI GRAPH */}
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] font-mono">
                        <span>SUBSCRIBER RETENTION (LAST 7 PLANES)</span>
                        <span className="text-white">Peak: 94.2%</span>
                      </div>
                      <div className="h-28 flex items-end gap-1.5 pt-4 bg-zinc-950/90 p-4 border border-zinc-850 rounded-lg justify-between">
                        {[
                          { date: 'Mon', count: 40, label: '40%' },
                          { date: 'Tue', count: 52, label: '52%' },
                          { date: 'Wed', count: 48, label: '48%' },
                          { date: 'Thu', count: 70, label: '70%' },
                          { date: 'Fri', count: 85, label: '85%' },
                          { date: 'Sat', count: 91, label: '91%' },
                          { date: 'Sun', count: 94, label: '94%' },
                        ].map((item, index) => (
                          <div key={index} className="flex-1 flex flex-col items-center gap-1 group relative">
                            <div className="absolute bottom-full mb-1 bg-purple-950 border border-purple-500/20 text-white font-mono text-[9px] py-0.5 px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                              {item.label}
                            </div>
                            <div 
                              style={{ height: `${item.count}%` }} 
                              className="w-full bg-gradient-to-t from-purple-900 to-amber-500/80 rounded-t hover:brightness-125 transition-all"
                            ></div>
                            <span className="text-[9px] font-mono text-zinc-500">{item.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* QUICK EXECUTIVE HAND ACTION HUB */}
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                    <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Settings className="w-4 h-4 text-purple-400" />
                      Platform Executive Actions
                    </h3>

                    <div className="space-y-3">
                      <div className="p-3 bg-zinc-950/40 rounded-lg space-y-2 border border-zinc-900">
                        <span className="text-[10px] font-bold text-white block uppercase font-mono">TRIGGER EMERGENCY FREEZE</span>
                        <p className="text-[9px] text-[var(--text-muted)]">Instantly suspends dynamic comments posting and drafts publication site-wide in case of active sector spam raids.</p>
                        <button 
                          onClick={() => {
                            setPlatformConfig(prev => ({ ...prev, enableAiCopilot: false, globalCommentThread: false }));
                            onTriggerToast('warning', 'EMERGENCY SHUTDOWN COLD', 'AI co-pilot assistant and global comments thread locked out dynamically.');
                            addAuditEntry({ actionType: 'settings_change', description: 'TRIGGERED EMERGENCY platform lock (Comments & AI Assist deactivated).' });
                          }}
                          className="w-full py-1.5 bg-red-950/50 hover:bg-red-900 text-red-400 font-bold uppercase rounded border border-red-900 text-[10px] transition-all cursor-pointer text-center"
                        >
                          Execute Cold Freeze
                        </button>
                      </div>

                      <div className="p-3 bg-zinc-950/40 rounded-lg space-y-2 border border-zinc-900">
                        <span className="text-[10px] font-bold text-white block uppercase font-mono">COMMISSION MERIDIAN RATIO</span>
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] text-[var(--text-muted)]">Platform Cut Fraction:</span>
                          <strong className="text-xs text-amber-400 font-mono">{platformConfig.platformCommissionRate}%</strong>
                        </div>
                        <div className="flex gap-1.5">
                          {[25, 30, 35].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => {
                                setPlatformConfig(prev => ({ ...prev, platformCommissionRate: rate }));
                                onTriggerToast('success', 'Commission Ratio Modified', `Platform commission slice configured to ${rate}% split.`);
                                addAuditEntry({ actionType: 'settings_change', description: `Modified global platform commission rate ratio to ${rate}%` });
                              }}
                              className={`flex-1 py-1 rounded text-[9px] font-mono font-bold transition-all border cursor-pointer ${
                                platformConfig.platformCommissionRate === rate
                                  ? 'bg-purple-900/40 border-purple-500 text-white'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-white'
                              }`}
                            >
                              {rate}% Cut
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* CRITICAL URGENT TICKETS RECENT SUMMARY */}
                <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                    <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-red-500" />
                      Active Critical Escalation Queue ({pendingReportsCount})
                    </h3>
                    <button 
                      onClick={() => setActiveTab('moderation')}
                      className="text-[10px] text-[var(--accent-gold)] hover:underline uppercase font-bold tracking-wider"
                    >
                      View Full Queue &rarr;
                    </button>
                  </div>

                  {pendingReportsCount === 0 ? (
                    <div className="text-center py-6 space-y-2">
                      <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto" />
                      <strong className="text-xs text-white block uppercase">Abuse Citadel Clear</strong>
                      <p className="text-[10px] text-[var(--text-muted)]">No outstanding flags or plagiarism disputes logged on public networks.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-zinc-900">
                      {reports.filter(r => r.status === 'pending').slice(0, 2).map((item) => (
                        <div key={item.id} className="py-3 flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="px-1.5 py-0.5 bg-red-950 text-red-400 border border-red-900/30 text-[8px] font-bold uppercase rounded font-mono">
                                {item.priority}
                              </span>
                              <span className="text-[10px] text-zinc-400 capitalize font-mono">{item.targetType} reported</span>
                              <span className="text-[9px] text-zinc-500 font-mono">Logged {item.timestamp.toLocaleTimeString()}</span>
                            </div>
                            <strong className="text-xs text-white block italic font-mono">
                              {item.targetTitle}
                            </strong>
                            <p className="text-[10px] text-[var(--text-muted)]">
                              Flagged by <strong className="text-zinc-300 font-mono">{item.reporterUsername}</strong> for <strong className="text-red-400">{item.reason}</strong> on publisher <strong className="text-zinc-300">{item.reportedItemAuthor}</strong>.
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleResolveReport(item.id, 'hide')}
                              className="py-1 px-2.5 bg-red-950/40 hover:bg-red-950 text-red-400 border border-red-900/30 text-[10px] font-bold uppercase rounded transition-all cursor-pointer"
                            >
                              Takedown Content
                            </button>
                            <button 
                              onClick={() => handleResolveReport(item.id, 'dismiss')}
                              className="py-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[10px] font-bold uppercase rounded transition-all cursor-pointer"
                            >
                              Dismiss
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* USER MANAGEMENT TAB */}
            {activeTab === 'users' && (
              <motion.div 
                key="tab-users"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* ADVANCED FILTER HEADER */}
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center gap-2 flex-1 min-w-[280px]">
                    <Search className="w-4 h-4 text-zinc-500" />
                    <input 
                      type="text"
                      placeholder="Search cultivator scrolls by username or email ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent border-none text-xs text-white focus:outline-none placeholder-zinc-500"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">ROLE CLEAR:</span>
                      <select 
                        value={roleFilter} 
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="bg-zinc-900 border border-zinc-850 rounded text-[11px] text-white p-1 focus:outline-none"
                      >
                        <option value="All">All Roles</option>
                        <option value="Reader">Reader</option>
                        <option value="Author">Author</option>
                        <option value="Moderator">Moderator</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">STATUS BANDS:</span>
                      <select 
                        value={statusFilter} 
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-zinc-900 border border-zinc-850 rounded text-[11px] text-white p-1 focus:outline-none"
                      >
                        <option value="All">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Suspended">Suspended</option>
                        <option value="Banned">Banned</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* USER RESULTS TABLE GRID */}
                <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-950/60 text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider border-b border-zinc-900">
                      <tr>
                        <th className="p-4">Cultivator Profile</th>
                        <th className="p-4">Clearance Role</th>
                        <th className="p-4 text-center">Karma Merit</th>
                        <th className="p-4">Registered Date</th>
                        <th className="p-4">Current status</th>
                        <th className="p-4 text-right">Office Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/50">
                      {filteredUsersList.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="text-center py-12 text-[var(--text-secondary)]">
                            <UserX className="w-10 h-10 text-zinc-700 mx-auto mb-2" />
                            No cultivator profiles matching the specified filters were verified.
                          </td>
                        </tr>
                      ) : (
                        filteredUsersList.map((user) => (
                          <tr key={user.id} className="hover:bg-zinc-900/10 transition-all">
                            
                            {/* USER CORE CELL */}
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-950 to-zinc-950 border border-purple-500/20 flex items-center justify-center font-bold font-mono text-purple-400">
                                  {user.username.slice(0, 2).toUpperCase()}
                                </div>
                                <div className="space-y-0.5">
                                  <strong className="text-white font-mono block hover:underline cursor-pointer">{user.username}</strong>
                                  <span className="text-[10px] text-zinc-500 block font-mono">{user.email}</span>
                                </div>
                              </div>
                            </td>

                            {/* ROLE CELL */}
                            <td className="p-4">
                              <div className="flex items-center gap-1.5">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                  user.role === 'Admin' 
                                    ? 'bg-red-950 text-red-400 border border-red-900/30' 
                                    : user.role === 'Moderator'
                                    ? 'bg-purple-950 text-purple-400 border border-purple-900/30'
                                    : user.role === 'Author'
                                    ? 'bg-amber-950 text-amber-400 border border-amber-900/30'
                                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                                }`}>
                                  {user.role}
                                </span>
                                {user.isVerifiedAuthor && (
                                  <span className="inline-flex text-[9px] text-amber-400 font-mono bg-amber-500/10 px-1 rounded border border-amber-500/20" title="Verified master writer badge">
                                    ✓ Gold Badge
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* KARMA CELL */}
                            <td className="p-4 text-center">
                              <span className={`font-mono font-bold ${
                                user.karmaScore > 80 ? 'text-emerald-400' : user.karmaScore > 40 ? 'text-amber-400' : 'text-red-400'
                              }`}>
                                {user.karmaScore} pt
                              </span>
                              <span className="text-[9px] text-zinc-500 block font-mono">Flags: {user.warningCount}</span>
                            </td>

                            {/* DATE CELL */}
                            <td className="p-4 text-zinc-400 font-mono">
                              {user.registrationDate.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                            </td>

                            {/* STATUS CELL */}
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                                user.status === 'Active' 
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                  : user.status === 'Suspended'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
                              }`}>
                                {user.status}
                              </span>
                            </td>

                            {/* ACTION BUTTONS CELL */}
                            <td className="p-4 text-right space-x-1.5">
                              {user.role === 'Author' && (
                                <button 
                                  onClick={() => handleToggleVerifiedAuthor(user.id)}
                                  className={`py-1 px-2 text-[10px] font-mono font-bold rounded cursor-pointer transition-all ${
                                    user.isVerifiedAuthor 
                                      ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400' 
                                      : 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20'
                                  }`}
                                >
                                  {user.isVerifiedAuthor ? 'Revoke Gold' : 'Verify Master'}
                                </button>
                              )}

                              <select 
                                value={user.role} 
                                onChange={(e) => handleUpdateUserRole(user.id, e.target.value as any)}
                                className="bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-300 font-mono rounded py-0.5 px-1 focus:outline-none"
                              >
                                <option value="Reader">Reader</option>
                                <option value="Author">Author</option>
                                <option value="Moderator">Moderator</option>
                                <option value="Admin">Admin</option>
                              </select>

                              {user.status === 'Active' ? (
                                <button 
                                  onClick={() => triggerUserStatusChange(user.id, 'Banned')}
                                  className="py-1 px-2 bg-red-950/40 hover:bg-red-950 hover:text-white text-red-400 text-[10px] font-bold uppercase rounded border border-red-900/30 transition-all cursor-pointer"
                                >
                                  Ban
                                </button>
                              ) : (
                                <button 
                                  onClick={() => triggerUserStatusChange(user.id, 'Active')}
                                  className="py-1 px-2 bg-emerald-950/40 hover:bg-emerald-950 hover:text-white text-emerald-400 text-[10px] font-bold uppercase rounded border border-emerald-500/30 transition-all cursor-pointer"
                                >
                                  Restore
                                </button>
                              )}
                            </td>

                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* CRITICAL WARNING INFORMATION BAR */}
                <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                  <Info className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>
                    <strong>OVERLORD SYSTEM RULES:</strong> Role elevations dynamically alter Firestore security rules schemas. Revoking author access deletes their corresponding draft workspace credentials safely without loss of published public reader scripts.
                  </span>
                </div>

              </motion.div>
            )}

            {/* CONTENT MODERATION TAB */}
            {activeTab === 'moderation' && (
              <motion.div 
                key="tab-moderation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* ADVANCED ABUSE QUEUE FILTER BAR */}
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">TARGET TYPE:</span>
                    <div className="flex gap-1.5 bg-zinc-900 p-0.5 rounded border border-zinc-850">
                      {['All', 'comment', 'novel', 'chapter'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setReportTypeFilter(type)}
                          className={`py-0.5 px-2 rounded text-[10px] font-bold capitalize cursor-pointer transition-all ${
                            reportTypeFilter === type 
                              ? 'bg-purple-900/60 text-white' 
                              : 'text-zinc-500 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">PRIORITY:</span>
                      <select 
                        value={priorityFilter} 
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className="bg-zinc-900 border border-zinc-850 rounded text-[11px] text-white p-1 focus:outline-none"
                      >
                        <option value="All">All Levels</option>
                        <option value="critical">Critical</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">QUEUE STATE:</span>
                      <select 
                        value={reportStatusFilter} 
                        onChange={(e) => setReportStatusFilter(e.target.value)}
                        className="bg-zinc-900 border border-zinc-850 rounded text-[11px] text-white p-1 focus:outline-none"
                      >
                        <option value="pending">Pending Tickets</option>
                        <option value="resolved">Resolved Content</option>
                        <option value="dismissed">Dismissed Claims</option>
                        <option value="All">All Historical Logs</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* REPORT LIST ITERATOR */}
                <div className="space-y-4">
                  {filteredReportsList.length === 0 ? (
                    <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-12 text-center text-[var(--text-secondary)] space-y-2">
                      <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                      <strong className="text-sm text-white block uppercase">Moderation Backlog Empty</strong>
                      <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto">No abuse complaints or system flagged items pending audit on local network shards.</p>
                    </div>
                  ) : (
                    filteredReportsList.map((rep) => (
                      <div 
                        key={rep.id} 
                        className={`p-5 bg-[var(--bg-primary)] border rounded-xl flex flex-col md:flex-row justify-between gap-6 transition-all ${
                          rep.priority === 'critical' 
                            ? 'border-red-900/50 bg-red-500/[0.01]' 
                            : rep.priority === 'high'
                            ? 'border-orange-900/40'
                            : 'border-[var(--border-color)]'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                              rep.priority === 'critical' 
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                                : rep.priority === 'high'
                                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                                : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                            }`}>
                              {rep.priority} PRIORITY
                            </span>

                            <span className="px-1.5 py-0.5 bg-zinc-900 text-zinc-400 border border-zinc-850 text-[9px] font-mono uppercase rounded">
                              Target: {rep.targetType}
                            </span>

                            <span className="text-[10px] text-zinc-500 font-mono">
                              Logged {rep.timestamp.toLocaleString()}
                            </span>

                            <span className={`text-[9px] px-1.5 font-bold uppercase rounded ${
                              rep.status === 'pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                            }`}>
                              {rep.status}
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            <span className="text-[10px] text-zinc-500 block font-mono">REPORTED ITEM CONTENT:</span>
                            <blockquote className="p-3 bg-zinc-950 border-l-2 border-purple-500 rounded text-xs text-white italic font-mono block">
                              {rep.targetTitle}
                            </blockquote>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-[11px] text-[var(--text-secondary)] font-mono">
                            <div>
                              <span>Scribe (Creator):</span>
                              <strong className="text-zinc-200 block">{rep.reportedItemAuthor}</strong>
                            </div>
                            <div>
                              <span>Reporting Cultivator:</span>
                              <strong className="text-zinc-200 block">{rep.reporterUsername}</strong>
                            </div>
                            <div>
                              <span>Alleged Violation:</span>
                              <strong className="text-red-400 block capitalize">{rep.reason.replace('_', ' ')}</strong>
                            </div>
                            {rep.notes && (
                              <div className="col-span-2 text-zinc-500 italic pt-1 border-t border-zinc-900">
                                Resolution Notes: {rep.notes}
                              </div>
                            )}
                          </div>
                        </div>

                        {rep.status === 'pending' && (
                          <div className="flex md:flex-col justify-end gap-2 shrink-0 md:w-44 border-t md:border-t-0 md:border-l border-zinc-900 pt-4 md:pt-0 md:pl-4">
                            <button 
                              onClick={() => handleResolveReport(rep.id, 'hide')}
                              className="flex-1 py-2 bg-red-950/60 hover:bg-red-950 text-red-400 text-[10px] font-bold uppercase rounded border border-red-900/30 transition-all cursor-pointer text-center"
                            >
                              Hide & Penalize
                            </button>
                            <button 
                              onClick={() => handleResolveReport(rep.id, 'dismiss')}
                              className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[10px] font-bold uppercase rounded transition-all cursor-pointer border border-zinc-850 text-center"
                            >
                              Dismiss Flag
                            </button>
                            <div className="hidden md:block text-[8px] text-zinc-500 text-center pt-2 italic">
                              Penalizing deducts -15 karma points.
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

              </motion.div>
            )}

            {/* NOVEL AND CHAPTER OVERSIGHT */}
            {activeTab === 'novels' && (
              <motion.div 
                key="tab-novels"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* OVERSIGHT FILTERS */}
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl flex flex-wrap gap-4 items-center justify-between">
                  <div className="space-y-0.5">
                    <strong className="text-xs text-white block uppercase font-mono">Master Scripture Registry</strong>
                    <p className="text-[10px] text-[var(--text-muted)]">Configure index-level visibility flags, mature block tags, and Editor's Choice ranks.</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Oversight Status:</span>
                    <select 
                      value={novelStatusFilter} 
                      onChange={(e) => setNovelStatusFilter(e.target.value)}
                      className="bg-zinc-900 border border-zinc-850 rounded text-[11px] text-white p-1 focus:outline-none"
                    >
                      <option value="All">All States</option>
                      <option value="Approved">Approved / Active</option>
                      <option value="Under_Review">Under Review</option>
                      <option value="Hidden">Hidden / Banned</option>
                    </select>
                  </div>
                </div>

                {/* NOVELS LIST GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredNovelsOversight.map((nov) => (
                    <div key={nov.title} className="p-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl space-y-4">
                      
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <strong className="text-sm text-white block font-display font-bold leading-tight">{nov.title}</strong>
                          <span className="text-[11px] text-[var(--text-secondary)] font-mono">by {nov.author} | {nov.category}</span>
                        </div>

                        <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${
                          nov.status === 'Approved' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {nov.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center py-2 bg-zinc-950/40 rounded-lg border border-zinc-900 font-mono text-[10px]">
                        <div>
                          <span className="text-zinc-500 block">WORDS</span>
                          <strong className="text-zinc-300">{nov.wordCount}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">CHAPTERS</span>
                          <strong className="text-zinc-300">{nov.chapters}</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">TERRITORY</span>
                          <strong className="text-zinc-300">{nov.tier}</strong>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-900">
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-2 text-[10px] text-zinc-400 cursor-pointer select-none">
                            <input 
                              type="checkbox"
                              checked={nov.isMature}
                              onChange={() => handleToggleNovelMature(nov.title)}
                              className="rounded border-zinc-800 text-purple-600 bg-zinc-900 focus:ring-0 cursor-pointer"
                            />
                            <span>Mature Tag (18+)</span>
                          </label>

                          <label className="flex items-center gap-2 text-[10px] text-zinc-400 cursor-pointer select-none">
                            <input 
                              type="checkbox"
                              checked={nov.featuredSlot}
                              onChange={() => {
                                setNovelsList(prev => prev.map(n => n.title === nov.title ? { ...n, featuredSlot: !n.featuredSlot } : n));
                                onTriggerToast('gold', 'Featured Rank Altered', `Highlight status for "${nov.title}" modified.`);
                              }}
                              className="rounded border-zinc-800 text-purple-600 bg-zinc-900 focus:ring-0 cursor-pointer"
                            />
                            <span>Editor's Choice</span>
                          </label>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {nov.status !== 'Approved' ? (
                            <button 
                              onClick={() => handleUpdateNovelStatus(nov.title, 'Approved')}
                              className="py-1 px-2.5 bg-emerald-950/40 hover:bg-emerald-950 text-emerald-400 text-[10px] font-bold uppercase rounded border border-emerald-500/30 cursor-pointer transition-all"
                            >
                              Approve
                            </button>
                          ) : (
                            <button 
                              onClick={() => handleUpdateNovelStatus(nov.title, 'Under_Review')}
                              className="py-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[10px] font-bold uppercase rounded border border-zinc-850 cursor-pointer transition-all"
                            >
                              Flag Review
                            </button>
                          )}

                          <button 
                            onClick={() => {
                              onTriggerToast('warning', 'DMCA Takedown Dispatched', `Issued official legal take-down warning to author "${nov.author}" for ${nov.title}.`);
                              setNovelsList(prev => prev.map(n => n.title === nov.title ? { ...n, takedownRequested: true, status: 'Hidden' } : n));
                              addAuditEntry({ actionType: 'content_takedown', description: `Issued DMCA platform removal on novel: ${nov.title}` });
                            }}
                            className="py-1 px-2.5 bg-red-950/40 hover:bg-red-950 text-red-400 text-[10px] font-bold uppercase rounded border border-red-900/30 cursor-pointer transition-all"
                          >
                            Takedown
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </motion.div>
            )}

            {/* FINANCIAL CLEARING: PAYOUTS & REFUNDS */}
            {activeTab === 'payouts_refunds' && (
              <motion.div 
                key="tab-financials"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* DYNAMIC TWO SUB-QUEUES: PAYOUT REQUESTS & REFUND CLAIMS */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* LEFT: AUTHOR ROYALTY PAYOUT RELEASES */}
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                      <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Landmark className="w-4 h-4 text-amber-400" />
                        Author Royalty Disbursals ({pendingPayoutsCount})
                      </h3>
                      <span className="text-[9px] text-zinc-500 font-mono">Min Threshold: <strong className="text-white">$100</strong></span>
                    </div>

                    <div className="space-y-3">
                      {payouts.length === 0 ? (
                        <div className="text-center py-6 text-zinc-500 text-xs">No pending payout withdrawal schedules recorded.</div>
                      ) : (
                        payouts.map((task) => (
                          <div key={task.id} className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-lg space-y-2 text-xs">
                            <div className="flex justify-between items-baseline">
                              <strong className="text-white font-mono text-xs">{task.authorName}</strong>
                              <strong className="text-amber-400 text-sm font-mono">${task.amountUSD.toFixed(2)} USD</strong>
                            </div>

                            <div className="text-[10px] text-zinc-400 space-y-0.5 font-mono">
                              <div>Series: <span className="text-zinc-300 italic">"{task.novelTitle}"</span></div>
                              <div>Ref Stones: <span className="text-zinc-300">{task.accruedStones.toLocaleString()} stones</span></div>
                              <div>Portal Method: <span className="text-zinc-300 capitalize">{task.method.replace('_', ' ')}</span></div>
                              <div className="flex items-center gap-1">
                                <span>Identity Verification (Tax W-8BEN):</span>
                                <span className={`px-1 rounded text-[8px] font-bold ${
                                  task.taxFormStatus === 'verified' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                }`}>
                                  {task.taxFormStatus.toUpperCase()}
                                </span>
                              </div>
                            </div>

                            {task.status === 'pending' && (
                              <div className="flex gap-2 pt-2 border-t border-zinc-900">
                                <button 
                                  onClick={() => handlePayoutAction(task.id, 'approve')}
                                  className="flex-1 py-1 bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase rounded text-[10px] cursor-pointer transition-all text-center"
                                >
                                  Authorize Release
                                </button>
                                <button 
                                  onClick={() => handlePayoutAction(task.id, 'reject')}
                                  className="py-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded text-[10px] cursor-pointer transition-all border border-zinc-850"
                                >
                                  Reject
                                </button>
                              </div>
                            )}

                            {task.status !== 'pending' && (
                              <div className="text-[9px] text-center italic text-zinc-500 pt-1">
                                Transaction Clearance: <span className="text-white capitalize font-mono font-bold">{task.status}</span>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* RIGHT: READER COINS REFUND CLEARANCES */}
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                      <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Coins className="w-4 h-4 text-purple-400" />
                        Disputed Refund Claims ({pendingRefundsCount})
                      </h3>
                      <span className="text-[9px] text-zinc-500 font-mono">Ledger Reversals</span>
                    </div>

                    <div className="space-y-3">
                      {refunds.length === 0 ? (
                        <div className="text-center py-6 text-zinc-500 text-xs">No user dispute refund review queues recorded.</div>
                      ) : (
                        refunds.map((ref) => (
                          <div key={ref.id} className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-lg space-y-2 text-xs">
                            <div className="flex justify-between items-baseline">
                              <div className="space-y-0.5">
                                <strong className="text-white font-mono text-xs">{ref.username}</strong>
                                <span className="text-[9px] text-zinc-500 block font-mono">TX: {ref.transactionId}</span>
                              </div>
                              <div className="text-right">
                                <strong className="text-white text-sm font-mono">${ref.amountUSD}</strong>
                                <span className="text-[10px] text-purple-400 block font-mono">+{ref.amountStones} Stones</span>
                              </div>
                            </div>

                            <p className="p-2 bg-zinc-950 rounded text-[10px] text-zinc-400 italic">
                              Reason: "{ref.reason}"
                            </p>

                            {ref.status === 'pending' && (
                              <div className="flex gap-2 pt-1">
                                <button 
                                  onClick={() => handleRefundAction(ref.id, 'approve')}
                                  className="flex-1 py-1.5 bg-purple-900 hover:bg-purple-800 text-white font-bold uppercase rounded text-[10px] cursor-pointer transition-all border border-purple-500/20"
                                >
                                  Approve & Reverse Stones
                                </button>
                                <button 
                                  onClick={() => handleRefundAction(ref.id, 'reject')}
                                  className="py-1.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded text-[10px] cursor-pointer transition-all border border-zinc-850"
                                >
                                  Reject Fraud
                                </button>
                              </div>
                            )}

                            {ref.status !== 'pending' && (
                              <div className="text-[9px] text-center italic text-zinc-500 pt-1">
                                Claim Review Resolution: <span className={`font-mono font-bold ${ref.status === 'approved' ? 'text-emerald-400' : 'text-red-400'}`}>{ref.status.toUpperCase()}</span>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>

              </motion.div>
            )}

            {/* PLATFORM CONFIGURATION SETTINGS */}
            {activeTab === 'settings' && (
              <motion.div 
                key="tab-settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* SITE CONFIG DETAILS */}
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4 lg:col-span-2">
                    <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-850 pb-2">
                      <Settings className="w-4 h-4 text-purple-400" />
                      Dynamic Feature Flags & Switches
                    </h3>

                    <div className="space-y-4 text-xs">
                      {[
                        { 
                          key: 'enableAiCopilot', 
                          title: 'Zen Co-Pilot AI Drafting Assist', 
                          desc: 'Allow authors to use server-side Gemini text expansion assistance scripts dynamically in chapter editors.' 
                        },
                        { 
                          key: 'freeCreditCampaign', 
                          title: 'Spirit Bonus Daily Campaigns', 
                          desc: 'Distribute daily +10 Spirit stones bonus credits to reading profiles upon comment milestones.' 
                        },
                        { 
                          key: 'mfaRequiredForAdmin', 
                          title: 'Enforced Two-Step Citadel Clearance', 
                          desc: 'Requires 2FA validation codes alongside passcode hashes during role authentication checks.' 
                        },
                        { 
                          key: 'globalCommentThread', 
                          title: 'Global Comments posting thread', 
                          desc: 'Enables real-time dynamic comment postings under scripture chapter segments.' 
                        }
                      ].map((item) => (
                        <div key={item.key} className="flex items-start justify-between gap-4 p-3 bg-zinc-950/40 border border-zinc-900 rounded-lg">
                          <div className="space-y-0.5">
                            <strong className="text-white font-mono block">{item.title}</strong>
                            <p className="text-[10px] text-[var(--text-muted)]">{item.desc}</p>
                          </div>

                          <button
                            onClick={() => {
                              const nextVal = !((platformConfig as any)[item.key]);
                              setPlatformConfig(prev => ({ ...prev, [item.key]: nextVal }));
                              onTriggerToast(nextVal ? 'success' : 'warning', 'Citadel Configuration Shift', `Feature "${item.title}" toggled to ${nextVal ? 'ENABLED' : 'DISABLED'}`);
                              addAuditEntry({ actionType: 'settings_change', description: `Toggled feature flag "${item.title}" to ${nextVal}` });
                            }}
                            className={`w-12 h-6 rounded-full transition-all cursor-pointer relative shrink-0 ${
                              (platformConfig as any)[item.key] ? 'bg-purple-600' : 'bg-zinc-800'
                            }`}
                          >
                            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                              (platformConfig as any)[item.key] ? 'right-1' : 'left-1'
                            }`}></span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ANNOUNCEMENT PUBLISHER */}
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                    <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-850 pb-2">
                      <Volume2 className="w-4 h-4 text-amber-400" />
                      Inscribe Live System Notice
                    </h3>

                    <form onSubmit={handlePostAnnouncement} className="space-y-3 text-xs">
                      <div className="space-y-1">
                        <label className="text-[9px] text-zinc-400 block font-mono">ANNOUNCEMENT BANNER TEXT</label>
                        <textarea 
                          rows={3}
                          placeholder="Type notice to scroll across all reader frame profiles..."
                          value={tempAnnouncement}
                          onChange={(e) => setTempAnnouncement(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 text-white rounded focus:outline-none"
                        ></textarea>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] text-zinc-400 block font-mono">SEVERITY LEVEL</label>
                        <div className="grid grid-cols-3 gap-1.5 bg-zinc-950 p-0.5 border border-zinc-850 rounded">
                          {(['info', 'warning', 'maintenance'] as const).map((sev) => (
                            <button
                              key={sev}
                              type="button"
                              onClick={() => setTempSeverity(sev)}
                              className={`py-1 text-[9px] font-bold uppercase rounded cursor-pointer transition-all ${
                                tempSeverity === sev 
                                  ? 'bg-purple-900/60 text-white' 
                                  : 'text-zinc-500 hover:text-white'
                              }`}
                            >
                              {sev}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase rounded text-[10px] cursor-pointer transition-all text-center block"
                      >
                        Inscribe & Broadcast Notice
                      </button>
                    </form>
                  </div>

                </div>
              </motion.div>
            )}

            {/* AUDIT LOGS LEDGER TAB */}
            {activeTab === 'audit_logs' && (
              <motion.div 
                key="tab-audits"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                
                {/* HEAD DETAILS */}
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <strong className="text-xs text-white block uppercase font-mono">Secure Immutable Log Stream</strong>
                    <p className="text-[10px] text-[var(--text-muted)]">Real-time ledger recording executive hand changes, clearance elevates, and financial releases.</p>
                  </div>
                  <span className="text-[9px] text-emerald-400 font-mono font-bold animate-pulse">● Live Audit Link</span>
                </div>

                {/* LOGS TABLE LIST */}
                <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl divide-y divide-zinc-900">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="p-4 flex items-start justify-between gap-6 hover:bg-zinc-900/10 transition-all text-xs">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-white font-mono font-bold">{log.actor}</span>
                          <span className="text-zinc-500 font-mono">({log.actorRole})</span>
                          <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full"></span>
                          <span className="text-[10px] px-1.5 bg-zinc-900 border border-zinc-850 text-zinc-400 rounded font-mono uppercase">
                            {log.actionType.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-zinc-300 font-mono">{log.description}</p>
                      </div>

                      <div className="text-right space-y-1 font-mono shrink-0">
                        <span className="text-[10px] text-zinc-500 block">
                          {log.timestamp.toLocaleTimeString()}
                        </span>
                        <span className="text-[9px] text-zinc-500 block">IP: {log.ipAddress}</span>
                        <span className={`px-1 rounded text-[8px] font-bold ${
                          log.status === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {log.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            )}

          </AnimatePresence>

          {/* ==========================================
              MODAL POPUP: SENSITIVE CLEARANCE VERIFIER
              ========================================== */}
          <AnimatePresence>
            {sensitiveAction && (
              <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-zinc-950 border border-red-900/40 p-6 rounded-2xl max-w-md w-full space-y-5 shadow-2xl relative"
                >
                  <div className="absolute top-0 right-0 bg-red-500/10 text-red-400 px-3 py-1 rounded-bl text-[9px] font-mono font-bold border-l border-b border-red-900/20">
                    SENSITIVE HAND
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-red-400">
                      <AlertTriangle className="w-5 h-5" />
                      <h4 className="font-display font-black text-xs uppercase tracking-wider">{sensitiveAction.title}</h4>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {sensitiveAction.description}
                    </p>
                  </div>

                  <div className="space-y-3 text-xs bg-zinc-900/40 p-3 rounded-lg border border-zinc-900">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block uppercase">INSCRIBE OVERLORD PASSCODE TO SEAL</span>
                    <input 
                      type="password"
                      placeholder="••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-center text-white tracking-widest font-mono"
                    />
                    <span className="text-[8px] text-zinc-500 block">Default passcode is <strong className="text-purple-400 font-mono">9999</strong> for developer inspection.</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-bold uppercase">
                    <button 
                      onClick={handleExecuteSensitiveAction}
                      className="py-2 bg-red-600 hover:bg-red-500 text-white rounded transition-all cursor-pointer text-center block"
                    >
                      Authorize Action
                    </button>
                    <button 
                      onClick={() => {
                        setSensitiveAction(null);
                        setConfirmPassword('');
                        onTriggerToast('info', 'Action Revoked', 'Clearance action suspended.');
                      }}
                      className="py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-850 rounded transition-all cursor-pointer text-center block"
                    >
                      Abort Hand
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}

    </div>
  );
}
