import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Trash2, Edit, CheckCircle, Calendar, ChevronRight, TrendingUp, Star, 
  MessageSquare, Check, Activity, ShieldAlert, BookMarked, Award, Eye, Layers, 
  Settings, ChevronDown, CheckSquare, ArrowUp, ArrowDown, Shield, ChevronLeft, 
  Save, RefreshCw, Lock, Upload, X, Info, Globe, Sliders, Copy, Crop, FileImage, 
  AlertTriangle, Flame, Target, BookOpen, Sparkles, Feather
} from 'lucide-react';

export interface NovelItem {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  category: string; // Primary Genre
  rating: number;
  wordCount: string;
  chaptersCount: number;
  views: string;
  uniqueReaders?: string;
  followers?: number;
  bookmarks?: number;
  commentsCount?: number;
  readingProgressAvg?: string;
  conversionRate?: string;
  synopsis: string;
  description?: string;
  coverImage: string; // CSS class or gradient string
  coverFile?: string; // Custom Base64 or mock URL
  tags: string[];
  tier: 'Legendary' | 'Epic' | 'Rare' | 'Common';
  status: 'Published' | 'Draft' | 'Scheduled' | 'Archived' | 'Paused' | 'Completed';
  visibility: 'Public' | 'Unlisted' | 'Private';
  matureContent?: boolean;
  targetAudience?: string;
  contentRating?: string;
  seriesName?: string;
  language: string;
  translationStatus?: string;
  regionRestrictions?: string[];
  warningLabels?: string[];
  sequelHooks?: string;
  relatedNovels?: string;
  readersCount: number;
}

export interface ChapterItem {
  id: string;
  novelId: string;
  number: number;
  title: string;
  content: string;
  status: 'Published' | 'Draft' | 'Scheduled' | 'Archived';
  scheduledTime?: string;
  wordCount: number;
  publishDate?: string;
}

interface AuthorNovelManagementProps {
  novels: NovelItem[];
  setNovels: React.Dispatch<React.SetStateAction<NovelItem[]>>;
  chapters: ChapterItem[];
  setChapters: React.Dispatch<React.SetStateAction<ChapterItem[]>>;
  selectedNovelId: string;
  setSelectedNovelId: (id: string) => void;
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
  onLoadChapterInEditor: (chapter: ChapterItem) => void;
}

export default function AuthorNovelManagement({
  novels,
  setNovels,
  chapters,
  setChapters,
  selectedNovelId,
  setSelectedNovelId,
  onTriggerToast,
  onLoadChapterInEditor
}: AuthorNovelManagementProps) {
  // Screen/State toggles
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [managementMode, setManagementMode] = useState<'list' | 'detail'>('list');
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'chapters' | 'analytics' | 'publishing'>('profile');

  // Novel Creation Form state
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formSynopsis, setFormSynopsis] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formGenre, setFormGenre] = useState('Xianxia');
  const [formTier, setFormTier] = useState<'Legendary' | 'Epic' | 'Rare' | 'Common'>('Epic');
  const [formTags, setFormTags] = useState<string[]>(['Alchemy', 'Reincarnation']);
  const [tagInput, setTagInput] = useState('');
  const [formLanguage, setFormLanguage] = useState('Eastern Original');
  const [formStatus, setFormStatus] = useState<NovelItem['status']>('Draft');
  const [formVisibility, setFormVisibility] = useState<NovelItem['visibility']>('Private');
  const [formTargetAudience, setFormTargetAudience] = useState('Teens');
  const [formContentRating, setFormContentRating] = useState('PG-13');
  const [formMatureContent, setFormMatureContent] = useState(false);
  const [formSeriesName, setFormSeriesName] = useState('');
  const [formCoverType, setFormCoverType] = useState<'gradient' | 'upload'>('gradient');
  const [formCoverGradient, setFormCoverGradient] = useState('bg-gradient-to-br from-purple-950 via-slate-900 to-amber-950');
  const [formCoverFile, setFormCoverFile] = useState<string | null>(null);
  
  // Validation errors
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  
  // Autosave Status
  const [creationAutosaveTime, setCreationAutosaveTime] = useState<string | null>(null);
  const [isAutosaving, setIsAutosaving] = useState(false);

  // Crop simulator state
  const [showCropModal, setShowCropModal] = useState(false);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropPosition, setCropPosition] = useState<'center' | 'top' | 'bottom'>('center');
  const [tempUploadedCover, setTempUploadedCover] = useState<string | null>(null);

  // Warn labels and region restricts
  const [formWarnings, setFormWarnings] = useState<string[]>([]);
  const [formRegions, setFormRegions] = useState<string[]>([]);
  const [formSequelHooks, setFormSequelHooks] = useState('');
  const [formRelatedNovels, setFormRelatedNovels] = useState('');

  // Chapter Modal / Scheduling Form state
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [schedulingChapterId, setSchedulingChapterId] = useState<string | null>(null);
  const [scheduleDateTime, setScheduleDateTime] = useState('2026-07-16 12:00 UTC');

  // Novel profile management edit state (mirrors Creation state for the selected novel)
  const [editTitle, setEditTitle] = useState('');
  const [editSubtitle, setEditSubtitle] = useState('');
  const [editSynopsis, setEditSynopsis] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editGenre, setEditGenre] = useState('');
  const [editTier, setEditTier] = useState<NovelItem['tier']>('Epic');
  const [editTags, setEditTags] = useState<string[]>([]);
  const [editTagInput, setEditTagInput] = useState('');
  const [editLanguage, setEditLanguage] = useState('');
  const [editSeriesName, setEditSeriesName] = useState('');
  const [editTargetAudience, setEditTargetAudience] = useState('Teens');
  const [editContentRating, setEditContentRating] = useState('PG-13');
  const [editMatureContent, setEditMatureContent] = useState(false);
  const [editCoverType, setEditCoverType] = useState<'gradient' | 'upload'>('gradient');
  const [editCoverGradient, setEditCoverGradient] = useState('');
  const [editCoverFile, setEditCoverFile] = useState<string | null>(null);
  const [editWarnings, setEditWarnings] = useState<string[]>([]);
  const [editRegions, setEditRegions] = useState<string[]>([]);
  const [editSequelHooks, setEditSequelHooks] = useState('');
  const [editRelatedNovels, setEditRelatedNovels] = useState('');
  const [editTranslationStatus, setEditTranslationStatus] = useState('Eastern Original');

  // Load selected novel into the detail states when selecting
  const activeNovel = useMemo(() => {
    return novels.find(n => n.id === selectedNovelId) || novels[0];
  }, [novels, selectedNovelId]);

  const activeNovelChapters = useMemo(() => {
    if (!activeNovel) return [];
    return chapters
      .filter(c => c.novelId === activeNovel.id)
      .sort((a, b) => a.number - b.number);
  }, [chapters, activeNovel]);

  // Load novel data into form fields for editing
  useEffect(() => {
    if (activeNovel) {
      setEditTitle(activeNovel.title);
      setEditSubtitle(activeNovel.subtitle || '');
      setEditSynopsis(activeNovel.synopsis);
      setEditDescription(activeNovel.description || '');
      setEditGenre(activeNovel.category);
      setEditTier(activeNovel.tier);
      setEditTags(activeNovel.tags || []);
      setEditLanguage(activeNovel.language || 'Eastern Original');
      setEditSeriesName(activeNovel.seriesName || '');
      setEditTargetAudience(activeNovel.targetAudience || 'Teens');
      setEditContentRating(activeNovel.contentRating || 'PG-13');
      setEditMatureContent(activeNovel.matureContent || false);
      setEditCoverGradient(activeNovel.coverImage);
      setEditCoverFile(activeNovel.coverFile || null);
      setEditCoverType(activeNovel.coverFile ? 'upload' : 'gradient');
      setEditWarnings(activeNovel.warningLabels || []);
      setEditRegions(activeNovel.regionRestrictions || []);
      setEditSequelHooks(activeNovel.sequelHooks || '');
      setEditRelatedNovels(activeNovel.relatedNovels || '');
      setEditTranslationStatus(activeNovel.translationStatus || 'Original scripture');
    }
  }, [activeNovel]);

  // Draft Creation Autosave simulation
  useEffect(() => {
    if (showCreateForm && (formTitle || formSynopsis)) {
      setIsAutosaving(true);
      const timer = setTimeout(() => {
        setIsAutosaving(false);
        const d = new Date();
        const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setCreationAutosaveTime(timeStr);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [formTitle, formSubtitle, formSynopsis, formDescription, formGenre, formTier, formTags, formLanguage, formVisibility, formMatureContent, showCreateForm]);

  // Create Novel Validator
  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formTitle.trim()) {
      errors.title = 'Sacred Title cannot be blank in the void.';
    } else if (formTitle.length < 3) {
      errors.title = 'Title must be at least 3 runes long.';
    }
    
    if (!formSynopsis.trim()) {
      errors.synopsis = 'A synopsis is required to awaken reader consciousness.';
    } else if (formSynopsis.length < 20) {
      errors.synopsis = 'Write at least 20 runes of deep lore context.';
    }

    if (!formLanguage.trim()) {
      errors.language = 'Language classification is required.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit Forge Novel
  const handleCreateNovelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      onTriggerToast('error', 'Casting Interrupted', 'Correct errors in your runic metadata first.');
      return;
    }

    const newNovelId = `nov-${Date.now()}`;
    const newlyForged: NovelItem = {
      id: newNovelId,
      title: formTitle,
      subtitle: formSubtitle,
      author: activeNovel?.author || 'Grandmaster Void',
      category: formGenre,
      rating: 5.0,
      wordCount: '0',
      chaptersCount: 0,
      views: '0',
      uniqueReaders: '0',
      followers: 0,
      bookmarks: 0,
      commentsCount: 0,
      readingProgressAvg: '100%',
      conversionRate: '0%',
      synopsis: formSynopsis,
      description: formDescription,
      coverImage: formCoverGradient,
      coverFile: formCoverFile || undefined,
      tags: formTags,
      tier: formTier,
      status: formStatus,
      visibility: formVisibility,
      matureContent: formMatureContent,
      targetAudience: formTargetAudience,
      contentRating: formContentRating,
      seriesName: formSeriesName || undefined,
      language: formLanguage,
      translationStatus: 'Original text',
      regionRestrictions: formRegions,
      warningLabels: formWarnings,
      sequelHooks: formSequelHooks || undefined,
      relatedNovels: formRelatedNovels || undefined,
      readersCount: 0
    };

    setNovels(prev => [newlyForged, ...prev]);
    setSelectedNovelId(newNovelId);
    
    // Reset Form
    setFormTitle('');
    setFormSubtitle('');
    setFormSynopsis('');
    setFormDescription('');
    setFormGenre('Xianxia');
    setFormTier('Epic');
    setFormTags(['Alchemy', 'Reincarnation']);
    setFormLanguage('Eastern Original');
    setFormStatus('Draft');
    setFormVisibility('Private');
    setFormTargetAudience('Teens');
    setFormContentRating('PG-13');
    setFormMatureContent(false);
    setFormSeriesName('');
    setFormCoverFile(null);
    setFormWarnings([]);
    setFormRegions([]);
    setFormSequelHooks('');
    setFormRelatedNovels('');
    
    setShowCreateForm(false);
    setManagementMode('detail');
    setActiveSubTab('profile');
    
    onTriggerToast('gold', 'Scripture Scroll Manifested', `"${newlyForged.title}" successfully bound into the Celestial Scribe Archives.`);
  };

  // Save/Update Edited Metadata
  const handleUpdateMetadata = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim()) {
      onTriggerToast('error', 'Sealing Failed', 'Scripture Title cannot be blank.');
      return;
    }

    setNovels(prev => prev.map(n => {
      if (n.id === selectedNovelId) {
        return {
          ...n,
          title: editTitle,
          subtitle: editSubtitle,
          synopsis: editSynopsis,
          description: editDescription,
          category: editGenre,
          tier: editTier,
          tags: editTags,
          language: editLanguage,
          seriesName: editSeriesName || undefined,
          targetAudience: editTargetAudience,
          contentRating: editContentRating,
          matureContent: editMatureContent,
          coverImage: editCoverGradient,
          coverFile: editCoverFile || undefined,
          warningLabels: editWarnings,
          regionRestrictions: editRegions,
          sequelHooks: editSequelHooks || undefined,
          relatedNovels: editRelatedNovels || undefined,
          translationStatus: editTranslationStatus
        };
      }
      return n;
    }));

    onTriggerToast('success', 'Runic Metaphysics Re-Sealed', 'Spiritual coordinates and scripture profiles updated correctly.');
  };

  // Chapter Operations: Click-based Sequencing
  const moveChapter = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === activeNovelChapters.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const currentCh = activeNovelChapters[index];
    const swapCh = activeNovelChapters[targetIndex];

    const updatedChapters = chapters.map(ch => {
      if (ch.id === currentCh.id) return { ...ch, number: swapCh.number };
      if (ch.id === swapCh.id) return { ...ch, number: currentCh.number };
      return ch;
    });

    setChapters(updatedChapters.sort((a, b) => a.number - b.number));
    onTriggerToast('success', 'Scroll Ordering Repositioned', 'Chapter sequence successfully shifted in the cosmic continuum.');
  };

  // Delete Chapter
  const handleDeleteChapter = (chId: string, chTitle: string) => {
    if (confirm(`Are you sure you wish to banish "${chTitle}" to the dimensional rift?`)) {
      setChapters(prev => prev.filter(c => c.id !== chId));
      onTriggerToast('warning', 'Scroll Banished', `"${chTitle}" dissolved into cosmic stardust.`);
    }
  };

  // Duplicate Chapter
  const handleDuplicateChapter = (ch: ChapterItem) => {
    const nextNum = activeNovelChapters.length + 1;
    const duplicated: ChapterItem = {
      ...ch,
      id: `ch-${Date.now()}`,
      number: nextNum,
      title: `${ch.title} (Copy)`,
      status: 'Draft',
      publishDate: undefined,
      scheduledTime: undefined
    };

    setChapters(prev => [...prev, duplicated]);
    onTriggerToast('success', 'Scroll Duplicated', `Created carbon copy: "${duplicated.title}".`);
  };

  // Scheduling release
  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedulingChapterId) return;

    setChapters(prev => prev.map(ch => {
      if (ch.id === schedulingChapterId) {
        return {
          ...ch,
          status: 'Scheduled',
          scheduledTime: scheduleDateTime,
          publishDate: scheduleDateTime
        };
      }
      return ch;
    }));

    setShowScheduleModal(false);
    onTriggerToast('gold', 'Chronicle Scheduled', `Chapter release locked for "${scheduleDateTime}".`);
  };

  // Add tag chips helper
  const addTag = (isEdit: boolean) => {
    const input = isEdit ? editTagInput : tagInput;
    const tags = isEdit ? editTags : formTags;
    if (input.trim() && !tags.includes(input.trim())) {
      if (isEdit) {
        setEditTags([...tags, input.trim()]);
        setEditTagInput('');
      } else {
        setFormTags([...tags, input.trim()]);
        setTagInput('');
      }
    }
  };

  // Remove tag chip helper
  const removeTag = (tagToRemove: string, isEdit: boolean) => {
    if (isEdit) {
      setEditTags(editTags.filter(t => t !== tagToRemove));
    } else {
      setFormTags(formTags.filter(t => t !== tagToRemove));
    }
  };

  // Crop simulator trigger
  const handleMockUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      onTriggerToast('error', 'Sect Barrier Blown', 'File exceeds the 2MB dimensional limit.');
      return;
    }
    // Validate type
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      onTriggerToast('error', 'Mortal Element Detected', 'Only JPG and PNG artifacts can be bound.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setTempUploadedCover(reader.result as string);
      setShowCropModal(true);
    };
    reader.readAsDataURL(file);
  };

  const applyCrop = () => {
    // Save image with simulated cropping settings
    if (managementMode === 'detail') {
      setEditCoverFile(tempUploadedCover);
      setEditCoverType('upload');
    } else {
      setFormCoverFile(tempUploadedCover);
      setFormCoverType('upload');
    }
    setShowCropModal(false);
    onTriggerToast('success', 'Cover Aspect Formed', `Cover cropped successfully to 2:3 ratio (Zoom: ${cropZoom}x, Alignment: ${cropPosition}).`);
  };

  // Warning & Region restricts selection helpers
  const toggleWarning = (warn: string, isEdit: boolean) => {
    const warnings = isEdit ? editWarnings : formWarnings;
    if (warnings.includes(warn)) {
      if (isEdit) setEditWarnings(warnings.filter(w => w !== warn));
      else setFormWarnings(formWarnings.filter(w => w !== warn));
    } else {
      if (isEdit) setEditWarnings([...warnings, warn]);
      else setFormWarnings([...formWarnings, warn]);
    }
  };

  const toggleRegion = (reg: string, isEdit: boolean) => {
    const regions = isEdit ? editRegions : formRegions;
    if (regions.includes(reg)) {
      if (isEdit) setEditRegions(regions.filter(r => r !== reg));
      else setFormRegions(formRegions.filter(r => r !== reg));
    } else {
      if (isEdit) setEditRegions([...regions, reg]);
      else setFormRegions([...formRegions, reg]);
    }
  };

  // Direct Publish Action helper
  const handlePublishNow = () => {
    setNovels(prev => prev.map(n => {
      if (n.id === selectedNovelId) {
        return { ...n, status: 'Published', visibility: 'Public' };
      }
      return n;
    }));
    onTriggerToast('gold', 'Scripture Transmitted', `"${activeNovel.title}" is now broadcasting to all readers in the multiverse!`);
  };

  const handleSetDraft = () => {
    setNovels(prev => prev.map(n => {
      if (n.id === selectedNovelId) {
        return { ...n, status: 'Draft', visibility: 'Private' };
      }
      return n;
    }));
    onTriggerToast('info', 'Scripture Recalled', `"${activeNovel.title}" returned to sealed draft vaults.`);
  };

  const handleArchiveNovel = () => {
    setNovels(prev => prev.map(n => {
      if (n.id === selectedNovelId) {
        return { ...n, status: 'Archived', visibility: 'Private' };
      }
      return n;
    }));
    onTriggerToast('warning', 'Scripture Locked in Stasis', `"${activeNovel.title}" has been safely archived away.`);
  };

  const handleRestoreNovel = () => {
    setNovels(prev => prev.map(n => {
      if (n.id === selectedNovelId) {
        return { ...n, status: 'Draft', visibility: 'Private' };
      }
      return n;
    }));
    onTriggerToast('success', 'Scripture Restored', `"${activeNovel.title}" is unsealed and editable as a draft once more.`);
  };

  return (
    <div className="space-y-8" id="novel-management-hub">
      <AnimatePresence mode="wait">
        
        {/* ==============================================
            A. LIST VIEW OF ALL SCROLLS
            ============================================== */}
        {managementMode === 'list' && !showCreateForm && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-display font-black text-lg tracking-tight text-[var(--accent-gold)] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[var(--accent-purple)]" />
                  Celestial Scripture Vault
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">Organize, manage, publish, and audit your forged novel IP manuscripts.</p>
              </div>

              <button 
                onClick={() => setShowCreateForm(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-purple-800 to-amber-600 hover:from-purple-700 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md transition-all duration-300 hover:scale-[1.02]"
              >
                <Plus className="w-4 h-4" />
                Forge New Scripture
              </button>
            </div>

            {/* Empty State Onboarding if 0 novels */}
            {novels.length === 0 ? (
              <div className="border border-dashed border-purple-500/20 rounded-2xl p-12 text-center bg-zinc-950/40 space-y-6">
                <div className="w-20 h-20 rounded-full bg-purple-500/10 text-[var(--accent-purple)] flex items-center justify-center mx-auto border border-purple-500/20">
                  <BookOpen className="w-10 h-10 animate-pulse text-[var(--accent-gold)]" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-black text-base text-[var(--text-primary)]">Your Scribe Vault is Dormant</h4>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                    You have not bound your signature soul to any scripture scrolls. Awaken your dantian and create your first masterpiece to connect with millions of readers.
                  </p>
                </div>

                <div className="max-w-md mx-auto bg-zinc-900/50 p-5 rounded-xl border border-zinc-800 text-left space-y-3 text-xs">
                  <p className="font-bold text-[var(--accent-gold)] uppercase text-[10px] tracking-wider font-mono flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent-purple)]" />
                    Onboarding Guidance:
                  </p>
                  <div className="space-y-2.5 text-[11px] text-[var(--text-secondary)]">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>Input an epic **Title, primary category (Xianxia, Wuxia, Sci-Fi Cultivation)** and a gripping reader synopsis.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>Establish a tailored **Maturity Rating** and warning tags to safeguard mortal audiences.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>Design or upload a **2:3 aspect-ratio cover art** directly into the crop-tempering tool.</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setShowCreateForm(true)}
                  className="px-6 py-3 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-display font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer inline-flex items-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <Plus className="w-4 h-4" />
                  Forge Your First scripture
                </button>
              </div>
            ) : (
              
              /* NOVELS LIST GRID */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {novels.map((novel) => {
                  const isSelected = selectedNovelId === novel.id;
                  const novelChapters = chapters.filter(c => c.novelId === novel.id);
                  const totalWordCount = novelChapters.reduce((sum, ch) => sum + ch.wordCount, 0);

                  return (
                    <div 
                      key={novel.id}
                      className={`p-5 bg-zinc-900/50 hover:bg-zinc-900/80 border rounded-2xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between ${
                        isSelected ? 'border-[var(--accent-purple)]/60 ring-1 ring-[var(--accent-purple)]/30' : 'border-zinc-800/80'
                      }`}
                    >
                      {/* Aura Tier Glow in card margins */}
                      <div className={`absolute top-0 right-0 w-24 h-24 bg-radial-gradient opacity-10 rounded-full blur-xl pointer-events-none ${
                        novel.tier === 'Legendary' ? 'from-amber-500' :
                        novel.tier === 'Epic' ? 'from-purple-500' :
                        novel.tier === 'Rare' ? 'from-blue-500' : 'from-zinc-500'
                      }`}></div>

                      <div className="flex gap-4 items-start">
                        {/* Cover image thumbnail */}
                        <div className="relative w-20 h-28 rounded-xl overflow-hidden border border-zinc-800 shadow-md flex-shrink-0 group-hover:scale-[1.02] transition-transform">
                          {novel.coverFile ? (
                            <img src={novel.coverFile} alt={novel.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <div className={`w-full h-full ${novel.coverImage} flex flex-col justify-between p-2 text-[8px] text-white/80 font-mono`}>
                              <span className="font-display font-black leading-tight line-clamp-3">{novel.title}</span>
                              <span className="text-[6px] tracking-wide text-[var(--accent-gold)] uppercase truncate">By {novel.author}</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                          
                          {/* Maturity Rating */}
                          {novel.matureContent && (
                            <span className="absolute top-1 right-1 px-1 py-0.5 bg-red-600/90 text-[6px] font-black font-mono rounded text-white tracking-widest uppercase">18+</span>
                          )}
                        </div>

                        {/* Metadata Details */}
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2 py-0.5 bg-zinc-800 text-[9px] font-mono font-bold rounded-md text-[var(--text-secondary)]">
                              {novel.category}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black font-mono tracking-widest uppercase ${
                                novel.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                novel.status === 'Draft' ? 'bg-zinc-800 text-zinc-400' :
                                novel.status === 'Scheduled' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                                novel.status === 'Completed' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                                'bg-zinc-800/40 text-zinc-500'
                              }`}>
                                {novel.status}
                              </span>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-display font-black text-sm text-zinc-100 group-hover:text-[var(--accent-gold)] transition-colors leading-snug truncate">
                              {novel.title}
                            </h4>
                            {novel.subtitle && (
                              <p className="text-[10px] text-[var(--text-muted)] italic truncate">{novel.subtitle}</p>
                            )}
                          </div>

                          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">{novel.synopsis}</p>
                        </div>
                      </div>

                      {/* Stat summary Strip & Actions */}
                      <div className="pt-4 mt-4 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-4">
                        <div className="grid grid-cols-3 gap-x-4 gap-y-1 text-[10px] font-mono text-[var(--text-muted)]">
                          <span>Chs: <strong className="text-zinc-200">{novelChapters.length}</strong></span>
                          <span>Words: <strong className="text-zinc-200">{(totalWordCount > 0 ? `${(totalWordCount/1000).toFixed(1)}k` : novel.wordCount)}</strong></span>
                          <span>Rating: <strong className="text-[var(--accent-gold)]">★ {novel.rating.toFixed(1)}</strong></span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => {
                              setSelectedNovelId(novel.id);
                              setManagementMode('detail');
                              setActiveSubTab('profile');
                              onTriggerToast('info', 'Scripture Portal Loaded', `Entering management sanctuary for "${novel.title}".`);
                            }}
                            className="px-3.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-primary)] border border-zinc-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <Sliders className="w-3.5 h-3.5" />
                            Manage
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* ==============================================
            B. CREATION FORM (FORGING AN EPIC NOVEL)
            ============================================== */}
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 max-w-4xl mx-auto"
          >
            {/* Form Title & Back */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowCreateForm(false)}
                  className="p-1.5 hover:bg-zinc-800 rounded-lg text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div>
                  <h3 className="font-display font-black text-lg text-[var(--accent-gold)] flex items-center gap-1.5 leading-none">
                    <Feather className="w-5 h-5 text-[var(--accent-purple)]" />
                    Forge Sacred Scripture Chronicle
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">Configure physical and spiritual boundaries to seal your universe.</p>
                </div>
              </div>

              {/* Autosave status indicator */}
              <div className="text-[10px] font-mono text-[var(--text-muted)] flex items-center gap-1.5 bg-zinc-950/40 px-3 py-1.5 rounded-xl border border-zinc-800">
                {isAutosaving ? (
                  <span className="text-amber-500 animate-pulse flex items-center gap-1">
                    <RefreshCw className="w-3 animate-spin" /> Sealing draft...
                  </span>
                ) : creationAutosaveTime ? (
                  <span className="text-emerald-500 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Autosaved {creationAutosaveTime}
                  </span>
                ) : (
                  <span>Awaiting cosmic ink</span>
                )}
              </div>
            </div>

            <form onSubmit={handleCreateNovelSubmit} className="space-y-6 text-xs">
              
              {/* Grid 1: Basic Identifiers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Side: General metadata */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--accent-gold)] block font-bold tracking-wider">Sacred Title *</label>
                    <input 
                      type="text" 
                      value={formTitle}
                      onChange={e => setFormTitle(e.target.value)}
                      placeholder="e.g., Sovereignty of the Nine Heavens"
                      className={`w-full bg-zinc-950/60 border rounded-xl p-3 text-[var(--text-primary)] focus:border-[var(--accent-purple)]/60 focus:ring-1 focus:ring-[var(--accent-purple)]/20 ${formErrors.title ? 'border-red-500/50' : 'border-zinc-800'}`}
                    />
                    {formErrors.title && <p className="text-[10px] text-red-400 font-mono mt-1">{formErrors.title}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Chronicle Subtitle</label>
                    <input 
                      type="text" 
                      value={formSubtitle}
                      onChange={e => setFormSubtitle(e.target.value)}
                      placeholder="e.g., Shattering the Seals of Mortality"
                      className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] focus:border-[var(--accent-purple)]/60"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Primary Genre *</label>
                      <select 
                        value={formGenre} 
                        onChange={e => setFormGenre(e.target.value)}
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] cursor-pointer"
                      >
                        <option value="Xianxia">Xianxia (Immortal Cultivation)</option>
                        <option value="Xuanhuan">Xuanhuan (Eastern Fantasy)</option>
                        <option value="Wuxia">Wuxia (Martial Heroes)</option>
                        <option value="Kingdom Building">Kingdom Building</option>
                        <option value="Sci-Fi Cultivation">Sci-Fi Cultivation</option>
                        <option value="Epic Fantasy">Epic Fantasy</option>
                        <option value="Dark Fantasy">Dark Fantasy</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Divine Scribe Tier</label>
                      <select 
                        value={formTier} 
                        onChange={e => setFormTier(e.target.value as any)}
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] cursor-pointer"
                      >
                        <option value="Legendary">Legendary (Golden Aura)</option>
                        <option value="Epic">Epic (Purple Aura)</option>
                        <option value="Rare">Rare (Silver Aura)</option>
                        <option value="Common">Common (Bronze Aura)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Original Scripture Language *</label>
                      <input 
                        type="text" 
                        value={formLanguage}
                        onChange={e => setFormLanguage(e.target.value)}
                        placeholder="Eastern Original"
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Series/Sect Lineage Part</label>
                      <input 
                        type="text" 
                        value={formSeriesName}
                        onChange={e => setFormSeriesName(e.target.value)}
                        placeholder="e.g., Mount Kunlun Saga"
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Interactive Runes (Tags)</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={tagInput}
                        onChange={e => setTagInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag(false))}
                        placeholder="Type and press Enter (e.g. System, Fast MC)"
                        className="flex-1 bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                      />
                      <button 
                        type="button" 
                        onClick={() => addTag(false)}
                        className="px-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-bold rounded-xl"
                      >
                        Add
                      </button>
                    </div>

                    {/* Tags Container */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {formTags.map(t => (
                        <span key={t} className="px-2.5 py-1 bg-purple-950/40 border border-purple-500/20 rounded-lg text-[10px] text-purple-300 flex items-center gap-1 font-mono">
                          {t}
                          <button type="button" onClick={() => removeTag(t, false)} className="hover:text-red-400">
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Media, Cover crop simulator, Visibility, Warning Labels */}
                <div className="space-y-4">
                  
                  {/* Cover crop and preview section */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-[var(--accent-gold)] block font-bold tracking-wider">Scroll Cover Artifact</label>
                    <div className="p-4 bg-zinc-950/40 border border-zinc-800 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
                      
                      {/* Interactive Cover Preview Panel */}
                      <div className="relative w-24 h-36 rounded-xl overflow-hidden border border-zinc-800 flex-shrink-0 shadow-lg bg-zinc-900 group">
                        {formCoverFile ? (
                          <img src={formCoverFile} alt="Cover Preview" className="w-full h-full object-cover" />
                        ) : (
                          <div className={`w-full h-full ${formCoverGradient} p-2 flex flex-col justify-between font-mono text-[6px] text-white/70`}>
                            <span className="font-display font-black leading-tight truncate">{formTitle || 'No Title Yet'}</span>
                            <span className="text-[5px] text-[var(--accent-gold)]">Mortal Core Draft</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                          <Crop className="w-6 h-6 text-[var(--accent-gold)]" />
                        </div>
                      </div>

                      {/* Cover upload parameters */}
                      <div className="flex-1 space-y-2 text-left w-full">
                        <span className="text-[10px] text-[var(--text-secondary)] block">Bind cover image (PNG, JPG. Max 2MB). Ideal proportion: 2:3 ratio.</span>
                        
                        <div className="flex flex-col sm:flex-row gap-2">
                          <label className="px-4 py-2 bg-purple-500/10 hover:bg-purple-500/25 text-purple-300 border border-purple-500/20 rounded-xl font-bold cursor-pointer text-center text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 flex-1">
                            <Upload className="w-3.5 h-3.5" />
                            Upload Cover
                            <input 
                              type="file" 
                              accept="image/png, image/jpeg" 
                              onChange={e => handleMockUpload(e, false)} 
                              className="hidden" 
                            />
                          </label>

                          {formCoverFile && (
                            <button 
                              type="button" 
                              onClick={() => setFormCoverFile(null)}
                              className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-colors"
                              title="Remove cover artifact"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        {/* Presets if no cover uploaded */}
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase font-mono text-[var(--text-muted)] block">Aura gradient preset background</span>
                          <div className="flex gap-2.5">
                            {[
                              'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
                              'bg-gradient-to-br from-amber-950 via-amber-900 to-stone-900',
                              'bg-gradient-to-br from-indigo-950 via-slate-800 to-violet-950',
                              'bg-gradient-to-br from-slate-950 via-zinc-900 to-indigo-950'
                            ].map((grad, i) => (
                              <button 
                                key={i}
                                type="button"
                                onClick={() => {
                                  setFormCoverGradient(grad);
                                  setFormCoverFile(null);
                                  setFormCoverType('gradient');
                                }}
                                className={`w-6 h-6 rounded-md border ${grad} ${formCoverGradient === grad && !formCoverFile ? 'border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/50' : 'border-white/10'}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Warning Labels Selection */}
                  <div className="space-y-2.5">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block font-bold">Mortal Warning labels (Triggers)</label>
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-[var(--text-secondary)]">
                      {['Violence', 'Gore/Blood', 'Profanity', 'Sexual Content', 'Substance Abuse'].map(warn => {
                        const active = formWarnings.includes(warn);
                        return (
                          <button 
                            key={warn}
                            type="button"
                            onClick={() => toggleWarning(warn, false)}
                            className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                              active 
                                ? 'bg-purple-500/10 border-purple-500/30 text-purple-300 shadow-sm shadow-purple-500/5' 
                                : 'bg-zinc-950/40 border-zinc-800/80 hover:bg-zinc-900'
                            }`}
                          >
                            <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${active ? 'border-purple-500 bg-purple-500' : 'border-zinc-700'}`}>
                              {active && <Check className="w-2.5 h-2.5 text-white stroke-[4]" />}
                            </div>
                            {warn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid 2: Core Long Text Fields */}
              <div className="space-y-4 pt-4 border-t border-zinc-800/60">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Audience Target Demography</label>
                    <select 
                      value={formTargetAudience} 
                      onChange={e => setFormTargetAudience(e.target.value)}
                      className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] cursor-pointer"
                    >
                      <option value="All">All Realms (General Audience)</option>
                      <option value="Teens">Teens (Qi Gathering Youth)</option>
                      <option value="Young Adults">Young Adults (Ascendant Prodigies)</option>
                      <option value="Adults">Adults Only (Dao Ancestors)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Regulatory Content Rating</label>
                    <select 
                      value={formContentRating} 
                      onChange={e => setFormContentRating(e.target.value)}
                      className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] cursor-pointer"
                    >
                      <option value="G">G - Sovereign Wholesome</option>
                      <option value="PG">PG - Minor Tribulations</option>
                      <option value="PG-13">PG-13 - Earthly Conflicts</option>
                      <option value="R">R - Extreme Martial Carnage</option>
                      <option value="NC-17">NC-17 - Dao Soul Severing</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-red-950/10 border border-red-500/15 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 animate-pulse" />
                    <div>
                      <span className="font-bold text-red-400 block text-xs">Acknowledge Mature (18+) Content Filter</span>
                      <span className="text-[10px] text-zinc-400">Trigger this filter if your scripture contains excessive gore, soul-splitting, or deep emotional devastation.</span>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setFormMatureContent(!formMatureContent)}
                    className={`w-12 h-6 rounded-full p-1 transition-all duration-300 flex items-center ${formMatureContent ? 'bg-red-600 justify-end' : 'bg-zinc-800 justify-start'}`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-sm"></div>
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--accent-gold)] block font-bold tracking-wider">Immortal Scribe Synopsis (Gripping Summary) *</label>
                  <textarea 
                    value={formSynopsis} 
                    onChange={e => setFormSynopsis(e.target.value)}
                    placeholder="Lu Chen woke up with a severed meridians, finding a bronze cauldron in his dantians..."
                    rows={4}
                    className={`w-full bg-zinc-950/60 border rounded-xl p-3 text-[var(--text-primary)] resize-none ${formErrors.synopsis ? 'border-red-500/50' : 'border-zinc-800'}`}
                  />
                  {formErrors.synopsis && <p className="text-[10px] text-red-400 font-mono mt-1">{formErrors.synopsis}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Extended Universe Description & Sequel Hooks</label>
                  <textarea 
                    value={formDescription} 
                    onChange={e => setFormDescription(e.target.value)}
                    placeholder="Map out additional plot hooks, character connections, or plans for Book II here..."
                    rows={3}
                    className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] resize-none"
                  />
                </div>
              </div>

              {/* Grid 3: Publishing Restrictions & Region Blocks */}
              <div className="space-y-3 pt-4 border-t border-zinc-800/60">
                <span className="text-[10px] uppercase font-mono text-[var(--text-muted)] block font-bold">Multiverse Region Distribution Constraints (Geoblocking)</span>
                <div className="grid grid-cols-3 gap-2">
                  {['Mortal Continents', 'Heavenly Immortal Domain', 'Abyssal Demonic Realm'].map(reg => {
                    const active = formRegions.includes(reg);
                    return (
                      <button 
                        key={reg}
                        type="button"
                        onClick={() => toggleRegion(reg, false)}
                        className={`p-2 border rounded-xl transition-all text-center text-[10px] font-mono ${
                          active ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' : 'bg-zinc-950/40 border-zinc-800 hover:bg-zinc-900'
                        }`}
                      >
                        {reg}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800/60">
                <button 
                  type="button" 
                  onClick={() => setShowCreateForm(false)} 
                  className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer"
                >
                  Dissolve Form
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 bg-gradient-to-r from-purple-800 to-amber-600 hover:from-purple-700 hover:to-amber-500 text-white font-bold rounded-xl uppercase tracking-widest cursor-pointer shadow-md transition-all hover:scale-[1.02]"
                >
                  Manifest scripture
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* ==============================================
            C. MANAGEMENT DETAIL HUB (SANCTUARY HUB)
            ============================================== */}
        {managementMode === 'detail' && activeNovel && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            
            {/* 1. Header with back controls and status quick panel */}
            <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full"></div>
              
              <div className="flex gap-4 items-center">
                <button 
                  onClick={() => {
                    setManagementMode('list');
                    setCreationAutosaveTime(null);
                  }}
                  className="p-2.5 hover:bg-zinc-800 rounded-xl border border-zinc-800 text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
                  title="Return to Chronicles list"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="relative w-14 h-20 rounded-lg overflow-hidden border border-zinc-800 flex-shrink-0 shadow-md">
                  {activeNovel.coverFile ? (
                    <img src={activeNovel.coverFile} alt={activeNovel.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full ${activeNovel.coverImage} flex items-center justify-center`}>
                      <BookOpen className="w-6 h-6 text-white/40" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-purple-950/40 border border-purple-500/20 text-[9px] font-bold font-mono rounded-md uppercase tracking-wider text-purple-300">
                      {activeNovel.category} • {activeNovel.tier} Tier
                    </span>
                    <span className="text-zinc-500">•</span>
                    <span className="px-2 py-0.5 bg-zinc-800 rounded text-[9px] font-mono tracking-wider text-[var(--text-secondary)]">
                      {activeNovel.visibility}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-lg text-zinc-100 mt-1 leading-snug">
                    {activeNovel.title}
                  </h3>
                  {activeNovel.subtitle && (
                    <p className="text-xs text-[var(--text-muted)] italic">{activeNovel.subtitle}</p>
                  )}
                </div>
              </div>

              {/* Quick Actions Portal */}
              <div className="flex flex-wrap items-center gap-2.5 self-stretch md:self-auto justify-end border-t md:border-t-0 pt-4 md:pt-0 border-zinc-800/60">
                {activeNovel.status === 'Archived' ? (
                  <button 
                    onClick={handleRestoreNovel}
                    className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Restore Scroll
                  </button>
                ) : (
                  <>
                    {activeNovel.status !== 'Published' ? (
                      <button 
                        onClick={handlePublishNow}
                        className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-black font-display font-black rounded-xl text-xs uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        Publish Scripture
                      </button>
                    ) : (
                      <button 
                        onClick={handleSetDraft}
                        className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-primary)] border border-zinc-700 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5 text-zinc-400" />
                        Unpublish Draft
                      </button>
                    )}

                    <button 
                      onClick={handleArchiveNovel}
                      className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-red-400 border border-zinc-700 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      title="Archive Novel"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Archive
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Sub-Navigation tabs of the Hub */}
            <div className="flex border-b border-zinc-800 text-xs font-bold overflow-x-auto whitespace-nowrap scrollbar-none gap-2">
              {[
                { id: 'profile', label: 'Runic Profile Specs', icon: Settings },
                { id: 'chapters', label: 'Scroll Chapters Ledger', icon: Layers },
                { id: 'analytics', label: 'Oracle analytics', icon: TrendingUp },
                { id: 'publishing', label: 'Publishing Portal', icon: Globe }
              ].map(sub => {
                const isActive = activeSubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSubTab(sub.id as any)}
                    className={`px-4 py-3 border-b-2 flex items-center gap-2 cursor-pointer transition-all ${
                      isActive 
                        ? 'border-[var(--accent-gold)] text-[var(--accent-gold)] font-bold' 
                        : 'border-transparent text-[var(--text-secondary)] hover:text-white'
                    }`}
                  >
                    <sub.icon className="w-4 h-4" />
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Rendering Content */}
            <div className="grid grid-cols-1 gap-8">
              
              {/* ==============================================
                  TAB 1: NOVEL PROFILE & METADATA
                  ============================================== */}
              {activeSubTab === 'profile' && (
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
                  
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                    <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-widest flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[var(--accent-purple)]" />
                      Runic Profile Specs
                    </h4>
                    
                    <span className="text-[10px] font-mono text-[var(--text-muted)] italic">Updates dynamically save with parchment alignment.</span>
                  </div>

                  <form onSubmit={handleUpdateMetadata} className="space-y-6 text-xs">
                    
                    {/* Visual and Cover edit block */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Left side cover artifact edit */}
                      <div className="md:col-span-1 space-y-4">
                        <label className="text-[10px] uppercase font-mono text-[var(--accent-gold)] block font-bold tracking-wider text-center md:text-left">Cover Sigil Aspect</label>
                        
                        <div className="p-4 bg-zinc-950/40 border border-zinc-800 rounded-2xl flex flex-col items-center space-y-4">
                          <div className="relative w-28 h-40 rounded-xl overflow-hidden border border-zinc-800 shadow-xl bg-zinc-900 group">
                            {editCoverFile ? (
                              <img src={editCoverFile} alt="Cover Preview" className="w-full h-full object-cover animate-fade-in" />
                            ) : (
                              <div className={`w-full h-full ${editCoverGradient} p-3 flex flex-col justify-between font-mono text-[7px] text-white/80`}>
                                <span className="font-display font-black leading-tight line-clamp-3">{editTitle || 'No Title'}</span>
                                <span className="text-[5px] text-[var(--accent-gold)]">Sect Bound Parchment</span>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Crop className="w-8 h-8 text-[var(--accent-gold)]" />
                            </div>
                          </div>

                          <div className="space-y-2 w-full">
                            <label className="w-full py-2 bg-purple-500/10 hover:bg-purple-500/25 text-purple-300 border border-purple-500/20 rounded-xl font-bold cursor-pointer text-center text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5">
                              <Upload className="w-3.5 h-3.5" />
                              Replace Cover
                              <input 
                                type="file" 
                                accept="image/png, image/jpeg" 
                                onChange={e => handleMockUpload(e, true)} 
                                className="hidden" 
                              />
                            </label>

                            {editCoverFile && (
                              <button 
                                type="button" 
                                onClick={() => {
                                  setEditCoverFile(null);
                                  setEditCoverType('gradient');
                                }}
                                className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-center font-bold text-[10px] uppercase tracking-wider"
                              >
                                Remove Cover Image
                              </button>
                            )}
                          </div>

                          {/* Fallback gradients presets */}
                          <div className="w-full space-y-1 text-center md:text-left">
                            <span className="text-[9px] uppercase font-mono text-[var(--text-muted)] block">Gradient presetting (Fallback)</span>
                            <div className="flex gap-2 justify-center">
                              {[
                                'bg-gradient-to-br from-indigo-950 via-purple-900 to-amber-950',
                                'bg-gradient-to-br from-amber-950 via-amber-900 to-stone-900',
                                'bg-gradient-to-br from-indigo-950 via-slate-800 to-violet-950',
                                'bg-gradient-to-br from-slate-950 via-zinc-900 to-indigo-950'
                              ].map((grad, i) => (
                                <button 
                                  key={i}
                                  type="button"
                                  onClick={() => {
                                    setEditCoverGradient(grad);
                                    setEditCoverFile(null);
                                    setEditCoverType('gradient');
                                  }}
                                  className={`w-6 h-6 rounded-md border ${grad} ${editCoverGradient === grad && !editCoverFile ? 'border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/50' : 'border-white/10'}`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right side form elements */}
                      <div className="md:col-span-2 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Scripture Title Banner *</label>
                            <input 
                              type="text" 
                              value={editTitle}
                              onChange={e => setEditTitle(e.target.value)}
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Scripture Subtitle</label>
                            <input 
                              type="text" 
                              value={editSubtitle}
                              onChange={e => setEditSubtitle(e.target.value)}
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Primary Genre</label>
                            <select 
                              value={editGenre} 
                              onChange={e => setEditGenre(e.target.value)}
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] cursor-pointer"
                            >
                              <option value="Xianxia">Xianxia</option>
                              <option value="Xuanhuan">Xuanhuan</option>
                              <option value="Wuxia">Wuxia</option>
                              <option value="Kingdom Building">Kingdom Building</option>
                              <option value="Sci-Fi Cultivation">Sci-Fi Cultivation</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Original Language Spec</label>
                            <input 
                              type="text" 
                              value={editLanguage}
                              onChange={e => setEditLanguage(e.target.value)}
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Series Name Reference</label>
                            <input 
                              type="text" 
                              value={editSeriesName}
                              onChange={e => setEditSeriesName(e.target.value)}
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Translation Alignment</label>
                            <input 
                              type="text" 
                              value={editTranslationStatus}
                              onChange={e => setEditTranslationStatus(e.target.value)}
                              placeholder="Original scripture text"
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Dantian Scribe Aura Rarity</label>
                            <select 
                              value={editTier} 
                              onChange={e => setEditTier(e.target.value as any)}
                              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] cursor-pointer"
                            >
                              <option value="Legendary">Legendary</option>
                              <option value="Epic">Epic</option>
                              <option value="Rare">Rare</option>
                              <option value="Common">Common</option>
                            </select>
                          </div>
                        </div>

                        {/* Interactive Runes (Tags) */}
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Celestial Tags</label>
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              value={editTagInput}
                              onChange={e => setEditTagInput(e.target.value)}
                              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag(true))}
                              placeholder="Type tag and press Enter"
                              className="flex-1 bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)]"
                            />
                            <button 
                              type="button" 
                              onClick={() => addTag(true)}
                              className="px-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-bold rounded-xl"
                            >
                              Add
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-2">
                            {editTags.map(t => (
                              <span key={t} className="px-2.5 py-1 bg-purple-950/40 border border-purple-500/20 rounded-lg text-[10px] text-purple-300 flex items-center gap-1 font-mono animate-scale-up">
                                {t}
                                <button type="button" onClick={() => removeTag(t, true)} className="hover:text-red-400">
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Warning checks and limits */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/60">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2.5">
                          <label className="text-[10px] uppercase font-mono text-[var(--accent-gold)] block font-bold">Mortal Triggers Warning Labels</label>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-[var(--text-secondary)]">
                            {['Violence', 'Gore/Blood', 'Profanity', 'Sexual Content', 'Substance Abuse'].map(warn => {
                              const active = editWarnings.includes(warn);
                              return (
                                <button 
                                  key={warn}
                                  type="button"
                                  onClick={() => toggleWarning(warn, true)}
                                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                                    active 
                                      ? 'bg-purple-500/10 border-purple-500/30 text-purple-300 shadow-sm shadow-purple-500/5' 
                                      : 'bg-zinc-950/40 border-zinc-800 hover:bg-zinc-900'
                                  }`}
                                >
                                  <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${active ? 'border-purple-500 bg-purple-500' : 'border-zinc-700'}`}>
                                    {active && <Check className="w-2.5 h-2.5 text-white stroke-[4]" />}
                                  </div>
                                  {warn}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block font-bold">Cosmic Region Geoblocking Distribution</label>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-[var(--text-secondary)]">
                            {['Mortal Continents', 'Heavenly Immortal Domain', 'Abyssal Demonic Realm'].map(reg => {
                              const active = editRegions.includes(reg);
                              return (
                                <button 
                                  key={reg}
                                  type="button"
                                  onClick={() => toggleRegion(reg, true)}
                                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                                    active 
                                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' 
                                      : 'bg-zinc-950/40 border-zinc-800 hover:bg-zinc-900'
                                  }`}
                                >
                                  <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${active ? 'border-amber-500 bg-amber-500' : 'border-zinc-700'}`}>
                                    {active && <Check className="w-2.5 h-2.5 text-white stroke-[4]" />}
                                  </div>
                                  {reg}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Mature toggle check */}
                      <div className="flex items-center justify-between p-3.5 bg-red-950/10 border border-red-500/15 rounded-2xl">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                          <div>
                            <span className="font-bold text-red-400 block text-xs">Maturity Seal (18+)</span>
                            <span className="text-[10px] text-zinc-400">Restricts accessibility to minors. Mandated if contents feature lethal martial combats.</span>
                          </div>
                        </div>
                        <button 
                          type="button"
                          onClick={() => setEditMatureContent(!editMatureContent)}
                          className={`w-12 h-6 rounded-full p-1 transition-all duration-300 flex items-center ${editMatureContent ? 'bg-red-600 justify-end' : 'bg-zinc-800 justify-start'}`}
                        >
                          <div className="w-4 h-4 rounded-full bg-white shadow-sm"></div>
                        </button>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-mono text-[var(--accent-gold)] block font-bold tracking-wider">Immortal Scribe Synopsis *</label>
                        <textarea 
                          value={editSynopsis} 
                          onChange={e => setEditSynopsis(e.target.value)}
                          rows={4}
                          className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Plot Sequel Hooks & Book II Plans</label>
                          <textarea 
                            value={editSequelHooks} 
                            onChange={e => setEditSequelHooks(e.target.value)}
                            rows={3}
                            placeholder="Connect to sequel references or related realms"
                            className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] resize-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Related Scribe Manuscripts (Shared Universe)</label>
                          <textarea 
                            value={editRelatedNovels} 
                            onChange={e => setEditRelatedNovels(e.target.value)}
                            rows={3}
                            placeholder="e.g. Sworn companion novels or sibling sect chronicles"
                            className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Commit changes */}
                    <div className="flex justify-end pt-4 border-t border-zinc-800/60">
                      <button 
                        type="submit" 
                        className="px-6 py-2.5 bg-gradient-to-r from-purple-800 to-amber-600 hover:from-purple-700 hover:to-amber-500 text-white font-bold rounded-xl uppercase tracking-widest cursor-pointer shadow-md transition-all hover:scale-[1.02]"
                      >
                        Commit Seal Alterations
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* ==============================================
                  TAB 2: CHAPTER ORGANIZER (SEQUENCE LEDGER)
                  ============================================== */}
              {activeSubTab === 'chapters' && (
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
                    <div>
                      <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-widest flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[var(--accent-purple)]" />
                        Scroll Chapters Ledger
                      </h4>
                      <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">Control timeline alignment, ordering, release status, and duplication of scriptures.</p>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const nextNum = activeNovelChapters.length + 1;
                          const newCh: ChapterItem = {
                            id: `ch-${Date.now()}`,
                            novelId: activeNovel.id,
                            number: nextNum,
                            title: `Chapter ${nextNum}: Uncodified Realm`,
                            content: '',
                            status: 'Draft',
                            wordCount: 0
                          };
                          setChapters(prev => [...prev, newCh]);
                          onTriggerToast('success', 'Scroll Appended', `Chapter ${nextNum} initialized. Write details in writing temple.`);
                        }}
                        className="px-4 py-2 bg-purple-500/10 hover:bg-purple-500/25 text-purple-300 border border-purple-500/20 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Append Chapter
                      </button>
                    </div>
                  </div>

                  {activeNovelChapters.length === 0 ? (
                    /* Onboarding Guidance empty state */
                    <div className="border border-dashed border-zinc-800 rounded-2xl p-8 text-center bg-zinc-950/40 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-purple-500/5 text-purple-400 flex items-center justify-center mx-auto">
                        <BookOpen className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="font-bold text-sm text-[var(--text-primary)]">This scripture ledger is vacant</h5>
                        <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto">No chapters are bound yet. Append your first chapter scroll to begin drafting!</p>
                      </div>

                      <button 
                        onClick={() => {
                          const newCh: ChapterItem = {
                            id: `ch-${Date.now()}`,
                            novelId: activeNovel.id,
                            number: 1,
                            title: 'Chapter 1: The Bronze Cauldron Awakens',
                            content: '',
                            status: 'Draft',
                            wordCount: 0
                          };
                          setChapters(prev => [...prev, newCh]);
                          onTriggerToast('success', 'Scroll Appended', 'Chapter 1 initialized. Manifest your world!');
                        }}
                        className="px-4 py-2 bg-[var(--accent-gold)] text-black font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                      >
                        Manifest Chapter 1
                      </button>
                    </div>
                  ) : (
                    
                    /* CHAPTER SEQUENCING LIST */
                    <div className="space-y-3">
                      {activeNovelChapters.map((ch, idx) => (
                        <div 
                          key={ch.id}
                          className="p-4 bg-zinc-950/40 hover:bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 transition-all group"
                        >
                          <div className="flex gap-4 items-center min-w-0 self-start sm:self-auto w-full sm:w-auto">
                            {/* Grab handle sequence indicator */}
                            <div className="flex flex-col text-zinc-600 font-mono text-[9px] font-bold text-center bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                              <span>SRL</span>
                              <span className="text-[var(--accent-gold)] text-xs mt-0.5">{ch.number}</span>
                            </div>

                            <div className="min-w-0">
                              <h5 className="font-display font-black text-xs text-zinc-100 group-hover:text-[var(--accent-gold)] transition-colors truncate">
                                {ch.title}
                              </h5>
                              
                              <div className="flex flex-wrap items-center gap-3 text-[10px] text-[var(--text-muted)] font-mono mt-1">
                                <span>Word count: <strong className="text-zinc-200">{ch.wordCount} words</strong></span>
                                <span>•</span>
                                <span className={`capitalize font-bold ${
                                  ch.status === 'Published' ? 'text-emerald-400' :
                                  ch.status === 'Scheduled' ? 'text-amber-300' :
                                  ch.status === 'Draft' ? 'text-zinc-400' : 'text-red-400'
                                }`}>
                                  {ch.status}
                                </span>
                                {ch.scheduledTime && (
                                  <>
                                    <span>•</span>
                                    <span className="text-amber-400/90 italic">Releasing: {ch.scheduledTime}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Order Shift and Operations panel */}
                          <div className="flex items-center justify-end gap-2.5 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-zinc-800/50">
                            
                            {/* Shift order */}
                            <div className="flex items-center bg-zinc-900/80 rounded-xl border border-zinc-800 p-0.5">
                              <button 
                                onClick={() => moveChapter(idx, 'up')}
                                disabled={idx === 0}
                                className="p-1.5 text-zinc-500 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
                                title="Move scroll up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <div className="w-px h-3 bg-zinc-800"></div>
                              <button 
                                onClick={() => moveChapter(idx, 'down')}
                                disabled={idx === activeNovelChapters.length - 1}
                                className="p-1.5 text-zinc-500 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer"
                                title="Move scroll down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Direct Write (editor callback) */}
                            <button 
                              onClick={() => onLoadChapterInEditor(ch)}
                              className="p-2 bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)] hover:text-white border border-zinc-800 rounded-xl transition-colors cursor-pointer"
                              title="Enter writing temple"
                            >
                              <Feather className="w-3.5 h-3.5 text-purple-400" />
                            </button>

                            {/* Schedule Release */}
                            <button 
                              onClick={() => {
                                setSchedulingChapterId(ch.id);
                                setScheduleDateTime(ch.scheduledTime || '2026-07-16 12:00 (Sovereign Hour)');
                                setShowScheduleModal(true);
                              }}
                              className="p-2 bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)] hover:text-white border border-zinc-800 rounded-xl transition-colors cursor-pointer"
                              title="Schedule release hour"
                            >
                              <Calendar className="w-3.5 h-3.5 text-amber-400" />
                            </button>

                            {/* Duplicate */}
                            <button 
                              onClick={() => handleDuplicateChapter(ch)}
                              className="p-2 bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)] hover:text-white border border-zinc-800 rounded-xl transition-colors cursor-pointer"
                              title="Duplicate scroll"
                            >
                              <Copy className="w-3.5 h-3.5 text-blue-400" />
                            </button>

                            {/* Delete */}
                            <button 
                              onClick={() => handleDeleteChapter(ch.id, ch.title)}
                              className="p-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 rounded-xl transition-colors cursor-pointer"
                              title="Banish scroll"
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

              {/* ==============================================
                  TAB 3: ORACLE NOVEL ANALYTICS SUMMARY
                  ============================================== */}
              {activeSubTab === 'analytics' && (
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
                  
                  <div className="border-b border-zinc-800 pb-3">
                    <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-widest flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[var(--accent-purple)]" />
                      Oracle scripture Analytics
                    </h4>
                    <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">Real-time statistics regarding your novel's resonance within the reader consciousness.</p>
                  </div>

                  {/* Analytics Bento Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    
                    <div className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-center space-y-1">
                      <div className="w-8 h-8 rounded-full bg-purple-500/10 text-[var(--accent-purple)] flex items-center justify-center mx-auto">
                        <Eye className="w-4 h-4" />
                      </div>
                      <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">Cosmic Views</span>
                      <h5 className="font-display font-black text-base text-zinc-100">
                        {activeNovel.views}
                      </h5>
                      <span className="text-[9px] text-emerald-400 font-mono block">+14.2% MoM</span>
                    </div>

                    <div className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-center space-y-1">
                      <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
                        <Flame className="w-4 h-4 animate-pulse" />
                      </div>
                      <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">Resonating Minds</span>
                      <h5 className="font-display font-black text-base text-zinc-100">
                        {activeNovel.uniqueReaders || '2.4K'}
                      </h5>
                      <span className="text-[9px] text-emerald-400 font-mono block">+8.1% Active</span>
                    </div>

                    <div className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-center space-y-1">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto">
                        <BookMarked className="w-4 h-4" />
                      </div>
                      <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">Sect Bookmarks</span>
                      <h5 className="font-display font-black text-base text-zinc-100">
                        {activeNovel.bookmarks || 480}
                      </h5>
                      <span className="text-[9px] text-purple-400 font-mono block">94.3% Retention</span>
                    </div>

                    <div className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-center space-y-1">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto">
                        <Star className="w-4 h-4" />
                      </div>
                      <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">Aura Ratings</span>
                      <h5 className="font-display font-black text-base text-[var(--accent-gold)]">
                        ★ {activeNovel.rating.toFixed(1)}
                      </h5>
                      <span className="text-[9px] text-[var(--text-secondary)] font-mono block">142 reviews</span>
                    </div>

                  </div>

                  {/* Advanced conversion chart mockup */}
                  <div className="p-5 bg-zinc-950/40 border border-zinc-800 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <strong className="text-zinc-200">Reader Resonance Depth</strong>
                      <span className="text-[10px] font-mono text-amber-300">Conversion Rate: {activeNovel.conversionRate || '18.4% [Sovereign Grade]'}</span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                          <span>Sect Landing Impressions (CTR)</span>
                          <span className="font-bold text-zinc-200">100% (24,800 clicks)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                          <div className="h-full bg-purple-700" style={{ width: '100%' }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                          <span>Read Chapter 1 Scroll</span>
                          <span className="font-bold text-zinc-200">84% (20,832 readers)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                          <div className="h-full bg-purple-500" style={{ width: '84%' }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                          <span>Bookmark Scripture (Retention)</span>
                          <span className="font-bold text-zinc-200">22% (5,456 readers)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                          <div className="h-full bg-amber-500" style={{ width: '22%' }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                          <span>Channel Gold Aura Support (Patreon Tier)</span>
                          <span className="font-bold text-zinc-200">3.4% (843 patrons)</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5">
                          <div className="h-full bg-yellow-500" style={{ width: '3.4%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==============================================
                  TAB 4: PUBLISHING PORTAL
                  ============================================== */}
              {activeSubTab === 'publishing' && (
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
                  
                  <div className="border-b border-zinc-800 pb-3">
                    <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-widest flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[var(--accent-purple)]" />
                      Publishing & Actions Portal
                    </h4>
                    <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">Control scripture state toggles, maturity filters, and physical availability blocks.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Status selection */}
                    <div className="p-5 bg-zinc-950/40 border border-zinc-800 rounded-2xl space-y-4">
                      <h5 className="font-bold text-sm text-zinc-100 flex items-center gap-1.5 font-mono">
                        <Activity className="w-4 h-4 text-emerald-400" />
                        Scripture State Alignment
                      </h5>

                      <div className="grid grid-cols-1 gap-2.5">
                        {[
                          { status: 'Draft', desc: 'Sealed within your private cache. Only visible to you.', icon: Lock, color: 'text-zinc-400' },
                          { status: 'Published', desc: 'Released to the public sectors of NovelIP.', icon: Globe, color: 'text-emerald-400' },
                          { status: 'Paused', desc: 'Temp state. Alert readers your dantian is recuperating.', icon: AlertTriangle, color: 'text-blue-400' },
                          { status: 'Completed', desc: 'Full chronicle finalized. Read from first to last scroll.', icon: CheckCircle, color: 'text-indigo-400' },
                          { status: 'Archived', desc: 'Locked away. Banish novel without physical deletion.', icon: Trash2, color: 'text-red-400' }
                        ].map(st => {
                          const isCurrent = activeNovel.status === st.status;
                          return (
                            <button
                              key={st.status}
                              onClick={() => {
                                setNovels(prev => prev.map(n => {
                                  if (n.id === selectedNovelId) {
                                    return { ...n, status: st.status as any };
                                  }
                                  return n;
                                }));
                                onTriggerToast('success', 'State Shifted', `Scripture state set to ${st.status}.`);
                              }}
                              className={`p-3 rounded-xl border text-left flex items-start gap-3 transition-all ${
                                isCurrent 
                                  ? 'bg-purple-500/10 border-purple-500/30 text-white' 
                                  : 'bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-900 text-[var(--text-secondary)]'
                              }`}
                            >
                              <st.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isCurrent ? st.color : 'text-zinc-500'}`} />
                              <div>
                                <span className={`font-bold block text-xs ${isCurrent ? 'text-[var(--accent-gold)]' : ''}`}>{st.status} {isCurrent && '(Current)'}</span>
                                <span className="text-[10px] text-zinc-400 block mt-0.5">{st.desc}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Visibility & restrictions */}
                    <div className="space-y-4">
                      
                      {/* Visibility select */}
                      <div className="p-5 bg-zinc-950/40 border border-zinc-800 rounded-2xl space-y-4">
                        <h5 className="font-bold text-sm text-zinc-100 flex items-center gap-1.5 font-mono">
                          <Eye className="w-4 h-4 text-purple-400" />
                          Reader Visibility Controls
                        </h5>

                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'Public', desc: 'Indexed' },
                            { id: 'Unlisted', desc: 'Link Only' },
                            { id: 'Private', desc: 'Author Only' }
                          ].map(vis => {
                            const isCurrent = activeNovel.visibility === vis.id;
                            return (
                              <button
                                key={vis.id}
                                onClick={() => {
                                  setNovels(prev => prev.map(n => {
                                    if (n.id === selectedNovelId) {
                                      return { ...n, visibility: vis.id as any };
                                    }
                                    return n;
                                  }));
                                  onTriggerToast('info', 'Visibility Locked', `Visibility transformed to ${vis.id}.`);
                                }}
                                className={`p-3 border rounded-xl transition-all text-center ${
                                  isCurrent ? 'bg-purple-500/10 border-purple-500/30 text-purple-300' : 'bg-zinc-900/40 border-zinc-800 hover:bg-zinc-900 text-zinc-400'
                                }`}
                              >
                                <span className="font-bold block text-xs">{vis.id}</span>
                                <span className="text-[8px] font-mono text-zinc-500">{vis.desc}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Warnings and Restrictions Quick Info */}
                      <div className="p-5 bg-zinc-950/40 border border-zinc-800 rounded-2xl space-y-3">
                        <h5 className="font-bold text-xs text-zinc-200 flex items-center gap-1 font-mono">
                          <Shield className="w-4 h-4 text-amber-500" />
                          Distribution Summary
                        </h5>

                        <div className="space-y-2 text-[11px] text-[var(--text-secondary)]">
                          <div className="flex justify-between font-mono">
                            <span>Rating:</span>
                            <span className="text-[var(--accent-gold)] font-bold">{activeNovel.contentRating || 'PG-13'} ({activeNovel.matureContent ? 'Mature' : 'General'})</span>
                          </div>
                          <div className="flex justify-between font-mono">
                            <span>Mortal Warning Tags:</span>
                            <span className="text-zinc-300 truncate max-w-[160px] text-right">{activeNovel.warningLabels?.join(', ') || 'None active'}</span>
                          </div>
                          <div className="flex justify-between font-mono">
                            <span>Distribution Blocks:</span>
                            <span className="text-zinc-300 truncate max-w-[160px] text-right">{activeNovel.regionRestrictions?.join(', ') || 'Worldwide'}</span>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              )}

            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* ==============================================
          D. MODAL: CROP OVERLAY SIMULATOR
          ============================================== */}
      {showCropModal && tempUploadedCover && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-sm w-full p-6 space-y-5">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-1.5">
                <Crop className="w-4 h-4 text-purple-400" />
                Cover Aspect Ratio Sealer
              </h4>
              <button onClick={() => setShowCropModal(false)} className="text-zinc-500 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] text-[var(--text-secondary)] block">Resize and shift alignment to lock the mandatory **2:3 Novel Cover** bounds.</span>
              
              {/* Crop Box Container */}
              <div className="relative w-48 h-72 mx-auto rounded-xl overflow-hidden border border-dashed border-purple-500/30 bg-zinc-950 flex items-center justify-center">
                {/* Crop overlay lines */}
                <div className="absolute inset-0 border-2 border-[var(--accent-gold)]/40 pointer-events-none z-10 m-2 rounded-lg">
                  <div className="absolute inset-x-0 h-px bg-[var(--accent-gold)]/10 top-1/3"></div>
                  <div className="absolute inset-x-0 h-px bg-[var(--accent-gold)]/10 top-2/3"></div>
                  <div className="absolute inset-y-0 w-px bg-[var(--accent-gold)]/10 left-1/3"></div>
                  <div className="absolute inset-y-0 w-px bg-[var(--accent-gold)]/10 left-2/3"></div>
                </div>

                <img 
                  src={tempUploadedCover} 
                  alt="Crop Target" 
                  className="max-w-none transition-all duration-300"
                  style={{
                    transform: `scale(${cropZoom})`,
                    objectPosition: cropPosition === 'center' ? 'center' : cropPosition === 'top' ? 'top' : 'bottom',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>

              {/* Crop Controls */}
              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                    <span>Aspect Zoom</span>
                    <span>{cropZoom.toFixed(1)}x</span>
                  </div>
                  <input 
                    type="range" 
                    min={1} 
                    max={3} 
                    step={0.1} 
                    value={cropZoom}
                    onChange={e => setCropZoom(parseFloat(e.target.value))}
                    className="w-full accent-purple-500 bg-zinc-800"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Aspect Frame Position</span>
                  <div className="grid grid-cols-3 gap-2">
                    {['top', 'center', 'bottom'].map(pos => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => setCropPosition(pos as any)}
                        className={`py-1.5 border rounded-xl text-center text-[10px] font-mono capitalize transition-all ${
                          cropPosition === pos ? 'bg-purple-500/10 border-purple-500/30 text-purple-300' : 'bg-zinc-950 border-zinc-800'
                        }`}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            <div className="flex justify-end gap-2 border-t border-zinc-800 pt-3">
              <button onClick={() => setShowCropModal(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold">Cancel</button>
              <button onClick={applyCrop} className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold">Seal Aspect</button>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================
          E. MODAL: SCHEDULE RELEASE DATEPICKER
          ============================================== */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                Cosmic Aura Hour Picker
              </h4>
              <button onClick={() => setShowScheduleModal(false)} className="text-zinc-500 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Align Release Hour</label>
                <input 
                  type="text" 
                  value={scheduleDateTime}
                  onChange={e => setScheduleDateTime(e.target.value)}
                  placeholder="e.g. 2026-07-16 12:00 UTC"
                  className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 text-[var(--text-primary)] font-mono text-amber-300"
                />
              </div>

              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Scheduling a release locks this scroll inside the cosmic continuum queue. It will automatically materialize in the public library at the chosen time.
              </p>

              <div className="flex justify-end gap-2 border-t border-zinc-800 pt-3">
                <button type="button" onClick={() => setShowScheduleModal(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold">Lock release</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
