import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Lock, User, Sparkles, Check, AlertCircle, ArrowRight, 
  RotateCw, Key, ShieldCheck, Heart, PenTool, BookOpen, 
  Upload, Compass, RefreshCw, Eye, EyeOff, Globe, LogOut
} from 'lucide-react';
import { ToastMessage } from '../types';

interface AuthShowcaseProps {
  onTriggerToast: (type: ToastMessage['type'], title: string, desc: string) => void;
}

interface UserSession {
  email: string;
  username: string;
  displayName: string;
  role: 'reader' | 'author';
  avatar: string;
  bio: string;
  preferredGenres: string[];
  onboardingDone: boolean;
  verified: boolean;
}

const PRESET_AVATARS = [
  { id: 'elder', label: 'Immortal Elder', emoji: '🧙‍♂️', color: 'bg-indigo-900 border-indigo-400' },
  { id: 'alchemist', label: 'Celestial Alchemist', emoji: '🧑‍🔬', color: 'bg-amber-950 border-amber-500' },
  { id: 'beast', label: 'Beast Tamer', emoji: '🦁', color: 'bg-emerald-950 border-emerald-500' },
  { id: 'sword', label: 'Sword Sovereign', emoji: '⚔️', color: 'bg-slate-900 border-slate-400' },
  { id: 'spirit', label: 'Spiritual Fairy', emoji: '🧚‍♀️', color: 'bg-purple-950 border-purple-400' },
  { id: 'royal', label: 'Dynasty Monarch', emoji: '👑', color: 'bg-rose-950 border-rose-500' },
];

const ONBOARDING_GENRES = [
  'Xianxia', 'Xuanhuan', 'Wuxia', 'Fantasy', 'Sci-Fi', 
  'Romance', 'Historical', 'Adventure', 'Slice of Life'
];

export default function AuthShowcase({ onTriggerToast }: AuthShowcaseProps) {
  // Authentication Views: 'signin' | 'signup' | 'forgot' | 'verify' | 'reader-onboarding' | 'author-onboarding' | 'profile-setup' | 'profile'
  const [currentView, setCurrentView] = useState<'signin' | 'signup' | 'forgot' | 'verify' | 'reader-onboarding' | 'author-onboarding' | 'profile-setup' | 'profile'>('signin');
  
  // Active Logged-in User Session (persistently simulated)
  const [user, setUser] = useState<UserSession | null>(null);
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sign In inputs
  const [loginIdent, setLoginIdent] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Sign Up inputs
  const [regEmail, setRegEmail] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regDisplayName, setRegDisplayName] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirmPass, setRegConfirmPass] = useState('');
  const [regRole, setRegRole] = useState<'reader' | 'author'>('reader');
  const [regConsent, setRegConsent] = useState(false);

  // Forgot Password inputs
  const [forgotEmail, setForgotEmail] = useState('');
  const [isResetSent, setIsResetSent] = useState(false);

  // Verification code counter & value
  const [verificationCode, setVerificationCode] = useState('');
  const [verifyTimer, setVerifyTimer] = useState(60);

  // Profile Setup / Onboarding values
  const [profileAvatar, setProfileAvatar] = useState('elder');
  const [profileBio, setProfileBio] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [authorChoice, setAuthorChoice] = useState<'now' | 'explore'>('explore');

  // Trigger countdown timer for verification
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentView === 'verify' && verifyTimer > 0) {
      interval = setInterval(() => {
        setVerifyTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentView, verifyTimer]);

  // Real-time strength calculation for register password
  const getPasswordStrength = () => {
    if (!regPass) return { label: 'Empty', score: 0, color: 'bg-zinc-800' };
    let score = 0;
    if (regPass.length >= 8) score += 1;
    if (/[A-Z]/.test(regPass)) score += 1;
    if (/[0-9]/.test(regPass)) score += 1;
    if (/[^A-Za-z0-9]/.test(regPass)) score += 1;

    switch (score) {
      case 1: return { label: 'Fragile Mortal', score: 25, color: 'bg-red-500' };
      case 2: return { label: 'Qi Condensation', score: 50, color: 'bg-amber-500' };
      case 3: return { label: 'Core Formation', score: 75, color: 'bg-indigo-500' };
      case 4: return { label: 'Immortal Sovereign', score: 100, color: 'bg-emerald-500 text-shadow-emerald' };
      default: return { label: 'Fragile Mortal', score: 10, color: 'bg-red-500' };
    }
  };

  // Live registration validations
  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isUsernameValid = (username: string) => /^[a-zA-Z0-9_]{4,15}$/.test(username);

  // Handle registration action
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailValid(regEmail)) {
      onTriggerToast('error', 'Invalid Spiritual Scroll', 'Please provide a valid mortal email format.');
      return;
    }
    if (!isUsernameValid(regUsername)) {
      onTriggerToast('error', 'Illegal Name Seal', 'Username must be 4-15 characters, alphanumeric or underscores.');
      return;
    }
    if (regPass.length < 8) {
      onTriggerToast('error', 'Core Condensation Weak', 'Your password must be at least 8 elements long.');
      return;
    }
    if (regPass !== regConfirmPass) {
      onTriggerToast('error', 'Chakra Misalignment', 'The passwords provided do not align.');
      return;
    }
    if (!regConsent) {
      onTriggerToast('error', 'Dao Covenant Rejected', 'You must agree to the Terms of the Sovereign Sovereignty.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Generate initial session state
      const initialUser: UserSession = {
        email: regEmail,
        username: regUsername,
        displayName: regDisplayName || regUsername,
        role: regRole,
        avatar: 'elder',
        bio: '',
        preferredGenres: [],
        onboardingDone: false,
        verified: false
      };
      setUser(initialUser);
      onTriggerToast('success', 'Sect Seal Initialized', 'Verification rune dispatched to your spiritual coordinates!');
      setCurrentView('verify');
    }, 1500);
  };

  // Handle simulated login
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdent) {
      onTriggerToast('error', 'Missing Seal ID', 'Provide your email or username to authenticate.');
      return;
    }
    if (loginPass.length < 6) {
      onTriggerToast('error', 'Core Meridian Refused', 'Incorrect password complexity. Try again.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Simulate real master account log in or register fallback
      const resolvedUser: UserSession = {
        email: loginIdent.includes('@') ? loginIdent : 'daoist.master@novelip.com',
        username: loginIdent.includes('@') ? loginIdent.split('@')[0] : loginIdent,
        displayName: loginIdent.includes('@') ? loginIdent.split('@')[0] : 'Sovereign Elder',
        role: 'author',
        avatar: 'sword',
        bio: 'Refining scriptures since the ancient primeval age.',
        preferredGenres: ['Xianxia', 'Xuanhuan'],
        onboardingDone: true,
        verified: true
      };
      setUser(resolvedUser);
      onTriggerToast('success', 'Core Meridian Aligned', `Welcome back, Master ${resolvedUser.displayName}!`);
      setCurrentView('profile');
    }, 1200);
  };

  // Handle verification screen
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length !== 6) {
      onTriggerToast('error', 'Broken Core Seal', 'Please enter the exact 6-digit spiritual code.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (user) {
        const updatedUser = { ...user, verified: true };
        setUser(updatedUser);
        onTriggerToast('success', 'Ascension Verified', 'Your spiritual node is fully authorized.');
        setCurrentView('profile-setup');
      }
    }, 1200);
  };

  // Resend verification trigger
  const triggerResend = () => {
    setVerifyTimer(60);
    onTriggerToast('info', 'Scroll Re-sent', 'A secondary authorization scroll has been sent to your spiritual coordinates.');
  };

  // Handle password reset
  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailValid(forgotEmail)) {
      onTriggerToast('error', 'Coordinates Blocked', 'Please provide a valid spiritual email.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsResetSent(true);
      onTriggerToast('success', 'Rune of Reset Sent', 'Check your coordinates for a seal removal token.');
    }, 1200);
  };

  // Handle profile setup & onboarding save
  const handleProfileSetupSubmit = () => {
    if (!user) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const updatedUser: UserSession = {
        ...user,
        avatar: profileAvatar,
        bio: profileBio,
        preferredGenres: selectedGenres,
        onboardingDone: true
      };
      setUser(updatedUser);
      onTriggerToast('success', 'Core Shell Solidified', 'Profile initialized. Entering your customized workspace.');
      
      // Route based on role
      if (user.role === 'author') {
        setCurrentView('author-onboarding');
      } else {
        setCurrentView('reader-onboarding');
      }
    }, 1500);
  };

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(prev => prev.filter(g => g !== genre));
    } else {
      setSelectedGenres(prev => [...prev, genre]);
    }
  };

  // Simulate Google OAuth Sign In
  const handleGoogleSignIn = () => {
    setIsLoading(true);
    onTriggerToast('info', 'Summoning Google Vault', 'Redirecting securely to secure cloud authentication nodes...');
    setTimeout(() => {
      setIsLoading(false);
      const googleUser: UserSession = {
        email: 'mondayadamu289@gmail.com',
        username: 'noble_scholar',
        displayName: 'Monday Adamu',
        role: 'reader',
        avatar: 'spirit',
        bio: 'Eternal seeker of high-mortal scroll scriptures.',
        preferredGenres: ['Xianxia', 'Wuxia'],
        onboardingDone: true,
        verified: true
      };
      setUser(googleUser);
      onTriggerToast('success', 'Vault Connected', 'Signed in successfully via Google Vault.');
      setCurrentView('profile');
    }, 1800);
  };

  const handleLogout = () => {
    setUser(null);
    onTriggerToast('info', 'Qi Meridian Dissolved', 'Session safely severed. Safe travels, seeker.');
    setCurrentView('signin');
  };

  // Protected route simulation hook: If user logged in and goes to signup, kick them to profile
  const navigateSecurely = (target: typeof currentView) => {
    if (user && user.onboardingDone && (target === 'signin' || target === 'signup' || target === 'forgot')) {
      onTriggerToast('info', 'Protected Boundary Lock', 'You are already authenticated. Redirecting to your active profile.');
      setCurrentView('profile');
      return;
    }
    setCurrentView(target);
  };

  return (
    <div className="space-y-12" id="auth-showcase-master">
      {/* Title Header */}
      <div className="border-b pb-6 border-[var(--border-color)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">Session & Security Gate</span>
          <h2 className="text-2xl font-display font-bold mt-1 text-[var(--text-primary)]">Auth Gates, Verification & Onboarding</h2>
          <p className="text-[var(--text-secondary)] mt-1 text-sm max-w-2xl">
            Fully interactive high-contrast authentication flow. Toggle between different portal states and test validation rules.
          </p>
        </div>

        {/* Current State Indicator pill */}
        <div className="flex items-center gap-2 px-3 py-1 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-purple)] animate-pulse"></span>
          <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">
            STAGE: {currentView}
          </span>
        </div>
      </div>

      {/* Main Authentication Card container layout */}
      <div className="max-w-md mx-auto relative">
        
        {/* Glow border layout container */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 sm:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all duration-300">
          
          {/* Subtle gold brand corners */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[var(--accent-gold)]/30 rounded-tl-3xl"></div>
          <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[var(--accent-gold)]/30 rounded-tr-3xl"></div>
          
          <AnimatePresence mode="wait">
            
            {/* VIEW 1: SIGN IN */}
            {currentView === 'signin' && (
              <motion.div
                key="signin"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] flex items-center justify-center mx-auto mb-2">
                    <span className="font-display font-black text-white text-base">N</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Realign Core Meridian</h3>
                  <p className="text-xs text-[var(--text-secondary)]">Enter your credentials to enter the spiritual pavilion.</p>
                </div>

                <form onSubmit={handleSignIn} className="space-y-4">
                  {/* Email/Username input */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="login-identity">
                      Sect Name or Spiritual Email
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-[var(--text-muted)]"><User className="w-4 h-4" /></span>
                      <input 
                        id="login-identity"
                        type="text" 
                        value={loginIdent}
                        onChange={(e) => setLoginIdent(e.target.value)}
                        placeholder="e.g. daoist_elder or master@novelip.com"
                        className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-hidden focus:border-[var(--accent-purple)]"
                      />
                    </div>
                  </div>

                  {/* Password input */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="login-password">
                        Spiritual Password Key
                      </label>
                      <button 
                        type="button"
                        onClick={() => navigateSecurely('forgot')}
                        className="text-[10px] text-[var(--accent-gold)] hover:underline"
                      >
                        Lost Key?
                      </button>
                    </div>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-[var(--text-muted)]"><Lock className="w-4 h-4" /></span>
                      <input 
                        id="login-password"
                        type={showPassword ? "text" : "password"} 
                        value={loginPass}
                        onChange={(e) => setLoginPass(e.target.value)}
                        placeholder="Enter your security rune..."
                        className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-hidden focus:border-[var(--accent-purple)]"
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember me option */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button 
                        type="button"
                        onClick={() => setRememberMe(!rememberMe)}
                        className={`w-4.5 h-4.5 rounded border flex items-center justify-center cursor-pointer transition-all ${
                          rememberMe ? 'bg-[var(--accent-purple)] border-[var(--accent-purple)] text-white' : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-transparent'
                        }`}
                        id="signin-remember-me-toggle"
                      >
                        <Check className="w-3 h-3 stroke-[3px]" />
                      </button>
                      <span className="text-[11px] text-[var(--text-secondary)] cursor-pointer" onClick={() => setRememberMe(!rememberMe)}>
                        Remember Core Seal
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-[var(--bg-tertiary)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed"
                    id="signin-submit-btn"
                  >
                    {isLoading ? <RotateCw className="w-4 h-4 animate-spin" /> : 'Align Core'}
                  </motion.button>
                </form>

                {/* Social Google Split */}
                <div className="space-y-4">
                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-[var(--border-color)]"></div>
                    <span className="flex-shrink mx-4 text-[10px] font-mono text-[var(--text-muted)] uppercase">Google Vault Gate</span>
                    <div className="flex-grow border-t border-[var(--border-color)]"></div>
                  </div>

                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGoogleSignIn}
                    className="w-full py-2.5 bg-[var(--bg-primary)] hover:bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-primary)] font-bold rounded-lg text-xs flex items-center justify-center gap-2.5 cursor-pointer"
                    id="google-signin-btn"
                  >
                    <svg className="w-4 h-4 text-rose-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.7 0 3.3.6 4.5 1.7l2.4-2.4C17.3 1.5 14.9.8 12.24.8c-6.2 0-11.2 5-11.2 11.2s5 11.2 11.2 11.2c5.8 0 10.8-4.1 10.8-11.2 0-.6-.1-1.2-.2-1.7h-10.6z" />
                    </svg>
                    Google Ascension Gate
                  </motion.button>
                </div>

                {/* Foot switch to register */}
                <div className="text-center pt-2 border-t border-[var(--border-color)]">
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    First time at the Pavilion?{' '}
                    <button 
                      onClick={() => navigateSecurely('signup')}
                      className="text-[var(--accent-gold)] font-semibold hover:underline"
                    >
                      Carve New Soul meridian
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {/* VIEW 2: SIGN UP */}
            {currentView === 'signup' && (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Carve Soul Meridian</h3>
                  <p className="text-xs text-[var(--text-secondary)]">Register your spiritual signature to lock down settings.</p>
                </div>

                <form onSubmit={handleSignUp} className="space-y-4">
                  {/* Row: Role Selection Choice */}
                  <div className="grid grid-cols-2 gap-2 bg-[var(--bg-primary)] p-1 rounded-xl border border-[var(--border-color)]">
                    <button 
                      type="button"
                      onClick={() => setRegRole('reader')}
                      className={`py-1.5 rounded-lg text-center font-bold text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        regRole === 'reader' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      IMMORTAL READER
                    </button>
                    <button 
                      type="button"
                      onClick={() => setRegRole('author')}
                      className={`py-1.5 rounded-lg text-center font-bold text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        regRole === 'author' ? 'bg-[var(--accent-purple)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      DIVINE SCHOLAR
                    </button>
                  </div>

                  {/* Display & Username row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="reg-display-name">Display Name</label>
                      <input 
                        id="reg-display-name"
                        type="text" 
                        value={regDisplayName}
                        onChange={(e) => setRegDisplayName(e.target.value)}
                        placeholder="Monday Adamu"
                        className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-hidden"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="reg-username">Username *</label>
                      <input 
                        id="reg-username"
                        type="text" 
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        placeholder="noble_scholar"
                        className={`w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border text-xs text-[var(--text-primary)] focus:outline-hidden ${
                          regUsername && !isUsernameValid(regUsername) ? 'border-red-500/50' : 'border-[var(--border-color)]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="reg-email">Spiritual Coordinates (Email)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-[var(--text-muted)]"><Mail className="w-4 h-4" /></span>
                      <input 
                        id="reg-email"
                        type="email" 
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="seeker@daoist.com"
                        className={`w-full pl-9 pr-4 py-2 rounded-lg bg-[var(--bg-primary)] border text-xs text-[var(--text-primary)] focus:outline-hidden ${
                          regEmail && !isEmailValid(regEmail) ? 'border-red-500/50' : 'border-[var(--border-color)]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Passwords row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="reg-pass">Password Key</label>
                      <input 
                        id="reg-pass"
                        type="password" 
                        value={regPass}
                        onChange={(e) => setRegPass(e.target.value)}
                        placeholder="Minimum 8 keys"
                        className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-hidden"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="reg-confirm-pass">Confirm Key</label>
                      <input 
                        id="reg-confirm-pass"
                        type="password" 
                        value={regConfirmPass}
                        onChange={(e) => setRegConfirmPass(e.target.value)}
                        placeholder="Re-enter key..."
                        className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Password Strength Visualizer */}
                  {regPass && (
                    <div className="space-y-1 bg-[var(--bg-primary)] p-3 rounded-lg border border-[var(--border-color)]">
                      <div className="flex justify-between text-[9px] font-mono">
                        <span className="text-[var(--text-secondary)]">Strength:</span>
                        <span className="text-[var(--accent-gold)] font-bold">{getPasswordStrength().label}</span>
                      </div>
                      <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getPasswordStrength().color} transition-all duration-300`}
                          style={{ width: `${getPasswordStrength().score}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Consent Checkbox */}
                  <div className="flex items-start gap-2.5">
                    <button 
                      type="button"
                      onClick={() => setRegConsent(!regConsent)}
                      className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer transition-all ${
                        regConsent ? 'bg-[var(--accent-purple)] border-[var(--accent-purple)] text-white' : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-transparent'
                      }`}
                      id="signup-consent-toggle"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </button>
                    <span className="text-[10px] text-[var(--text-secondary)] leading-snug cursor-pointer" onClick={() => setRegConsent(!regConsent)}>
                      I agree to bind my core soul to the <strong>Terms of Sovereignty</strong> and protect secrets of the Jade Empire.
                    </span>
                  </div>

                  {/* Submit Button */}
                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-[var(--bg-tertiary)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed"
                    id="signup-submit-btn"
                  >
                    {isLoading ? <RotateCw className="w-4 h-4 animate-spin" /> : 'Carve Meridian'}
                  </motion.button>
                </form>

                {/* Foot switch back to sign in */}
                <div className="text-center pt-2 border-t border-[var(--border-color)]">
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Already registered in the Great Seal?{' '}
                    <button 
                      onClick={() => navigateSecurely('signin')}
                      className="text-[var(--accent-gold)] font-semibold hover:underline"
                    >
                      Re-align Core Seal
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {/* VIEW 3: FORGOT PASSWORD */}
            {currentView === 'forgot' && (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)] flex items-center justify-center gap-2">
                    <Key className="w-5 h-5 text-[var(--accent-gold)]" />
                    Reset Meridian Key
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Re-forge connection with your primary spiritual meridian coordinate.
                  </p>
                </div>

                {!isResetSent ? (
                  <form onSubmit={handleForgotSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="forgot-email">
                        Spiritual Email Coordinate
                      </label>
                      <input 
                        id="forgot-email"
                        type="email" 
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="e.g. master@daoist.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-hidden"
                      />
                    </div>

                    <motion.button 
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      id="forgot-submit-btn"
                    >
                      Dispense Seal Key
                    </motion.button>
                  </form>
                ) : (
                  <div className="bg-emerald-500/10 p-5 rounded-xl border border-emerald-500/20 text-center space-y-4">
                    <Check className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-sm text-[var(--text-primary)]">Seal Scroll Dispatched</h4>
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        We have dispatched an automated reset link to your coordinates. Break the scroll to configure a secondary password.
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setIsResetSent(false);
                        navigateSecurely('signin');
                      }}
                      className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs rounded-lg hover:bg-[var(--bg-tertiary)]"
                    >
                      Return to Sign In Gate
                    </button>
                  </div>
                )}

                {/* Return switch */}
                <div className="text-center pt-2 border-t border-[var(--border-color)]">
                  <button 
                    onClick={() => navigateSecurely('signin')}
                    className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                  >
                    Back to Sign In
                  </button>
                </div>
              </motion.div>
            )}

            {/* VIEW 4: EMAIL VERIFICATION */}
            {currentView === 'verify' && (
              <motion.div
                key="verify"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Tribulation Code Required</h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    We sent a 6-digit verification scroll to <strong className="text-[var(--text-primary)]">{user?.email}</strong>.
                  </p>
                </div>

                <form onSubmit={handleVerify} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="block text-center text-xs font-semibold text-[var(--text-secondary)]" htmlFor="verify-code">
                      Enter 6-Digit Meridian Seal Code
                    </label>
                    <input 
                      id="verify-code"
                      type="text" 
                      maxLength={6}
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g,''))}
                      placeholder="e.g. 184910"
                      className="w-full text-center px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl font-mono text-lg tracking-widest text-[var(--text-primary)] focus:outline-hidden focus:border-[var(--accent-gold)] focus:ring-1 focus:ring-[var(--accent-gold)]"
                    />
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-gold)] text-white font-display font-bold text-xs uppercase tracking-wider rounded-lg shadow-md cursor-pointer flex items-center justify-center gap-2"
                    id="verify-code-submit-btn"
                  >
                    Break Verification Scroll
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </form>

                {/* Countdown display */}
                <div className="text-center pt-2 border-t border-[var(--border-color)] text-xs text-[var(--text-secondary)] space-y-2">
                  {verifyTimer > 0 ? (
                    <p>Resend rune available in <span className="font-mono text-[var(--accent-gold)] font-bold">{verifyTimer}s</span></p>
                  ) : (
                    <button 
                      onClick={triggerResend}
                      className="text-[var(--accent-gold)] hover:underline font-semibold flex items-center gap-1 mx-auto"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Dispatch New Verification Rune
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* VIEW 5: PROFILE SETUP (FIRST STEP OF ONBOARDING) */}
            {currentView === 'profile-setup' && (
              <motion.div
                key="profile-setup"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <span className="text-[10px] font-mono font-bold text-[var(--accent-gold)] uppercase tracking-widest">STEP 1 OF 2</span>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Solidify Spiritual Shell</h3>
                  <p className="text-xs text-[var(--text-secondary)]">Set up your avatar, preferred genres, and profile bio details.</p>
                </div>

                <div className="space-y-4">
                  {/* Grid of presets */}
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase">Choose Soul Avatar Presets</span>
                    <div className="grid grid-cols-3 gap-2">
                      {PRESET_AVATARS.map(avatar => (
                        <button 
                          key={avatar.id}
                          type="button"
                          onClick={() => setProfileAvatar(avatar.id)}
                          className={`p-2 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                            profileAvatar === avatar.id 
                              ? `${avatar.color} shadow-lg ring-1 ring-[var(--accent-gold)] scale-102` 
                              : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-[var(--text-muted)]'
                          }`}
                        >
                          <span className="text-xl">{avatar.emoji}</span>
                          <span className="text-[8px] font-bold font-sans uppercase text-[var(--text-secondary)]">{avatar.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bio Field */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase" htmlFor="profile-bio">Spiritual Bio scroll</label>
                    <textarea 
                      id="profile-bio"
                      value={profileBio}
                      onChange={(e) => setProfileBio(e.target.value)}
                      placeholder="Describe your writing destiny or active reading coordinates..."
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] h-16 focus:outline-hidden"
                    />
                  </div>

                  {/* Genre multi-select selector */}
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-semibold text-[var(--text-secondary)] uppercase">Tuning Dao Genres (Max 3)</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ONBOARDING_GENRES.map(genre => {
                        const active = selectedGenres.includes(genre);
                        return (
                          <button
                            key={genre}
                            type="button"
                            onClick={() => toggleGenre(genre)}
                            className={`px-2.5 py-1 text-[10px] font-semibold rounded-full border transition-all cursor-pointer ${
                              active 
                                ? 'bg-[var(--accent-purple)] text-white border-[var(--accent-purple)]' 
                                : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-secondary)]'
                            }`}
                          >
                            {genre}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit setup */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleProfileSetupSubmit}
                    className="w-full py-2.5 bg-[var(--accent-gold)] hover:bg-[var(--accent-gold-hover)] text-[var(--bg-primary)] font-display font-bold text-xs uppercase tracking-wider rounded-lg shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                    id="profile-setup-submit-btn"
                  >
                    Ascend Spiritual Shell
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* VIEW 6: READER ONBOARDING */}
            {currentView === 'reader-onboarding' && (
              <motion.div
                key="reader-onboarding"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-2 text-indigo-400 border border-indigo-500/20">
                    <BookOpen className="w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Disciple Path Complete!</h3>
                  <p className="text-xs text-[var(--text-secondary)]">Your Reader meridian is locked and synchronized securely.</p>
                </div>

                <div className="bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-color)] space-y-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">CULTIVATOR PROFILE SYNCED</span>
                    <p className="text-xs text-[var(--text-primary)] font-semibold">Monday Adamu (@{user?.username})</p>
                    <p className="text-[11px] text-[var(--text-secondary)] italic">
                      "{user?.bio || 'An enigmatic wanderer looking for legendary immortal novels.'}"
                    </p>
                  </div>

                  <div className="border-t border-[var(--border-color)]/50 pt-3">
                    <span className="text-[10px] font-semibold text-[var(--text-secondary)] block">Targeted Dao Channels:</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {user?.preferredGenres.map(g => (
                        <span key={g} className="px-2 py-0.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[9px] text-[var(--accent-gold)] font-mono rounded">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Confirm & enter */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentView('profile')}
                  className="w-full py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Enter Pavilion Library
                </motion.button>
              </motion.div>
            )}

            {/* VIEW 7: AUTHOR ONBOARDING */}
            {currentView === 'author-onboarding' && (
              <motion.div
                key="author-onboarding"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent-gold)]/10 flex items-center justify-center mx-auto mb-2 text-[var(--accent-gold)] border border-[var(--accent-gold)]/20">
                    <PenTool className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Scholar meridian Active!</h3>
                  <p className="text-xs text-[var(--text-secondary)]">How do you wish to initiate your writer career path?</p>
                </div>

                <div className="space-y-3">
                  {/* Option: Publish now */}
                  <button 
                    onClick={() => setAuthorChoice('now')}
                    className={`w-full p-4 rounded-xl border text-left flex gap-3 cursor-pointer transition-all ${
                      authorChoice === 'now' 
                        ? 'bg-[var(--bg-primary)] border-[var(--accent-gold)] shadow-md' 
                        : 'bg-transparent border-[var(--border-color)] hover:bg-[var(--bg-primary)]'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-gold)]/15 flex items-center justify-center text-[var(--accent-gold)] font-display font-black">
                      I
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-xs text-[var(--text-primary)]">Forge First Scripture Now</h4>
                      <p className="text-[10px] text-[var(--text-secondary)]">Create a new draft, define chapters, and link Story Bible profiles instantly.</p>
                    </div>
                  </button>

                  {/* Option: Explore first */}
                  <button 
                    onClick={() => setAuthorChoice('explore')}
                    className={`w-full p-4 rounded-xl border text-left flex gap-3 cursor-pointer transition-all ${
                      authorChoice === 'explore' 
                        ? 'bg-[var(--bg-primary)] border-[var(--accent-gold)] shadow-md' 
                        : 'bg-transparent border-[var(--border-color)] hover:bg-[var(--bg-primary)]'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-purple)]/15 flex items-center justify-center text-[var(--accent-purple)] font-display font-black">
                      II
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-xs text-[var(--text-primary)]">Explore Creation Pavilion</h4>
                      <p className="text-[10px] text-[var(--text-secondary)]">Examine layout tutorials, template schemas, and master guidelines first.</p>
                    </div>
                  </button>
                </div>

                {/* Confirm author direction */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (authorChoice === 'now') {
                      onTriggerToast('success', 'Creation Engine Loaded', 'Opening new story drafting terminal...');
                    }
                    setCurrentView('profile');
                  }}
                  className="w-full py-2.5 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple-hover)] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Confirm Creation Gate
                </motion.button>
              </motion.div>
            )}

            {/* VIEW 8: AUTHENTICATED PROFILE SUMMARY & SESSION CHECK */}
            {currentView === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-gold)] border border-[var(--accent-gold)]/40 flex items-center justify-center text-3xl shadow-md">
                    {PRESET_AVATARS.find(a => a.id === user?.avatar)?.emoji || '🧙‍♂️'}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                      {user?.displayName}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] font-mono">
                      @{user?.username} •{' '}
                      <span className="text-[var(--accent-gold)] font-bold font-sans uppercase">
                        {user?.role === 'author' ? 'Immortals Master Scholar' : 'Vanguard Disciple Reader'}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="space-y-4 bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-color)]">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)] block">Spiritual Biography</span>
                    <p className="text-xs text-[var(--text-secondary)] font-serif italic mt-0.5 leading-relaxed">
                      "{user?.bio || 'The scroll remains untranscribed. Master scholar is focusing on Core refinement.'}"
                    </p>
                  </div>

                  <div className="border-t border-[var(--border-color)]/40 pt-3 flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[var(--text-muted)]">Coordinates Verification:</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" />
                      DAO_SECURED
                    </span>
                  </div>

                  <div className="border-t border-[var(--border-color)]/40 pt-3">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block">Selected Reading Gateways:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {user?.preferredGenres.map(genre => (
                        <span key={genre} className="px-2 py-0.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[8px] font-bold text-[var(--accent-gold)] font-mono rounded">
                          {genre}
                        </span>
                      )) || <span className="text-xs italic text-[var(--text-muted)]">No portals mapped yet.</span>}
                    </div>
                  </div>
                </div>

                {/* Action layout */}
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setCurrentView('profile-setup')}
                    className="py-2 bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] border border-[var(--border-color)] text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                  >
                    Edit Core Shell
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="py-2 bg-red-600/10 hover:bg-red-600 border border-red-500/20 text-red-500 hover:text-white text-xs font-semibold rounded-lg cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sever Meridian
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      {/* Side explanation on architectural rules of auth */}
      <div className="p-6 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <span className="text-[10px] font-mono text-[var(--accent-gold)] font-bold uppercase tracking-wider block">Protected Sessions</span>
          <h4 className="font-display font-semibold text-sm text-[var(--text-primary)]">Protected Boundary Simulation</h4>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            While authenticated, clicking standard Sign In or Sign Up redirect coordinates is locked out by default to safeguard continuous writing records and reader streak stats.
          </p>
          <div className="pt-2">
            <button 
              disabled={!user}
              onClick={() => {
                if (user) {
                  onTriggerToast('info', 'Boundary Active', 'Simulating protected route block. Directing to profile page.');
                  setCurrentView('profile');
                }
              }}
              className="px-3 py-1.5 bg-[var(--bg-primary)] hover:bg-[var(--bg-tertiary)] disabled:bg-[var(--bg-tertiary)] disabled:text-[var(--text-muted)] border border-[var(--border-color)] rounded text-[10px] font-mono text-[var(--text-secondary)] cursor-pointer disabled:cursor-not-allowed"
            >
              Test Sign-In/Up Lockout Trigger
            </button>
          </div>
        </div>

        <div className="space-y-2 font-mono text-[10px] text-[var(--text-muted)] bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-color)]">
          <span className="text-[9px] uppercase tracking-wider text-[var(--text-secondary)] font-bold block">AUTHENTICATION TELEMETRY LOGS</span>
          <div className="space-y-1">
            <p>• SECT_SESSION_ACTIVE: {user ? 'TRUE' : 'FALSE'}</p>
            <p>• ACTIVE_MASTER_COORD: {user?.email || 'N/A'}</p>
            <p>• VERIFIED_DAOS_RUNE: {user?.verified ? 'VERIFIED_ACTIVE' : 'LOCKED'}</p>
            <p>• ONBOARDING_SEQUENCE_DONE: {user?.onboardingDone ? 'TRUE' : 'FALSE'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
