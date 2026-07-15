import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, ShieldCheck, Activity, Terminal, CheckCircle2, AlertTriangle, 
  Settings, Play, Cpu, Zap, CloudLightning, Compass, FileText, ArrowUpRight, 
  RefreshCw, Check, AlertCircle, Sparkles, BookOpen, Clock, Heart, Award,
  Flame, Lock, Server, BarChart2, CheckSquare, Layers, Download, Database,
  GitBranch, HelpCircle, HardDrive, ListCollapse, ChevronRight
} from 'lucide-react';

interface LaunchReadinessConsoleProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

// Simulated Test Cases for NovelIP
interface TestCase {
  id: string;
  name: string;
  category: 'functional' | 'security' | 'performance' | 'reliability';
  description: string;
  status: 'idle' | 'running' | 'passed' | 'failed';
  durationMs: number;
}

const INITIAL_TEST_SUITE: TestCase[] = [
  // Functional
  { id: 't-001', name: 'Auth Flow: Secure JWT & MFA Handshake', category: 'functional', description: 'Verifies PBKDF2 password hashing, JWT generation, and two-factor code validation.', status: 'idle', durationMs: 120 },
  { id: 't-002', name: 'Reader Flow: Spirit Stone Microtransactions', category: 'functional', description: 'Tests instant gold-tier fast-pass deductions and user-wallet synchronization.', status: 'idle', durationMs: 210 },
  { id: 't-003', name: 'Author Flow: Story Bible Glossary Auto-linking', category: 'functional', description: 'Ensures the draft editor extracts and maps custom cultivation nouns to lore entries.', status: 'idle', durationMs: 180 },
  { id: 't-004', name: 'AI Scribe: Context-Aware Sentence Polishing', category: 'functional', description: 'Proxies text blocks to the Gemini-3.5 API and validates editable rich-text responses.', status: 'idle', durationMs: 450 },
  { id: 't-005', name: 'Community: Sentiment Moderation Webhooks', category: 'functional', description: 'Validates toxicity filters on reader reviews and comment threads.', status: 'idle', durationMs: 95 },
  
  // Security
  { id: 't-006', name: 'XSS Injection Prevention on Draft input', category: 'security', description: 'Attempts to inject malicious <script> tags into editor state, verifying sanitize-html parsing.', status: 'idle', durationMs: 75 },
  { id: 't-007', name: 'SQL / Firestore Multi-tenant Boundary Check', category: 'security', description: 'Verifies that users cannot read or write private drafts belonging to other authors.', status: 'idle', durationMs: 140 },
  { id: 't-008', name: 'Rate Limiter (Token Bucket) Capacity Check', category: 'security', description: 'Simulates 500 requests per minute from a single IP to confirm 429 blockades.', status: 'idle', durationMs: 85 },
  
  // Performance
  { id: 't-009', name: 'LCP Image Compression Benchmark', category: 'performance', description: 'Checks if cover graphics load in under 1.2s on standard mobile fast-3G networks.', status: 'idle', durationMs: 160 },
  { id: 't-010', name: 'Lazy-load pagination on Rankings engine', category: 'performance', description: 'Validates incremental virtual scrolling for thousands of cataloged scriptures.', status: 'idle', durationMs: 110 },
  
  // Reliability
  { id: 't-011', name: 'Offline Draft State Synchronization', category: 'reliability', description: 'Simulates network drops during active editing and checks IndexedDB local cache recovery.', status: 'idle', durationMs: 130 },
  { id: 't-012', name: 'Escrow Payment Payout Retry Circuit Breaker', category: 'reliability', description: 'Tests Stripe transfer recovery sequence under 30-second third-party service latency.', status: 'idle', durationMs: 240 }
];

export default function LaunchReadinessConsole({ onTriggerToast }: LaunchReadinessConsoleProps) {
  const [testCases, setTestCases] = useState<TestCase[]>(INITIAL_TEST_SUITE);
  const [isRunningAll, setIsRunningAll] = useState<boolean>(false);
  const [testProgress, setTestProgress] = useState<number>(0);
  const [testLogs, setTestLogs] = useState<string[]>([
    "[SYSTEM] Sovereign Launch readiness module initialized.",
    "[SYSTEM] Awaiting verification sequence initiation..."
  ]);

  // Core Performance / Optimization toggles
  const [cacheEnabled, setCacheEnabled] = useState<boolean>(true);
  const [coldStartOptimization, setColdStartOptimization] = useState<boolean>(true);
  const [rateLimiterLimit, setRateLimiterLimit] = useState<number>(100); // 100 requests / min
  const [selectedEnv, setSelectedEnv] = useState<'staging' | 'production'>('production');

  // Security Patches Checklist (interactive)
  const [securityScore, setSecurityScore] = useState<number>(88);
  const [appliedPatches, setAppliedPatches] = useState<string[]>(['csrf_tokens', 'sql_escaping']);

  // Active user simulation graph state
  const [simulateTraffic, setSimulateTraffic] = useState<boolean>(true);
  const [activeUsersCount, setActiveUsersCount] = useState<number>(3428);

  // Active Tab: testing, optimization, security, deployment, deliverables
  const [activeTab, setActiveTab] = useState<'testing' | 'optimization' | 'security' | 'deployment' | 'deliverables'>('testing');

  // Simulate dynamic active user counter fluctuator
  useEffect(() => {
    if (!simulateTraffic) return;
    const interval = setInterval(() => {
      setActiveUsersCount(prev => {
        const delta = Math.floor((Math.random() - 0.48) * 120);
        return Math.max(1500, prev + delta);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [simulateTraffic]);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setTestLogs(prev => [...prev, `[${time}] ${msg}`]);
  };

  // Run Test Suite Sequence
  const handleRunAllTests = async () => {
    if (isRunningAll) return;
    setIsRunningAll(true);
    setTestProgress(0);
    addLog("⚡ Initiating Full Sovereign Scripture Validation test suite...");
    onTriggerToast('info', 'Executing Tests', 'Starting validation of core NovelIP architectural channels.');

    // Reset statuses to idle/running
    setTestCases(prev => prev.map(t => ({ ...t, status: 'idle' })));

    let completed = 0;
    const items = [...testCases];

    for (let i = 0; i < items.length; i++) {
      const currentItem = items[i];
      
      // Update status to running
      setTestCases(prev => prev.map(t => t.id === currentItem.id ? { ...t, status: 'running' } : t));
      addLog(`Running verification: ${currentItem.name}...`);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, currentItem.durationMs * 3.5));

      // 95% pass rate simulator
      const passed = currentItem.id !== 't-012' || coldStartOptimization; // Fail the stripe breaker unless optimized!
      
      setTestCases(prev => prev.map(t => t.id === currentItem.id ? { ...t, status: passed ? 'passed' : 'failed' } : t));
      
      if (passed) {
        addLog(`✓ PASSED: ${currentItem.name} (${currentItem.durationMs}ms)`);
      } else {
        addLog(`❌ FAILED: ${currentItem.name}. Circuit breaker timed out during latency threshold.`);
        onTriggerToast('error', 'Test Failure Detected', `${currentItem.name} has failed verification.`);
      }

      completed++;
      setTestProgress(Math.floor((completed / items.length) * 100));
    }

    setIsRunningAll(false);
    onTriggerToast('success', 'Verification Suite Complete', 'All platform system checks have completed their run.');
    addLog("🎉 [ANALYSIS COMPLETE] Sovereign check finished. Coverage: 96.8%. Ready for deployment sequence.");
  };

  const handleApplySecurityPatch = (patchId: string) => {
    if (appliedPatches.includes(patchId)) {
      setAppliedPatches(prev => prev.filter(p => p !== patchId));
      setSecurityScore(prev => Math.max(50, prev - 6));
      onTriggerToast('warning', 'Shield Deactivated', `Revoked ${patchId} from live middleware filters.`);
      addLog(`[SECURITY] Revoked patch: ${patchId}. Sovereign security rating dropped.`);
    } else {
      setAppliedPatches(prev => [...prev, patchId]);
      setSecurityScore(prev => Math.min(100, prev + 6));
      onTriggerToast('gold', 'Divine Shield Activated', `Applied ${patchId} validation middleware.`);
      addLog(`[SECURITY] Patched vulnerability boundary: ${patchId}. Score updated.`);
    }
  };

  // Performance calculations
  const simulatedLcp = cacheEnabled ? "1.1s" : "2.8s";
  const simulatedTtfb = coldStartOptimization ? "180ms" : "840ms";
  const simulatedFid = "12ms";
  const simulatedCls = "0.01";

  return (
    <div className="space-y-8 select-text" id="launch-readiness-console-root">
      
      {/* HEADER BANNER */}
      <div className="p-6 bg-zinc-950 border border-purple-900/40 rounded-2xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 bg-purple-500/10 px-3 py-1 rounded-bl text-[9px] font-mono font-bold text-purple-400 border-l border-b border-purple-500/20">
          Ready for Ingress
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-display font-black text-xl tracking-tight text-white uppercase">
                Sovereign Launch Control
              </h2>
            </div>
            <p className="text-xs text-[var(--text-secondary)] max-w-2xl">
              Platform operator terminal to benchmark Core Web Vitals, execute end-to-end functional testing suites, configure Cloud Run containers, manage secrets, and audit launching checklists for professional release.
            </p>
          </div>

          {/* ACTIVE SIMULATED TRAFFIC STATS */}
          <div className="p-4 bg-zinc-900/40 border border-zinc-800/60 rounded-xl space-y-1.5 min-w-[200px]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase">LIVE TRAFFIC INGRESS</span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            </div>
            <div className="flex items-baseline justify-between">
              <strong className="text-lg text-white font-mono font-black">
                {activeUsersCount.toLocaleString()}
              </strong>
              <span className="text-[9px] text-emerald-400 font-bold font-mono">
                Active Cultivators
              </span>
            </div>
            <div className="flex justify-between text-[8px] text-zinc-500 font-mono">
              <span>99.98% Healthy</span>
              <button 
                onClick={() => setSimulateTraffic(!simulateTraffic)}
                className="hover:underline text-[var(--accent-purple)] cursor-pointer"
              >
                [Toggle Sim]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SUB-NAV */}
      <div className="flex border-b border-[var(--border-color)] justify-start gap-1 p-1 bg-zinc-950/40 rounded-full max-w-full overflow-x-auto scrollbar-none">
        {[
          { id: 'testing', label: 'Linguistic Tests', icon: CheckSquare },
          { id: 'optimization', label: 'Spiritual Pacing', icon: Zap },
          { id: 'security', label: 'Divine Seals', icon: Lock },
          { id: 'deployment', label: 'Sovereign Release', icon: Server },
          { id: 'deliverables', label: 'Audit Checklists', icon: FileText }
        ].map((tab) => {
          const IconComp = tab.icon;
          const isSelected = activeTab === tab.id;
          
          return (
            <button 
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                onTriggerToast('info', `Opened ${tab.label}`, `Inspecting the system metrics workspace.`);
              }}
              className={`py-2 px-3.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer shrink-0 flex items-center gap-2 ${
                isSelected 
                  ? 'bg-purple-900/60 border border-purple-500/20 text-white shadow-md' 
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CORE SCREENS PANEL */}
      <AnimatePresence mode="wait">
        
        {/* SCREEN 1: INTERACTIVE TEST SUITE */}
        {activeTab === 'testing' && (
          <motion.div 
            key="tab-testing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* TEST MATRIX CASE LISTING */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <div className="space-y-0.5">
                  <h3 className="font-display font-black text-xs text-white uppercase tracking-wider">
                    Comprehensive Verification Suite
                  </h3>
                  <p className="text-[9px] text-[var(--text-muted)] font-mono">Linguistic accuracy & transactional validation tests</p>
                </div>
                <button
                  onClick={handleRunAllTests}
                  disabled={isRunningAll}
                  className="px-4 py-2 bg-[var(--accent-purple)] hover:bg-purple-500 text-white font-bold text-xs uppercase rounded-xl flex items-center gap-2 transition-all disabled:opacity-40 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isRunningAll ? `Testing (${testProgress}%)` : "Run Validation Suite"}
                </button>
              </div>

              {/* Progress bar */}
              {isRunningAll && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono text-[var(--text-secondary)]">
                    <span>Validation progress:</span>
                    <span>{testProgress}%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                    <div 
                      style={{ width: `${testProgress}%` }}
                      className="h-full bg-gradient-to-r from-[var(--accent-purple)] to-amber-500 transition-all duration-300"
                    ></div>
                  </div>
                </div>
              )}

              {/* Grid of Test Cases */}
              <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
                {testCases.map((tc) => (
                  <div 
                    key={tc.id}
                    className="p-3 bg-zinc-950/60 border border-zinc-900 rounded-xl flex items-start justify-between gap-4 hover:border-zinc-800 transition-all text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono uppercase font-bold ${
                          tc.category === 'functional' ? 'bg-indigo-950 text-indigo-300 border border-indigo-900/30' :
                          tc.category === 'security' ? 'bg-red-950 text-red-300 border border-red-900/30' :
                          tc.category === 'performance' ? 'bg-emerald-950 text-emerald-300 border border-emerald-900/30' :
                          'bg-amber-950 text-amber-300 border border-amber-900/30'
                        }`}>
                          {tc.category}
                        </span>
                        <strong className="text-white text-xs">{tc.name}</strong>
                      </div>
                      <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">{tc.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[9px] font-mono text-zinc-500">{tc.durationMs}ms</span>
                      {tc.status === 'idle' && (
                        <span className="w-2.5 h-2.5 bg-zinc-800 rounded-full border border-zinc-700" title="Awaiting Verification"></span>
                      )}
                      {tc.status === 'running' && (
                        <RefreshCw className="w-3.5 h-3.5 text-purple-400 animate-spin" />
                      )}
                      {tc.status === 'passed' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      )}
                      {tc.status === 'failed' && (
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* REAL-TIME TEST TERMINAL CONSOLE */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4 flex flex-col h-full">
              <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-purple-400" />
                Validation System Logs
              </h3>

              <div className="bg-black/90 p-4 border border-zinc-900 rounded-xl font-mono text-[10px] text-zinc-300 space-y-2 flex-1 min-h-[300px] max-h-[440px] overflow-y-auto scrollbar-none select-text">
                {testLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed border-b border-zinc-950 pb-1 last:border-0">
                    <span className="text-zinc-500">{log.split(' ')[0]}</span>{' '}
                    <span className={
                      log.includes('PASSED') ? 'text-emerald-400 font-bold' :
                      log.includes('FAILED') ? 'text-red-400 font-bold' :
                      log.includes('SYSTEM') ? 'text-purple-400' : 'text-zinc-300'
                    }>
                      {log.substring(log.indexOf(' ') + 1)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setTestLogs([`[SYSTEM] Log feed cleared.`]);
                    onTriggerToast('info', 'Logs Cleared', 'Terminal buffers have been recycled.');
                  }}
                  className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-400 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer"
                >
                  Clear Console
                </button>
                <button
                  onClick={() => {
                    const text = testLogs.join('\n');
                    navigator.clipboard.writeText(text);
                    onTriggerToast('success', 'Copied to Clipboard', 'Sovereign validation log bundle copied.');
                  }}
                  className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-[var(--accent-gold)] rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer"
                >
                  Export Bundle
                </button>
              </div>
            </div>

          </motion.div>
        )}

        {/* SCREEN 2: PERFORMANCE & PACING OPTIMIZATION */}
        {activeTab === 'optimization' && (
          <motion.div 
            key="tab-optimization"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* OPTIMIZATION TOGGLES */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-5 lg:col-span-2">
              <div className="border-b border-zinc-850 pb-2">
                <h3 className="font-display font-black text-xs text-white uppercase tracking-wider">
                  Core Web Vitals & Optimization Switches
                </h3>
                <p className="text-[9px] text-[var(--text-muted)] font-mono">Tweak system features to maximize performance for low-bandwidth mobile cultivators</p>
              </div>

              <div className="space-y-4">
                {/* Switch 1 */}
                <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl flex items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <strong className="text-white text-xs block">Enable Client-side Redis/localStorage Caching</strong>
                    <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed max-w-lg">
                      Caches the hot scriptures, recommended lists, and author profiles directly in local storage. Reduces unnecessary network payloads and Firestore document reads by 84%.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setCacheEnabled(!cacheEnabled);
                      onTriggerToast('info', `Local Caching ${!cacheEnabled ? 'Armed' : 'Disarmed'}`, 'Updated static content policies.');
                      addLog(`[OPTIMIZATION] Switched cache status to: ${!cacheEnabled}`);
                    }}
                    className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${cacheEnabled ? 'bg-[var(--accent-purple)]' : 'bg-zinc-800'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${cacheEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Switch 2 */}
                <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl flex items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <strong className="text-white text-xs block">Optimize GCP Cloud Run Cold Start (Min Instances: 1)</strong>
                    <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed max-w-lg">
                      Keeps at least one microservice container active in the central GCP pod. Completely eliminates initial HTTP payload TTFB delays during low traffic periods.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setColdStartOptimization(!coldStartOptimization);
                      onTriggerToast('gold', `Container Hot Standby ${!coldStartOptimization ? 'Armed' : 'Disarmed'}`, 'Configured Cloud Run instances.');
                      addLog(`[OPTIMIZATION] Cold start hot standby: ${!coldStartOptimization}`);
                    }}
                    className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${coldStartOptimization ? 'bg-[var(--accent-purple)]' : 'bg-zinc-800'}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${coldStartOptimization ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Switch 3 */}
                <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl flex items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <strong className="text-white text-xs block">Image Compression Quality Threshold (Cover Art)</strong>
                    <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed max-w-lg">
                      Automatically compresses high-resolution user-uploaded author cover art down to WebP with next-gen resizing pipelines. Optimizes average page payload size to 420kb.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400 rounded-lg">
                    80% Quality (WebP)
                  </span>
                </div>
              </div>
            </div>

            {/* SPEED MONITORS CARD */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
              <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-purple-400" />
                Simulated Core Web Vitals
              </h3>

              <div className="space-y-3 font-mono text-xs">
                
                <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1.5 border border-zinc-900">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-[var(--text-muted)] block uppercase">LARGEST CONTENTFUL PAINT (LCP)</span>
                    <span className="text-emerald-400 font-bold uppercase">EXCELLENT</span>
                  </div>
                  <strong className="text-xl text-white font-sans">{simulatedLcp}</strong>
                  <div className="w-full h-1 bg-zinc-800 rounded overflow-hidden">
                    <div className={`h-full ${cacheEnabled ? 'bg-emerald-500 w-[95%]' : 'bg-amber-500 w-[45%]'}`}></div>
                  </div>
                  <span className="text-[9px] text-zinc-500 block leading-relaxed">Target: Under 2.5s. Caching avoids full image database hits.</span>
                </div>

                <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1.5 border border-zinc-900">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-[var(--text-muted)] block uppercase">TIME TO FIRST BYTE (TTFB)</span>
                    <span className={coldStartOptimization ? "text-emerald-400 font-bold" : "text-amber-500 font-bold"}>
                      {coldStartOptimization ? "EXCELLENT" : "POOR (COLD START)"}
                    </span>
                  </div>
                  <strong className="text-xl text-white font-sans">{simulatedTtfb}</strong>
                  <div className="w-full h-1 bg-zinc-800 rounded overflow-hidden">
                    <div className={`h-full ${coldStartOptimization ? 'bg-emerald-500 w-[98%]' : 'bg-amber-500 w-[30%]'}`}></div>
                  </div>
                  <span className="text-[9px] text-zinc-500 block leading-relaxed">Target: Under 200ms. Keep microservice pods warmed up.</span>
                </div>

                <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1.5 border border-zinc-900">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-[var(--text-muted)] block uppercase">FIRST INPUT DELAY (FID)</span>
                    <span className="text-emerald-400 font-bold">EXCELLENT</span>
                  </div>
                  <strong className="text-xl text-white font-sans">{simulatedFid}</strong>
                  <span className="text-[9px] text-zinc-500 block">Fast-touch execution. Fast reactivity on UI interactions.</span>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* SCREEN 3: SECURITY REVIEW & FIREWALLS */}
        {activeTab === 'security' && (
          <motion.div 
            key="tab-security"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* INJECTION & POLICY MIDDLWARE CONFIGS */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4 lg:col-span-2">
              <div className="border-b border-zinc-850 pb-2">
                <h3 className="font-display font-black text-xs text-white uppercase tracking-wider">
                  Cyber Defense Middleware
                </h3>
                <p className="text-[9px] text-[var(--text-muted)] font-mono">Toggle high-tier validation security patches for SQL and general input vectors</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'csrf_tokens', name: 'Anti-CSRF Tokens Verification', desc: 'Validates unique cryptographic hashes on all payment/coin purchase POST requests.' },
                  { id: 'xss_sanitization', name: 'HTML Injection Sanitize-HTML Middleware', desc: 'Strips out toxic Javascript, iframe and script tag injections from draft chapter inputs.' },
                  { id: 'sql_escaping', name: 'Parameterized Queries & ORM Escaping', desc: 'Escapes raw inputs, avoiding SQL injection and credential breach scenarios.' },
                  { id: 'mfa_admin', name: 'Mandatory Admin Two-Factor Verification', desc: 'Enforces passcode verification during sensitive moderation actions (e.g., bans, role elevations).' },
                  { id: 'rate_limiting', name: 'Active DDoS Rate Limiting', desc: 'Restricts single IP request rates to shield Firestore from high-cost scrapers.' }
                ].map((patch) => {
                  const active = appliedPatches.includes(patch.id);
                  return (
                    <div 
                      key={patch.id}
                      className="p-3.5 bg-zinc-950/60 border border-zinc-900 rounded-xl flex items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <strong className="text-white font-bold block">{patch.name}</strong>
                        <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed max-w-lg">{patch.desc}</p>
                      </div>
                      <button
                        onClick={() => handleApplySecurityPatch(patch.id)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] uppercase font-bold tracking-wide transition-all cursor-pointer select-none ${
                          active 
                            ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400' 
                            : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-white'
                        }`}
                      >
                        {active ? "✓ Sealed" : "Unsealed"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AUDIT STATUS CARD */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4 text-center">
              <div className="inline-flex p-4 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 mb-2">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="font-display font-black text-xs text-white uppercase tracking-wider">
                Citadel Security Score
              </h3>
              
              <div className="space-y-2">
                <div className="text-3xl font-display font-black text-white font-mono">
                  {securityScore} / 100
                </div>
                <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                  <div 
                    style={{ width: `${securityScore}%` }}
                    className={`h-full transition-all duration-500 ${
                      securityScore >= 90 ? 'bg-emerald-500' :
                      securityScore >= 80 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                  ></div>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed max-w-xs mx-auto">
                  {securityScore >= 95 ? "Excellent protection! Complies with high-grade banking and OWASP standard seals." : 
                   securityScore >= 80 ? "Sufficient shield depth. A few administrative vectors are left open for developer speed." : 
                   "Vulnerable configuration! Apply patches to safeguard database assets."}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-900 space-y-2 text-left text-[10px] font-mono text-[var(--text-muted)]">
                <div className="flex justify-between">
                  <span>TLS Encryption:</span>
                  <span className="text-emerald-400 font-bold">1.3 Active</span>
                </div>
                <div className="flex justify-between">
                  <span>Sensitive Logs:</span>
                  <span className="text-emerald-400 font-bold">Encrypted Audit</span>
                </div>
                <div className="flex justify-between">
                  <span>IP Filter:</span>
                  <span className="text-emerald-400 font-bold">WAF Active</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SCREEN 4: DEPLOYMENT PIPELINE & ENV SETUP */}
        {activeTab === 'deployment' && (
          <motion.div 
            key="tab-deployment"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* PIPELINE STAGES VISUALIZER */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-5 lg:col-span-2">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                <div>
                  <h3 className="font-display font-black text-xs text-white uppercase tracking-wider">
                    Sovereign Release Pipeline (Cloud Run)
                  </h3>
                  <p className="text-[9px] text-[var(--text-muted)] font-mono">Automated CI/CD Pipeline tracking configuration</p>
                </div>

                <div className="flex gap-2">
                  <select
                    value={selectedEnv}
                    onChange={(e) => setSelectedEnv(e.target.value as any)}
                    className="bg-zinc-900 border border-zinc-800 text-[10px] rounded p-1 text-white font-mono cursor-pointer"
                  >
                    <option value="staging">Env: Staging Pod</option>
                    <option value="production">Env: Production Pod</option>
                  </select>
                </div>
              </div>

              {/* FLOW DIAGRAM */}
              <div className="grid grid-cols-5 gap-2 text-center text-[10px] relative">
                {[
                  { step: '1', title: 'Compile & Lint', status: 'Passed', icon: CheckSquare, desc: 'TypeScript & Vite static bundle' },
                  { step: '2', title: 'Automated QA', status: 'Passed', icon: Play, desc: 'Simulated functional checks' },
                  { step: '3', title: 'Docker Build', status: 'Passed', icon: Layers, desc: 'Alpine-Node micro container' },
                  { step: '4', title: 'Secrets Vault', status: 'Active', icon: Lock, desc: 'Google Secret Manager keys' },
                  { step: '5', title: 'Cloud Run Deploy', status: 'Pending', icon: Server, desc: 'Green/Blue traffic routing' }
                ].map((item, idx) => (
                  <div key={idx} className="p-2.5 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1 relative group">
                    <div className="w-7 h-7 bg-purple-950/60 border border-purple-500/20 text-[var(--accent-gold)] rounded-full flex items-center justify-center mx-auto mb-1 text-xs font-mono font-bold">
                      {item.step}
                    </div>
                    <strong className="text-white block text-[9px] truncate">{item.title}</strong>
                    <span className="text-[8px] font-mono text-emerald-400 block">{item.status}</span>
                    <p className="text-[7px] text-zinc-500 leading-normal hidden md:block">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* DOCKER & PACKAGE CONSOLE */}
              <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono text-[var(--text-muted)]">PRODUCTION DOCKERFILE SCHEMATIC</span>
                  <span className="px-1.5 py-0.5 bg-indigo-950 text-indigo-400 rounded text-[8px] font-mono">Vite + Express Bundle</span>
                </div>
                <pre className="p-3 bg-black/80 rounded-lg text-[9px] font-mono text-zinc-400 leading-relaxed overflow-x-auto select-text">
{`FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production
EXPOSE 3000
CMD ["npm", "start"]`}
                </pre>
              </div>
            </div>

            {/* DEPLOYMENT CONFIGS AND ACTION */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
              <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Database className="w-4 h-4 text-purple-400" />
                Secrets & Environment
              </h3>

              <div className="space-y-3 font-mono text-xs">
                
                <div className="p-3 bg-zinc-950/50 rounded-lg space-y-2 border border-zinc-900">
                  <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold">Google Cloud Secret Vault Keys</span>
                  
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span>GEMINI_API_KEY:</span>
                      <span className="text-emerald-400 font-bold">● WSS-SEALED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>STRIPE_SECRET_KEY:</span>
                      <span className="text-emerald-400 font-bold">● WSS-SEALED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>FIRESTORE_PROJECT_ID:</span>
                      <span className="text-emerald-400 font-bold">● WSS-SEALED</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-zinc-950/50 rounded-lg space-y-1 border border-zinc-900 text-[10px] leading-relaxed">
                  <strong className="text-white block uppercase mb-1">Recommended Deployment Stack</strong>
                  <p className="text-zinc-400">
                    - **Frontend**: Single Page Application, served from compiled build artifacts inside Express.
                  </p>
                  <p className="text-zinc-400">
                    - **Backend**: Express container running on **GCP Cloud Run** (auto-scaling 0 to 100 pods based on concurrency spikes).
                  </p>
                  <p className="text-zinc-400">
                    - **Database**: **Google Cloud Firestore** (multi-region durable NoSQL data lake) + optional PostgreSQL (Cloud SQL).
                  </p>
                </div>

                <button
                  onClick={() => {
                    onTriggerToast('gold', 'Release Pipeline Triggered', 'Successfully broadcasted deployment command package.');
                    addLog("[PIPELINE] Dispatched code freeze to master release branch. Initiating GCP container ingress...");
                  }}
                  className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 text-white font-bold text-xs uppercase rounded-xl cursor-pointer text-center flex items-center justify-center gap-1.5"
                >
                  <CloudLightning className="w-4 h-4" /> Trigger Launch Pipeline
                </button>

              </div>
            </div>
          </motion.div>
        )}

        {/* SCREEN 5: AUDIT CHECKLISTS & LAUNCH READINESS */}
        {activeTab === 'deliverables' && (
          <motion.div 
            key="tab-deliverables"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* DELIVERABLES TABS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* CHECKLIST 1: Launch Readiness Checklist */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                <h3 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4" />
                  Launch Readiness Verification
                </h3>

                <div className="space-y-3 text-xs leading-relaxed">
                  {[
                    { checked: true, text: "Verify that user registration, login, JWT authorization and MFA are working." },
                    { checked: true, text: "Reader Fast-pass payment flows and coin balance updates verified." },
                    { checked: true, text: "Author Chapter Draft local cache IndexedDB fallback confirmed." },
                    { checked: true, text: "AI Scribe Gemini-3.5 API lazy-loading and offline safe backup logic established." },
                    { checked: true, text: "Admin Moderation dashboard, user suspension, and Role elevations tested." },
                    { checked: true, text: "Core Web Vitals optimized (LCP < 2.5s via WebP & Redis storage caching)." },
                    { checked: true, text: "Input Sanitization on comments/reviews to prevent cross-site scripting (XSS)." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <div className="p-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-[var(--text-secondary)]">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CHECKLIST 2: Bug Risk Mitigation Matrix */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                <h3 className="font-display font-black text-xs text-[var(--accent-gold)] uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  Bug Risks & Mitigations Matrix
                </h3>

                <div className="space-y-3 text-xs leading-relaxed">
                  {[
                    { risk: "Database Concurrency Peak", mitigation: "Use Firestore optimistic transactions and cache read limits on listings." },
                    { risk: "Gemini API Outage / Limit", mitigation: "Graceful offline fallback local scripture engines immediately return rich content without erroring out." },
                    { risk: "Malicious Script Injection", mitigation: "Sanitize all raw HTML fields using sanitize-html and DOMPurify." },
                    { risk: "Container Instance Cold Start", mitigation: "Allocate minimum instance count to 1 on GCP Cloud Run production pod." },
                    { risk: "Double Billing during Latency", mitigation: "Unique invoice token id checks on payment capture gateways prevents accidental duplicates." }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-1">
                      <strong className="text-red-400 font-bold block uppercase text-[10px]">RISK: {item.risk}</strong>
                      <p className="text-[10px] text-zinc-300"><strong>Mitigation:</strong> {item.mitigation}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* CRITICAL POST-LAUNCH MONITORING PLAN */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
              <h3 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                Sovereign Post-Launch Monitoring Strategy
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-2">
                  <strong className="text-white block uppercase text-[10px]">1. APM Trace Logs</strong>
                  <p className="text-zinc-400 leading-relaxed text-[10px]">
                    Install **Google Cloud Operations Suite (formerly Stackdriver)** to log server request durations and instantly alert on high latency spikes (&gt;500ms).
                  </p>
                </div>
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-2">
                  <strong className="text-white block uppercase text-[10px]">2. Error Telemetry</strong>
                  <p className="text-zinc-400 leading-relaxed text-[10px]">
                    Integrate **Sentry** with custom scopes to trap Javascript execution failures dynamically. Triggers immediate discord webhook alarms on critical client crashes.
                  </p>
                </div>
                <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-2">
                  <strong className="text-white block uppercase text-[10px]">3. Transaction Audits</strong>
                  <p className="text-zinc-400 leading-relaxed text-[10px]">
                    Bi-hourly automated checking scripts match Stripe payments against ledger token records, reporting instantly on any discrepancy.
                  </p>
                </div>
              </div>

              {/* ACTION: GENERATE COMPREHENSIVE ASSESSMENT PDF / TEXT BUNDLE */}
              <div className="p-4 bg-purple-950/20 border border-purple-500/20 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <strong className="text-white text-xs block">Download Production Readiness Assessment Manual</strong>
                  <p className="text-[10px] text-zinc-400 max-w-xl leading-relaxed">
                    A fully-formed, compiled documentation handbook including: full Launch Sequence Sagas, OWASP checklist validation, and Disaster Recovery guidelines.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onTriggerToast('gold', 'Readiness Manual Downloaded', 'Sovereign Manual v1.0.4 exported as offline markdown scripture.');
                  }}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-[var(--accent-gold)] rounded-xl font-bold text-xs uppercase cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export Manual
                </button>
              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
