import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, BarChart2, Coins, ArrowUpRight, Award, MessageSquare, 
  Heart, Bookmark, HelpCircle, Eye, Calendar, Sparkles, Filter, CreditCard, RefreshCw 
} from 'lucide-react';

interface MetricItem {
  id: 'views' | 'reads' | 'followers' | 'revenue' | 'retention';
  label: string;
  icon: React.ComponentType<any>;
  value: string;
  sub: string;
  color: string;
}

interface PerformanceRow {
  chapter: string;
  title: string;
  reads: number;
  likes: number;
  unlockedWith: string; // "Free" or "15 Coins" or "VIP"
  avgTime: string;
  bounceRate: string;
}

export default function AuthorAnalytics({ onTriggerToast }: { onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void }) {
  const [activeMetric, setActiveMetric] = useState<'views' | 'reads' | 'followers' | 'revenue' | 'retention'>('views');
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('30d');
  const [payoutRequested, setPayoutRequested] = useState(false);

  // Earnings data for Revenue Dashboard
  const revenueSummary = {
    totalEarnings: "$4,850.50",
    paidChapters: "$2,420.00",
    subscriptions: "$1,880.50",
    tipsDonations: "$550.00",
    pendingPayout: "$340.00",
    completedPayouts: "$4,510.50",
    activeSponsors: 142
  };

  const metrics: MetricItem[] = [
    { id: 'views', label: 'Scroll Impressions', icon: Eye, value: '248,510', sub: '+12.4% vs last week', color: 'text-purple-400' },
    { id: 'reads', label: 'Spiritual Reads', icon: TrendingUp, value: '142,420', sub: '57% conversion rate', color: 'text-amber-400' },
    { id: 'followers', label: 'Dao Followers', icon: Bookmark, value: '3,840', sub: '+412 active disciples', color: 'text-indigo-400' },
    { id: 'revenue', label: 'Spiritual Revenue', icon: Coins, value: revenueSummary.totalEarnings, sub: '+$842.20 this month', color: 'text-emerald-400' },
    { id: 'retention', label: 'Meridian Retention', icon: Award, value: '84.2%', sub: 'Tier-1 reader loyalty', color: 'text-rose-400' },
  ];

  // Dynamic Chart Points (SVG Paths) based on active metric
  const chartData = {
    'views': {
      points: [12000, 18000, 15000, 24000, 31000, 28000, 35000, 48000, 42000, 56000],
      dates: ['07/05', '07/06', '07/07', '07/08', '07/09', '07/10', '07/11', '07/12', '07/13', 'Today'],
      stroke: '#a855f7', // purple
      fill: 'url(#purpleGrad)'
    },
    'reads': {
      points: [8000, 12000, 9500, 16000, 21000, 18500, 24000, 32000, 29000, 39000],
      dates: ['07/05', '07/06', '07/07', '07/08', '07/09', '07/10', '07/11', '07/12', '07/13', 'Today'],
      stroke: '#f59e0b', // gold/amber
      fill: 'url(#goldGrad)'
    },
    'followers': {
      points: [3100, 3150, 3220, 3300, 3410, 3490, 3580, 3680, 3750, 3840],
      dates: ['07/05', '07/06', '07/07', '07/08', '07/09', '07/10', '07/11', '07/12', '07/13', 'Today'],
      stroke: '#6366f1', // indigo
      fill: 'url(#indigoGrad)'
    },
    'revenue': {
      points: [240, 310, 290, 420, 510, 480, 560, 680, 620, 850],
      dates: ['07/05', '07/06', '07/07', '07/08', '07/09', '07/10', '07/11', '07/12', '07/13', 'Today'],
      stroke: '#10b981', // emerald
      fill: 'url(#emeraldGrad)'
    },
    'retention': {
      points: [78, 79, 81, 80, 82, 81, 83, 85, 84, 84.2],
      dates: ['07/05', '07/06', '07/07', '07/08', '07/09', '07/10', '07/11', '07/12', '07/13', 'Today'],
      stroke: '#f43f5e', // rose
      fill: 'url(#roseGrad)'
    }
  };

  const performanceRows: PerformanceRow[] = [
    { chapter: 'Ch. 342', title: 'The Bronze Cauldron Awakens', reads: 14200, likes: 3200, unlockedWith: 'Free', avgTime: '12m 40s', bounceRate: '4.2%' },
    { chapter: 'Ch. 343', title: 'Refining Spiritual Mud into Pills', reads: 12100, likes: 2840, unlockedWith: '15 Coins', avgTime: '14m 10s', bounceRate: '5.1%' },
    { chapter: 'Ch. 344', title: 'The Severed Meridian Shatters', reads: 10800, likes: 2450, unlockedWith: '15 Coins', avgTime: '11m 55s', bounceRate: '6.4%' },
    { chapter: 'Ch. 345', title: 'Master Lu Triggers the Lightning', reads: 9400, likes: 1980, unlockedWith: 'VIP Scroll', avgTime: '15m 30s', bounceRate: '7.2%' },
  ];

  // Map SVG coordinates based on values
  const activeData = chartData[activeMetric];
  const maxVal = Math.max(...activeData.points) * 1.15;
  const minVal = Math.min(...activeData.points) * 0.85;
  const svgWidth = 600;
  const svgHeight = 220;

  // Render path string
  const pointsX = activeData.points.map((val, idx) => (idx / (activeData.points.length - 1)) * svgWidth);
  const pointsY = activeData.points.map(val => {
    const ratio = (val - minVal) / (maxVal - minVal || 1);
    return svgHeight - (ratio * (svgHeight - 40) + 20); // offset padding
  });

  const linePath = pointsX.map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${x} ${pointsY[idx]}`).join(' ');
  const areaPath = `${linePath} L ${svgWidth} ${svgHeight} L 0 ${svgHeight} Z`;

  const triggerPayoutRequest = () => {
    if (payoutRequested) return;
    setPayoutRequested(true);
    onTriggerToast('gold', 'Spiritual Payout Manifested', 'A petition of $340.00 has been sent to the grand Sect Finance Treasury. Process completes in 24 hours.');
  };

  return (
    <div className="space-y-8">
      
      {/* 1. METRICS OVERVIEW STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {metrics.map((m) => {
          const IconComponent = m.icon;
          const isSelected = activeMetric === m.id;
          return (
            <button 
              key={m.id}
              onClick={() => setActiveMetric(m.id)}
              className={`p-4 bg-[var(--bg-secondary)] border hover:border-[var(--accent-purple)]/40 text-left rounded-2xl transition-all relative overflow-hidden group cursor-pointer ${
                isSelected ? 'border-[var(--accent-purple)] ring-1 ring-[var(--accent-purple)]/30 shadow-md shadow-[var(--accent-purple)]/5' : 'border-[var(--border-color)]'
              }`}
            >
              {isSelected && (
                <div className="absolute right-0 top-0 w-12 h-12 bg-linear-to-bl from-[var(--accent-purple)]/10 to-transparent pointer-events-none rounded-bl-full"></div>
              )}
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">{m.label}</span>
                <IconComponent className={`w-4 h-4 ${m.color}`} />
              </div>
              <h4 className="font-display font-black text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors leading-none">
                {m.value}
              </h4>
              <p className="text-[9px] text-[var(--text-secondary)] font-mono mt-1">{m.sub}</p>
            </button>
          );
        })}
      </div>

      {/* 2. MAIN DYNAMIC CHART WITH LIVE INTERACTIVITY */}
      <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-display font-black text-sm text-[var(--text-primary)] uppercase tracking-tight flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[var(--accent-gold)] animate-pulse" />
              Cultivation Progress Curve ({activeMetric.toUpperCase()})
            </h4>
            <p className="text-[10px] text-[var(--text-muted)]">Real-time spiritual aura trends synchronized with reader scroll scrolls.</p>
          </div>

          <div className="flex gap-2 text-[10px] font-bold">
            <button 
              onClick={() => setTimeRange('7d')}
              className={`px-2.5 py-1 rounded-md border cursor-pointer ${timeRange === '7d' ? 'bg-[var(--accent-purple)] text-white border-[var(--accent-purple)]' : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white'}`}
            >
              7 Days
            </button>
            <button 
              onClick={() => setTimeRange('30d')}
              className={`px-2.5 py-1 rounded-md border cursor-pointer ${timeRange === '30d' ? 'bg-[var(--accent-purple)] text-white border-[var(--accent-purple)]' : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white'}`}
            >
              30 Days
            </button>
            <button 
              onClick={() => setTimeRange('all')}
              className={`px-2.5 py-1 rounded-md border cursor-pointer ${timeRange === 'all' ? 'bg-[var(--accent-purple)] text-white border-[var(--accent-purple)]' : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white'}`}
            >
              Yearly Dao
            </button>
          </div>
        </div>

        {/* CUSTOM HIGH-FIDELITY SVG CANVAS CHART */}
        <div className="w-full bg-[var(--bg-secondary)]/30 border border-[var(--border-color)]/50 rounded-xl p-4 overflow-hidden">
          <div className="relative h-[240px] w-full">
            <svg 
              viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
              width="100%" 
              height="100%" 
              className="overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="indigoGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="roseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                </linearGradient>
                
                {/* Glow Filter */}
                <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1={svgHeight * 0.25} x2={svgWidth} y2={svgHeight * 0.25} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
              <line x1="0" y1={svgHeight * 0.5} x2={svgWidth} y2={svgHeight * 0.5} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
              <line x1="0" y1={svgHeight * 0.75} x2={svgWidth} y2={svgHeight * 0.75} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />

              {/* Area Gradient */}
              <path d={areaPath} fill={activeData.fill} />

              {/* Glowing Line Path */}
              <path 
                d={linePath} 
                fill="none" 
                stroke={activeData.stroke} 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                filter="url(#glow)"
              />

              {/* Node Interactive Circles */}
              {pointsX.map((x, idx) => (
                <g key={idx} className="group cursor-pointer">
                  <circle 
                    cx={x} 
                    cy={pointsY[idx]} 
                    r="5" 
                    fill="#ffffff" 
                    stroke={activeData.stroke} 
                    strokeWidth="2.5" 
                  />
                  <circle 
                    cx={x} 
                    cy={pointsY[idx]} 
                    r="10" 
                    fill={activeData.stroke} 
                    opacity="0" 
                    className="hover:opacity-20 transition-opacity"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Dates Scale */}
          <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] px-1 mt-2">
            {activeData.dates.map(date => <span key={date}>{date}</span>)}
          </div>
        </div>
      </div>

      {/* 3. REVENUE DASHBOARD ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Treasury Vault Stats Card */}
        <div className="md:col-span-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)] uppercase tracking-tight flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-[var(--accent-gold)]" />
              Imperial Revenue & Payouts Vault
            </h4>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[var(--bg-secondary)]/50 rounded-xl border border-[var(--border-color)]/30">
              <div>
                <p className="text-[9px] font-mono text-[var(--text-muted)] uppercase">Active Sponsors</p>
                <p className="font-display font-black text-base text-[var(--text-primary)] mt-0.5">{revenueSummary.activeSponsors} Disciples</p>
              </div>
              <div>
                <p className="text-[9px] font-mono text-[var(--text-muted)] uppercase">Paid Chapters</p>
                <p className="font-display font-black text-base text-[var(--text-primary)] mt-0.5">{revenueSummary.paidChapters}</p>
              </div>
              <div>
                <p className="text-[9px] font-mono text-[var(--text-muted)] uppercase">Tips/Donations</p>
                <p className="font-display font-black text-base text-[var(--text-primary)] mt-0.5">{revenueSummary.tipsDonations}</p>
              </div>
              <div>
                <p className="text-[9px] font-mono text-[var(--text-muted)] uppercase">Subscriptions</p>
                <p className="font-display font-black text-base text-[var(--text-primary)] mt-0.5">{revenueSummary.subscriptions}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-color)]/50 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-[9px] font-mono text-[var(--text-muted)] uppercase">Completed Payouts</p>
                <p className="font-display font-black text-sm text-emerald-400 mt-0.5">{revenueSummary.completedPayouts}</p>
              </div>
              <div className="w-px h-8 bg-[var(--border-color)]"></div>
              <div>
                <p className="text-[9px] font-mono text-[var(--text-muted)] uppercase">Sect Treasury Hold</p>
                <p className="font-display font-black text-sm text-amber-500 mt-0.5">{revenueSummary.pendingPayout}</p>
              </div>
            </div>

            <button 
              onClick={triggerPayoutRequest}
              disabled={payoutRequested}
              className={`w-full sm:w-auto px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 ${
                payoutRequested 
                  ? 'bg-zinc-800 border border-[var(--border-color)] text-zinc-500' 
                  : 'bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white shadow-md hover:scale-[1.02]'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              {payoutRequested ? "Payout Process Initiated" : "Request Spiritual Payout"}
            </button>
          </div>
        </div>

        {/* Sponsor Tier Breakdown Card */}
        <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4">
          <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Vanguard Sponsor Tiers
          </h4>
          
          <div className="space-y-2.5">
            <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]/50 rounded-xl flex items-center justify-between text-xs">
              <div>
                <p className="font-bold">Eldritch Cauldron Sage</p>
                <p className="text-[10px] text-[var(--text-muted)] font-mono">$15.00/month</p>
              </div>
              <span className="font-bold text-[var(--text-primary)]">85 sponsors</span>
            </div>
            
            <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]/50 rounded-xl flex items-center justify-between text-xs">
              <div>
                <p className="font-bold">Celestial Sword Pilgrim</p>
                <p className="text-[10px] text-[var(--text-muted)] font-mono">$25.00/month</p>
              </div>
              <span className="font-bold text-[var(--text-primary)]">42 sponsors</span>
            </div>

            <div className="p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)]/50 rounded-xl flex items-center justify-between text-xs">
              <div>
                <p className="font-bold">Swordsman Initiate</p>
                <p className="text-[10px] text-[var(--text-muted)] font-mono">$5.00/month</p>
              </div>
              <span className="font-bold text-[var(--text-primary)]">15 sponsors</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. CHAPTER PERFORMANCE INDEX LIST */}
      <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-4">
        <h4 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-widest flex items-center gap-1.5">
          <BarChart2 className="w-4 h-4 text-[var(--accent-purple)]" />
          Dao Scripture Chapter Performance Ledger
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-color)] text-[9px] uppercase font-mono text-[var(--text-muted)]">
                <th className="py-2 pl-2">Chapter Sequence</th>
                <th className="py-2">Sacred Chapter Title</th>
                <th className="py-2">Impression Reads</th>
                <th className="py-2">Likes / Heart Drops</th>
                <th className="py-2">Barrier Gate Type</th>
                <th className="py-2">Channeled Study Time</th>
                <th className="py-2 text-right pr-2">Bounce Dispersion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]/40 text-xs">
              {performanceRows.map((row) => (
                <tr key={row.chapter} className="hover:bg-[var(--bg-secondary)]/50 transition-colors">
                  <td className="py-2.5 pl-2 font-mono text-[var(--accent-gold)]">{row.chapter}</td>
                  <td className="py-2.5 font-bold text-[var(--text-primary)]">{row.title}</td>
                  <td className="py-2.5 font-mono">{row.reads.toLocaleString()}</td>
                  <td className="py-2.5 text-rose-400 font-mono flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-400/20" /> {row.likes.toLocaleString()}
                  </td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded-md font-mono text-[9px] font-bold ${
                      row.unlockedWith === 'Free' ? 'bg-zinc-800 text-zinc-400' :
                      row.unlockedWith.includes('Coins') ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                    }`}>
                      {row.unlockedWith}
                    </span>
                  </td>
                  <td className="py-2.5 font-mono text-[var(--text-secondary)]">{row.avgTime}</td>
                  <td className="py-2.5 text-right pr-2 text-red-400 font-mono">{row.bounceRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
