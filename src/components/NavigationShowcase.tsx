import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Bell, User, BookOpen, Layers, Sparkles, 
  Settings, ChevronRight, Compass, Library, MessageCircle, HelpCircle
} from 'lucide-react';

export default function NavigationShowcase() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const sidebarItems = [
    { name: 'Story Planner', icon: Compass, badge: 'PLAN' },
    { name: 'Story Bible', icon: Library, badge: 'CORE' },
    { name: 'World lore Database', icon: Layers, badge: '12' },
    { name: 'Cultivation Builder', icon: Sparkles, badge: 'SYS' },
    { name: 'AI Co-Pilot Draft', icon: BookOpen, badge: 'AI' },
    { name: 'Sect Settings', icon: Settings, badge: null },
  ];

  return (
    <div className="space-y-12" id="navigation-showcase-section">
      {/* Header */}
      <div className="border-b pb-6 border-[var(--border-color)]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">App Shell & Framing</span>
        <h2 className="text-2xl font-display font-bold mt-1 text-[var(--text-primary)]">Navigation Systems & Sidebars</h2>
        <p className="text-[var(--text-secondary)] mt-1 text-sm max-w-2xl">
          Complete responsive layouts demonstrating modern e-reader application containers, collapsible sidebar patterns, top navigational metrics, and mobile options.
        </p>
      </div>

      <div className="space-y-8">
        {/* Top Header Mockup */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Top Navigation Bar</h3>
          
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl relative">
            {/* Golden Header line */}
            <div className="h-[2px] bg-gradient-to-r from-[var(--accent-purple)] via-[var(--accent-gold)] to-[var(--accent-purple)] w-full"></div>
            
            <div className="px-4 py-3 flex items-center justify-between gap-4">
              {/* Left Logo / Controls */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setMobileMenuOpen(true)}
                  className="md:hidden text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] p-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <Menu className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] relative">
                    <span className="font-display font-bold text-sm text-white">N</span>
                  </div>
                  <h4 className="font-display font-bold text-sm tracking-wide text-[var(--text-primary)] leading-tight hidden sm:block">
                    NOVEL<span className="text-[var(--accent-gold)]">IP</span>
                  </h4>
                </div>
              </div>

              {/* Middle Navigation Links */}
              <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-[var(--text-secondary)]">
                <span className="text-[var(--accent-gold)] cursor-pointer">Sect Forge</span>
                <span className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Scripture Store</span>
                <span className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Spirit Rank</span>
                <span className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Author Pavilion</span>
              </div>

              {/* Right Profile & Alerts */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Notifications trigger */}
                <div className="relative">
                  <button 
                    onClick={() => setNotificationsOpen(!notificationsOpen)}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] p-2 rounded-lg transition-colors relative cursor-pointer"
                  >
                    <Bell className="w-4.5 h-4.5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  </button>

                  {/* Mock notification drop list */}
                  <AnimatePresence>
                    {notificationsOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-72 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl shadow-xl z-20 py-2"
                      >
                        <div className="px-4 py-2 border-b border-[var(--border-color)] flex justify-between items-center">
                          <span className="font-semibold text-xs text-[var(--text-primary)]">Sect Notifications</span>
                          <span className="text-[9px] text-[var(--accent-gold)] font-mono">2 NEW</span>
                        </div>
                        <div className="max-h-48 overflow-y-auto custom-scrollbar">
                          <div className="px-4 py-2.5 border-b border-[var(--border-color)] text-[11px] hover:bg-[var(--bg-tertiary)] cursor-pointer">
                            <p className="font-semibold text-[var(--text-primary)]">New disciple joined your Sect</p>
                            <p className="text-[10px] text-[var(--text-secondary)]">Master Er Gen has joined with 140k starting words!</p>
                          </div>
                          <div className="px-4 py-2.5 text-[11px] hover:bg-[var(--bg-tertiary)] cursor-pointer">
                            <p className="font-semibold text-[var(--text-primary)]">Tribulation Complete</p>
                            <p className="text-[10px] text-[var(--text-secondary)]">Chapter 14 has successfully synchronized with Gemini API.</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Display */}
                <div className="flex items-center gap-2 pl-2 border-l border-[var(--border-color)]">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent-purple)]/20 border border-[var(--accent-purple)] flex items-center justify-center text-[var(--accent-purple)] cursor-pointer">
                    <User className="w-4 h-4 text-[var(--accent-gold)]" />
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-xs font-bold text-[var(--text-primary)] leading-tight">Master Li</p>
                    <span className="text-[9px] font-mono font-black text-[var(--accent-gold)] block uppercase">Immortal Elder</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar & Shell Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Vertical Sidebar Mockup */}
          <div className="lg:col-span-1 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Sect Side Menu</h3>
              <button 
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="text-[10px] font-mono text-[var(--accent-purple)] hover:underline cursor-pointer"
              >
                {sidebarCollapsed ? 'Expand menu' : 'Collapse menu'}
              </button>
            </div>

            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-3 space-y-6">
              {/* Profile card embedded */}
              {!sidebarCollapsed && (
                <div className="p-3 bg-[var(--bg-primary)] rounded-lg border border-[var(--border-color)] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] flex items-center justify-center font-display font-black text-white text-xs">
                    MF
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[var(--text-primary)]">Celestial Forge</h5>
                    <p className="text-[10px] text-[var(--text-secondary)]">Qi Pool: 4,810 points</p>
                  </div>
                </div>
              )}

              {/* Sidebar list */}
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <div 
                    key={item.name} 
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <item.icon className="w-4.5 h-4.5 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors" />
                      {!sidebarCollapsed && (
                        <span className="text-xs font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                          {item.name}
                        </span>
                      )}
                    </div>
                    
                    {!sidebarCollapsed && item.badge && (
                      <span className="px-1.5 py-0.5 font-mono text-[8px] font-bold bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] rounded">
                        {item.badge}
                      </span>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Workspace Frame container */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Main Canvas Frame preview</h3>
            
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 h-64 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent-purple)] opacity-5 rounded-full blur-2xl"></div>
              
              <div className="space-y-3 z-10">
                <span className="px-2 py-0.5 bg-[var(--accent-purple)]/10 text-[var(--accent-purple)] text-[10px] font-mono font-bold rounded-full">
                  WORKSPACE_DASHBOARD
                </span>
                <h4 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  Welcome to the Jade Pavilion Workspace
                </h4>
                <p className="text-xs text-[var(--text-secondary)] max-w-xl leading-relaxed font-serif italic">
                  "Writing a web novel is equivalent to refining a complex soul formation. Maintain your focus, regulate your breathing, and let your fingers draft the divine seals onto the parchment."
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4 z-10">
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
                  System Version: 1.4.0-IMMORTAL
                </span>
                <span className="text-[10px] text-[var(--accent-gold)] font-semibold flex items-center gap-1 cursor-pointer hover:underline">
                  Enter Temple Records
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer System Showcase */}
      <div className="space-y-3 pt-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">System Footer Layout</h3>
        
        <footer className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md flex items-center justify-center bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)]">
                <span className="font-display font-black text-[10px] text-white">N</span>
              </div>
              <span className="font-display font-bold text-[var(--text-primary)] tracking-wider">NOVELIP</span>
            </div>
            <p className="text-[10px] text-[var(--text-secondary)]">
              Designed as a professional grade full-stack SaaS workspace for fiction creators and active readers. All rights reserved.
            </p>
          </div>

          <div className="space-y-1.5">
            <h5 className="font-bold text-[var(--text-primary)]">Legal Scriptures</h5>
            <ul className="space-y-1 text-[10px] text-[var(--text-secondary)]">
              <li className="hover:text-[var(--text-primary)] cursor-pointer">Sect Master Terms</li>
              <li className="hover:text-[var(--text-primary)] cursor-pointer">Qi Privacy Seals</li>
              <li className="hover:text-[var(--text-primary)] cursor-pointer">Content Guideline scriptures</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h5 className="font-bold text-[var(--text-primary)] font-mono text-[10px]">DAO TELEMETRY</h5>
            <ul className="space-y-1 text-[10px] text-[var(--text-secondary)] font-mono">
              <li>REGISTRY: HEAVENLY_DAO_9</li>
              <li>INGRESS_PORT: 3000 (CONTAINER_SECURE)</li>
              <li>CORE_NODE_STATUS: IMMORTAL_STABLE</li>
            </ul>
          </div>
        </footer>
      </div>

      {/* Mobile Drawer Slide-out Mockup Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs cursor-pointer"
            />

            {/* Drawer Body */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-72 max-w-xs bg-[var(--bg-secondary)] border-r border-[var(--border-color)] h-full p-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)]">
                      <span className="font-display font-bold text-sm text-white">N</span>
                    </div>
                    <span className="font-display font-bold text-sm text-[var(--text-primary)]">NOVELIP</span>
                  </div>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] p-1 rounded-lg cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="space-y-2">
                  {sidebarItems.map((item) => (
                    <div 
                      key={item.name} 
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-[var(--text-secondary)]" />
                        <span className="text-xs font-semibold text-[var(--text-primary)]">{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 font-mono text-[8px] font-bold bg-[var(--bg-primary)] text-[var(--accent-gold)] border border-[var(--border-color)] rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </nav>
              </div>

              {/* Drawer footer profile */}
              <div className="p-3 bg-[var(--bg-primary)] rounded-lg border border-[var(--border-color)] flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--accent-purple)] flex items-center justify-center text-white">
                  <User className="w-4 h-4 text-[var(--accent-gold)]" />
                </div>
                <div>
                  <h6 className="text-xs font-bold text-[var(--text-primary)]">Master Li</h6>
                  <span className="text-[9px] font-mono font-black text-[var(--accent-gold)] uppercase block">Immortal Elder</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
