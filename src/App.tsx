import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Palette, Sparkles, Layers, BookOpen, 
  MessageSquare, Sliders, Menu, X, Info, Check, 
  AlertCircle, AlertTriangle, ShieldCheck, Award, Bell, Coins,
  ChevronDown, User, Settings, LogOut, Heart
} from 'lucide-react';

import { AppTheme, ToastMessage } from './types';
import BrandIdentity from './components/BrandIdentity';
import ButtonsShowcase from './components/ButtonsShowcase';
import FormsShowcase from './components/FormsShowcase';
import CardsShowcase from './components/CardsShowcase';
import FeedbackShowcase from './components/FeedbackShowcase';
import NavigationShowcase from './components/NavigationShowcase';
import LandingPage from './components/LandingPage';
import AuthShowcase from './components/AuthShowcase';
import ReaderDashboard from './components/ReaderDashboard';
import AuthorDashboard from './components/AuthorDashboard';
import SearchDiscovery from './components/SearchDiscovery';
import RankingsRecommendations from './components/RankingsRecommendations';
import NotificationSystem from './components/NotificationSystem';
import CommunitySystem from './components/CommunitySystem';
import MonetizationSystem from './components/MonetizationSystem';
import AdminSystem from './components/AdminSystem';
import LaunchReadinessConsole from './components/LaunchReadinessConsole';
import SovereignErrorBoundary from './components/SovereignErrorBoundary';
import { Feather } from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState<AppTheme>('dark');
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isCitadelOpen, setIsCitadelOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Add toast message callback helper
  const addToast = (type: ToastMessage['type'], title: string, description: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, title, description, type }]);
    
    // Automatically delete toast after 4s
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Nav tabs definition
  const tabs = [
    { id: 'landing', label: 'Live Landing Page', icon: Sparkles, desc: 'The modern, premium, immersive NovelIP portal.' },
    { id: 'reader', label: 'Reader Dashboard', icon: BookOpen, desc: 'Personalized metrics, streak tracking, study library, custom folders, alerts, and critiques.' },
    { id: 'search_discovery', label: 'Search & Discovery', icon: Compass, desc: 'Global title/author query, advanced matrix filters, staff pick cards, and recommendation sliders.' },
    { id: 'rankings_recommendations', label: 'Rankings & Engine', icon: Award, desc: 'Fair, multi-signal ranking lists, interactive Gini-coefficient fairness analyzer, and customizable reader DNA widgets.' },
    { id: 'notifications', label: 'Alert Pavilion', icon: Bell, desc: 'Real-time alert center, user-specific preference toggles, push simulations, and dispatch logs.' },
    { id: 'community', label: 'Community Hub', icon: MessageSquare, desc: 'Chapter comment threads, detailed ratings scorecards, forum debates, and moderator seals.' },
    { id: 'monetization', label: 'Monetization Shop', icon: Coins, desc: 'Interactive wallet balances, secure fast-pass unlocks, premium disciple subscriptions, and escrow clears.' },
    { id: 'author', label: 'Author Dashboard', icon: Feather, desc: 'Forge scriptures, Zen focus drafts, Story Bible glossaries, and visual earnings curves.' },
    { id: 'admin', label: 'Citadel Admin Panel', icon: ShieldCheck, desc: 'Overlord commands, user bans, verified master badges, takedown requests, abuse queues, payments audits, and immutable log streams.' },
    { id: 'readiness', label: 'Launch Readiness', icon: ShieldCheck, desc: 'Interactive end-to-end testing, Core Web Vitals profiling, security scans, and Cloud Run setup.' },
    { id: 'auth', label: 'Auth & Onboarding', icon: ShieldCheck, desc: 'Interactive secure registration, login, resets, email verification, and onboarding flows.' },
    { id: 'brand', label: 'Brand & Identity', icon: Palette, desc: 'Color palettes, typography scales, grid layout tokens.' },
    { id: 'buttons', label: 'Buttons & Badges', icon: ShieldCheck, desc: 'Interactive buttons, loading cast states, rarity tiers.' },
    { id: 'forms', label: 'Form Controls', icon: Sliders, desc: 'Text fields, sliders, custom switches, active validation feedback.' },
    { id: 'cards', label: 'Cards & Bento', icon: Layers, desc: 'Novel e-covers, book list containers, stats metric dashboards.' },
    { id: 'feedback', label: 'Feedback & Overlays', icon: MessageSquare, desc: 'Interactive modal overlays, triggered toasts, loader skeletons.' },
    { id: 'navigation', label: 'Navigation Systems', icon: BookOpen, desc: 'Top headers, collapsible sidebars, footer blocks, mobile options.' },
  ];

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'landing':
        return (
          <LandingPage 
            onStartReading={() => addToast('gold', 'Imperial Scripture Access', 'Communing with the central Dao archive... Initiating scripture transmission loop.')}
            onBecomeAuthor={() => addToast('success', 'Pavilion of Creation Open', 'Divine scroll unfolded! Your soul signature has been bound as a primary scribe.')}
            onGenreSelect={(genre) => addToast('info', 'Tuning Qi Matrix', `Searching spiritual gateways for the highest rated ${genre} scriptures.`)}
            onNovelSelect={(novel) => addToast('gold', 'Communing with Scripture', `Ascending to: "${novel.title}" by Master ${novel.author}.`)}
          />
        );
      case 'reader':
        return (
          <SovereignErrorBoundary fallbackTitle="Reader Palace Formation Cracked">
            <ReaderDashboard onTriggerToast={addToast} />
          </SovereignErrorBoundary>
        );
      case 'search_discovery':
        return (
          <SearchDiscovery 
            onTriggerToast={addToast} 
            onNovelSelect={(title) => {
              setActiveTab('reader');
              addToast('gold', 'Divine Transition Initiated', `Syncing soul anchors... Transferring you to active study library of "${title}".`);
            }} 
          />
        );
      case 'rankings_recommendations':
        return (
          <RankingsRecommendations 
            onTriggerToast={addToast} 
            onNovelSelect={(title) => {
              setActiveTab('reader');
              addToast('gold', 'Divine Transition Initiated', `Syncing soul anchors... Transferring you to active study library of "${title}".`);
            }} 
          />
        );
      case 'notifications':
        return (
          <NotificationSystem onTriggerToast={addToast} />
        );
      case 'community':
        return (
          <CommunitySystem onTriggerToast={addToast} />
        );
      case 'monetization':
        return (
          <MonetizationSystem onTriggerToast={addToast} />
        );
      case 'author':
        return (
          <SovereignErrorBoundary fallbackTitle="Author Sanctuary Meridian Blocked">
            <AuthorDashboard onTriggerToast={addToast} />
          </SovereignErrorBoundary>
        );
      case 'admin':
        return <AdminSystem onTriggerToast={addToast} />;
      case 'readiness':
        return <LaunchReadinessConsole onTriggerToast={addToast} />;
      case 'auth':
        return <AuthShowcase onTriggerToast={addToast} />;
      case 'brand':
        return <BrandIdentity theme={theme} />;
      case 'buttons':
        return <ButtonsShowcase />;
      case 'forms':
        return <FormsShowcase />;
      case 'cards':
        return <CardsShowcase />;
      case 'feedback':
        return <FeedbackShowcase onTriggerToast={addToast} />;
      case 'navigation':
        return <NavigationShowcase />;
      default:
        return <BrandIdentity theme={theme} />;
    }
  };

  return (
    <div className={`min-h-screen theme-${theme} bg-[var(--bg-primary)] transition-colors duration-300 flex flex-col`}>
      {/* Top Notification Toast Container */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 w-80 sm:w-96 max-w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div 
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, x: 50 }}
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              className={`p-4 rounded-xl border pointer-events-auto shadow-xl relative overflow-hidden flex gap-3 ${
                toast.type === 'success' 
                  ? 'bg-[var(--bg-secondary)] border-emerald-500/30 text-[var(--text-primary)]' 
                  : toast.type === 'error' 
                  ? 'bg-[var(--bg-secondary)] border-red-500/30 text-[var(--text-primary)]' 
                  : toast.type === 'warning' 
                  ? 'bg-[var(--bg-secondary)] border-amber-500/30 text-[var(--text-primary)]' 
                  : toast.type === 'gold' 
                  ? 'bg-[var(--bg-secondary)] border-[var(--accent-gold)]/40 text-[var(--text-primary)] shadow-[0_4px_25px_rgba(245,158,11,0.15)]' 
                  : 'bg-[var(--bg-secondary)] border-blue-500/30 text-[var(--text-primary)]'
              }`}
              id={`toast-message-node-${toast.id}`}
            >
              {/* Left Color-coded pill anchor */}
              <div className={`w-1.5 h-full absolute left-0 top-0 bottom-0 ${
                toast.type === 'success' ? 'bg-emerald-500' :
                toast.type === 'error' ? 'bg-red-500' :
                toast.type === 'warning' ? 'bg-amber-500' :
                toast.type === 'gold' ? 'bg-[var(--accent-gold)]' : 'bg-blue-500'
              }`}></div>

              {/* Icon map */}
              <div className="mt-0.5">
                {toast.type === 'success' && <Check className="w-5 h-5 text-emerald-500" />}
                {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-500" />}
                {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-500" />}
                {toast.type === 'gold' && <Sparkles className="w-5 h-5 text-[var(--accent-gold)] animate-pulse" />}
                {toast.type === 'info' && <Info className="w-5 h-5 text-blue-500" />}
              </div>

              {/* Message */}
              <div className="flex-1 pr-6 space-y-0.5">
                <h5 className="font-semibold text-xs leading-none text-[var(--text-primary)]">
                  {toast.title}
                </h5>
                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed font-sans mt-1">
                  {toast.description}
                </p>
              </div>

              {/* Dismiss button */}
              <button 
                onClick={() => removeToast(toast.id)}
                className="absolute right-3 top-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Header / Top Showcase Nav */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/95 backdrop-blur-md px-4 py-3 sm:px-6 shadow-md transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Left: Brand Logo & Title */}
          <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] shadow-md relative overflow-hidden">
              <span className="font-display font-black text-base text-white">N</span>
              <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent"></div>
            </div>
            <div>
              <h1 className="font-display font-black text-lg tracking-wide text-[var(--text-primary)] leading-tight">
                NOVEL<span className="text-[var(--accent-gold)] text-shadow-gold">IP</span>
              </h1>
              <p className="text-[10px] text-[var(--text-muted)] font-mono leading-none tracking-wider uppercase hidden sm:block">
                The Immortal Forge
              </p>
            </div>
          </div>

          {/* Center (Desktop Navigation links) */}
          <nav className="hidden md:flex items-center gap-1.5 text-xs font-bold">
            {[
              { id: 'landing', label: 'Discover', icon: Sparkles },
              { id: 'search_discovery', label: 'Browse', icon: Compass },
              { id: 'reader', label: 'Library', icon: BookOpen },
              { id: 'rankings_recommendations', label: 'Leaderboard', icon: Award },
              { id: 'community', label: 'Community', icon: MessageSquare },
              { id: 'monetization', label: 'Shop', icon: Coins },
              { id: 'author', label: 'Scribe Studio', icon: Feather }
            ].map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive 
                      ? 'bg-[var(--accent-purple)]/10 text-[var(--accent-gold)] border border-[var(--accent-purple)]/20 shadow-xs font-extrabold' 
                      : 'text-[var(--text-secondary)] hover:text-white hover:bg-[var(--bg-tertiary)]/50'
                  }`}
                  id={`header-nav-${link.id}`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--accent-gold)]' : ''}`} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Balance, Alerts, Citadel Avatar and theme controls */}
          <div className="flex items-center gap-3">
            
            {/* Coins Widget */}
            <button 
              onClick={() => setActiveTab('monetization')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-[var(--accent-gold)] border border-amber-500/20 hover:border-amber-500/30 rounded-full text-xs font-bold transition-all cursor-pointer"
              title="Commune with your Celestial Vault"
            >
              <Coins className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              <span>1,250 Gold</span>
            </button>

            {/* Notifications Alert Bell */}
            <button 
              onClick={() => setActiveTab('notifications')}
              className={`relative p-2 rounded-full transition-all cursor-pointer ${
                activeTab === 'notifications' 
                  ? 'bg-[var(--accent-purple)]/20 text-white' 
                  : 'text-[var(--text-secondary)] hover:text-white bg-[var(--bg-tertiary)] hover:bg-[var(--bg-tertiary)]/80'
              }`}
              title="Telepathic Alerts Hub"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping"></span>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
            </button>

            {/* Divider line */}
            <div className="h-6 w-px bg-[var(--border-color)]"></div>

            {/* Profile Citadel Settings Avatar */}
            <div className="relative">
              <button 
                onClick={() => setIsCitadelOpen(!isCitadelOpen)}
                className="flex items-center gap-1.5 p-1 bg-gradient-to-br from-[var(--accent-purple)]/20 to-[var(--accent-gold)]/20 hover:from-[var(--accent-purple)]/30 hover:to-[var(--accent-gold)]/30 border border-[var(--border-color)] rounded-full text-[var(--text-primary)] transition-all cursor-pointer"
                id="citadel-menu-trigger"
                title="Sovereign Control Citadel"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] flex items-center justify-center font-display font-black text-xs text-white">
                  M
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform ${isCitadelOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isCitadelOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsCitadelOpen(false)}></div>
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-72 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl z-50 overflow-hidden divide-y divide-[var(--border-color)] glow-border"
                      id="citadel-dropdown-panel"
                    >
                      {/* Avatar block */}
                      <div className="p-4 bg-[var(--bg-tertiary)]/40 space-y-1">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--accent-purple)] to-[var(--accent-gold)] flex items-center justify-center font-display font-black text-sm text-white">
                            MF
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[var(--text-primary)] leading-none">Master Scribe</p>
                            <p className="text-[10px] text-[var(--text-muted)] font-mono mt-1">mondayadamu289@gmail.com</p>
                          </div>
                        </div>
                        <div className="mt-3 flex gap-1.5 flex-wrap">
                          <span className="px-1.5 py-0.5 bg-[var(--accent-gold)]/10 text-[var(--accent-gold)] border border-[var(--accent-gold)]/20 text-[8px] font-bold font-mono rounded">OVERLORD</span>
                          <span className="px-1.5 py-0.5 bg-[var(--accent-purple)]/10 text-[var(--accent-purple)] border border-[var(--accent-purple)]/20 text-[8px] font-bold font-mono rounded">VERIFIED CRITIC</span>
                        </div>
                      </div>

                      {/* Citadel Controls */}
                      <div className="p-2 space-y-0.5">
                        <span className="px-3 py-1 text-[9px] font-mono font-bold text-[var(--text-muted)] uppercase block">Citadel Overlord Tools</span>
                        <button 
                          onClick={() => { setActiveTab('admin'); setIsCitadelOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${activeTab === 'admin' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}
                          id="citadel-admin-panel-link"
                        >
                          <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                          <span>Citadel Admin Panel</span>
                        </button>
                        <button 
                          onClick={() => { setActiveTab('readiness'); setIsCitadelOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${activeTab === 'readiness' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}
                          id="citadel-readiness-console-link"
                        >
                          <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
                          <span>Launch Readiness Console</span>
                        </button>
                        <button 
                          onClick={() => { setActiveTab('auth'); setIsCitadelOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2.5 ${activeTab === 'auth' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}
                          id="citadel-auth-link"
                        >
                          <User className="w-4 h-4 shrink-0 text-blue-400" />
                          <span>Auth & Onboarding Showcase</span>
                        </button>
                      </div>

                      {/* Developer Sandbox */}
                      <div className="p-2 space-y-0.5 max-h-48 overflow-y-auto custom-scrollbar">
                        <span className="px-3 py-1 text-[9px] font-mono font-bold text-[var(--text-muted)] uppercase block">Interactive UI Sandbox</span>
                        {[
                          { id: 'brand', label: 'Brand & Typography Systems', icon: Palette },
                          { id: 'buttons', label: 'Interactive Buttons', icon: Layers },
                          { id: 'forms', label: 'Interactive Form Controls', icon: Sliders },
                          { id: 'cards', label: 'Card & Bento Framework', icon: Layers },
                          { id: 'feedback', label: 'Feedback, Modal, Toast', icon: MessageSquare },
                          { id: 'navigation', label: 'Collapsible Nav Structures', icon: BookOpen }
                        ].map((item) => (
                          <button 
                            key={item.id}
                            onClick={() => { setActiveTab(item.id); setIsCitadelOpen(false); }}
                            className={`w-full text-left px-3 py-1.5 text-[11px] rounded-lg transition-all cursor-pointer flex items-center gap-2 ${activeTab === item.id ? 'bg-[var(--accent-purple)] text-white font-bold' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'}`}
                          >
                            <item.icon className="w-3.5 h-3.5 shrink-0 text-[var(--accent-gold)]" />
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* Theme selection in menu */}
                      <div className="p-3 space-y-2">
                        <span className="text-[9px] font-mono font-bold text-[var(--text-muted)] uppercase block">Theme Alignment</span>
                        <div className="grid grid-cols-3 gap-1 bg-[var(--bg-primary)] p-1 rounded-full border border-[var(--border-color)] text-[10px]">
                          <button 
                            onClick={() => setTheme('dark')}
                            className={`py-1 rounded-full text-center transition-all cursor-pointer font-bold ${theme === 'dark' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
                          >
                            Dark
                          </button>
                          <button 
                            onClick={() => setTheme('light')}
                            className={`py-1 rounded-full text-center transition-all cursor-pointer font-bold ${theme === 'light' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
                          >
                            Light
                          </button>
                          <button 
                            onClick={() => setTheme('sepia')}
                            className={`py-1 rounded-full text-center transition-all cursor-pointer font-bold ${theme === 'sepia' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
                          >
                            Sepia
                          </button>
                        </div>
                      </div>

                      <div className="p-2">
                        <button 
                          onClick={() => { addToast('info', 'Mortal Realm Returns', 'Closing your session anchors... Virtual sign out cleared!'); setIsCitadelOpen(false); }}
                          className="w-full text-left px-3 py-2 text-[11px] text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer flex items-center gap-2"
                        >
                          <LogOut className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                          <span>Celestial Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[var(--text-secondary)] hover:text-white bg-[var(--bg-tertiary)] rounded-xl md:hidden transition-all cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide down navigation menu overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden bg-[var(--bg-secondary)] border-t border-[var(--border-color)] px-4 py-3 space-y-2 mt-2"
            >
              {[
                { id: 'landing', label: 'Discover Home', icon: Sparkles },
                { id: 'search_discovery', label: 'Browse Search', icon: Compass },
                { id: 'reader', label: 'Personal Library', icon: BookOpen },
                { id: 'rankings_recommendations', label: 'Leaderboard Rankings', icon: Award },
                { id: 'community', label: 'Community Hub', icon: MessageSquare },
                { id: 'monetization', label: 'Spiritual Shop', icon: Coins },
                { id: 'author', label: 'Author Scribe Studio', icon: Feather }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 cursor-pointer ${
                    activeTab === link.id 
                      ? 'bg-[var(--accent-purple)]/15 text-[var(--accent-gold)] border border-[var(--accent-purple)]/20 font-bold' 
                      : 'hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                  }`}
                  id={`mobile-menu-link-${link.id}`}
                >
                  <link.icon className="w-4.5 h-4.5 text-[var(--accent-gold)]" />
                  <span className="text-xs">{link.label}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Premium App Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-8 pb-24 md:pb-8 flex flex-col">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-8 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl shadow-xl hover:shadow-2xl transition-all relative overflow-hidden min-h-[600px] flex-1 glow-border backdrop-blur-md"
          id="workspace-dynamic-canvas-wrapper"
        >
          {/* Ambient Purple background orb */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent-purple)] opacity-[0.03] rounded-full blur-3xl pointer-events-none"></div>
          
          {/* Rendering active screen content */}
          {renderActiveTabContent()}
        </motion.div>
      </main>

      {/* Mobile Sticky Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[var(--bg-secondary)]/95 backdrop-blur-md border-t border-[var(--border-color)] p-2 z-40 md:hidden flex justify-around items-center shadow-lg">
        {[
          { id: 'landing', label: 'Home', icon: Sparkles },
          { id: 'search_discovery', label: 'Browse', icon: Compass },
          { id: 'reader', label: 'Library', icon: BookOpen },
          { id: 'rankings_recommendations', label: 'Rankings', icon: Award },
          { id: 'author', label: 'Scribe', icon: Feather }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              setIsMobileMenuOpen(false);
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all relative cursor-pointer ${
              activeTab === item.id ? 'text-[var(--accent-gold)] font-bold' : 'text-[var(--text-secondary)]'
            }`}
            id={`mobile-nav-${item.id}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[9px] mt-1 tracking-wider uppercase">{item.label}</span>
            {activeTab === item.id && (
              <span className="absolute -bottom-1 w-1.5 h-1.5 bg-[var(--accent-gold)] rounded-full text-shadow-gold animate-pulse"></span>
            )}
          </button>
        ))}
      </nav>

      {/* Main system bottom bar */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] py-6 pb-28 md:pb-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-[var(--text-muted)]">
          <p>© 2026 NovelIP SaaS Platform. Crafted for Celestial Authors & Disciple Readers.</p>
          <div className="flex gap-4 font-mono text-[10px]">
            <span>NODE: SECURE-CITADEL</span>
            <span>PORT: 3000</span>
            <span>SYSTEM: IMMORTAL-DAO-V2</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
