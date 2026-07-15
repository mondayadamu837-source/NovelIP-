import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coins, CreditCard, DollarSign, ArrowUpRight, TrendingUp, Sparkles, AlertTriangle, 
  CheckCircle2, RefreshCw, ShoppingBag, Landmark, Key, Users, History, Percent, 
  Gift, Heart, Trash2, ArrowRightLeft, FileText, Smartphone, Ban, ShieldCheck, 
  Lock, Unlock, HelpCircle, FileCheck, Award, Info, Scale, Check, Calendar, ChevronDown, ChevronUp, Plus
} from 'lucide-react';
import { FEATURED_NOVELS } from '../data';

// ==========================================
// TYPE DEFINITIONS FOR MONETIZATION
// ==========================================

export interface WalletState {
  spiritStones: number; // Platform currency
  bonusCredits: number; // Free promotional credits
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'mobile_money' | 'apple_pay';
  label: string;
  expiryOrPhone: string;
  isDefault: boolean;
}

export interface TransactionRecord {
  id: string;
  timestamp: Date;
  type: 'topup' | 'chapter_unlock' | 'bundle_unlock' | 'subscription' | 'tip' | 'payout' | 'refund';
  amountStones: number;
  amountUSD: number;
  description: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  paymentMethodUsed?: string;
  referenceId: string;
}

export interface ChapterPricing {
  chapterId: string;
  chapterNumber: number;
  title: string;
  novelTitle: string;
  priceStones: number;
  isPremium: boolean;
  isUnlocked: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  level: 'free' | 'disciple' | 'sovereign' | 'author_pro';
  priceMonthly: number;
  benefits: string[];
  color: string;
}

export interface AuthorRevenueMetrics {
  totalEarnedUSD: number;
  availableBalanceUSD: number;
  pendingBalanceUSD: number;
  commissionRate: number; // e.g. 0.30 for 30% platform split
  earningsByNovel: { [novelTitle: string]: number };
  earningsByChapter: { [chapterTitle: string]: number };
  tipsReceivedUSD: number;
}

export interface PayoutRequest {
  id: string;
  timestamp: Date;
  amountUSD: number;
  method: 'bank_transfer' | 'paypal' | 'stripe';
  status: 'pending' | 'approved' | 'rejected' | 'disbursed';
  taxIdConfirmed: boolean;
}

export interface DisputeRecord {
  id: string;
  transactionId: string;
  reason: string;
  timestamp: Date;
  status: 'under_review' | 'resolved_refunded' | 'rejected';
  responseSnippet?: string;
}

// ==========================================
// INITIAL MOCK SEED DATA
// ==========================================

const INITIAL_WALLET: WalletState = {
  spiritStones: 350,
  bonusCredits: 50
};

const INITIAL_PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'pay-1', type: 'card', label: 'Visa ending in 8842', expiryOrPhone: '12/28', isDefault: true },
  { id: 'pay-2', type: 'paypal', label: 'daoist_pay@immortal.org', expiryOrPhone: 'Verified', isDefault: false },
  { id: 'pay-3', type: 'mobile_money', label: 'AetherMobile Pay', expiryOrPhone: '+234 812 *** 4509', isDefault: false }
];

const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-101',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    type: 'topup',
    amountStones: 1000,
    amountUSD: 9.99,
    description: 'Spirit Stone Refill (Gold Tier Bonus)',
    status: 'completed',
    paymentMethodUsed: 'Visa ending in 8842',
    referenceId: 'NIP-TX-883719'
  },
  {
    id: 'tx-102',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
    type: 'chapter_unlock',
    amountStones: -50,
    amountUSD: 0,
    description: 'Unlocked Chapter 341: "Sacred Furnace Meltdown" of A Sage Rising from the Mud',
    status: 'completed',
    referenceId: 'NIP-UN-448371'
  },
  {
    id: 'tx-103',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    type: 'subscription',
    amountStones: 0,
    amountUSD: 14.99,
    description: 'Venerable Dao Disciple (Monthly Renews)',
    status: 'completed',
    paymentMethodUsed: 'Visa ending in 8842',
    referenceId: 'NIP-SUB-902811'
  },
  {
    id: 'tx-104',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    type: 'chapter_unlock',
    amountStones: -50,
    amountUSD: 0,
    description: 'Unlocked Chapter 342: "The Alchemy Paradox" of A Sage Rising from the Mud',
    status: 'completed',
    referenceId: 'NIP-UN-448372'
  },
  {
    id: 'tx-105',
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    type: 'tip',
    amountStones: -100,
    amountUSD: 0,
    description: 'Dispatched Spirit Tip to Author Grandmaster Void',
    status: 'completed',
    referenceId: 'NIP-TIP-221199'
  }
];

const INITIAL_PRICING: ChapterPricing[] = [
  { chapterId: 'ch-340', chapterNumber: 340, title: 'The Clay Crucible', novelTitle: 'A Sage Rising from the Mud', priceStones: 0, isPremium: false, isUnlocked: true },
  { chapterId: 'ch-341', chapterNumber: 341, title: 'Sacred Furnace Meltdown', novelTitle: 'A Sage Rising from the Mud', priceStones: 50, isPremium: true, isUnlocked: true },
  { chapterId: 'ch-342', chapterNumber: 342, title: 'The Alchemy Paradox', novelTitle: 'A Sage Rising from the Mud', priceStones: 50, isPremium: true, isUnlocked: true },
  { chapterId: 'ch-343', chapterNumber: 343, title: 'The Core Re-refined', novelTitle: 'A Sage Rising from the Mud', priceStones: 50, isPremium: true, isUnlocked: false },
  { chapterId: 'ch-344', chapterNumber: 344, title: 'Immortal Cauldron Awakens', novelTitle: 'A Sage Rising from the Mud', priceStones: 50, isPremium: true, isUnlocked: false },
  { chapterId: 'ch-345', chapterNumber: 345, title: 'Ascension of the Clay Sage', novelTitle: 'A Sage Rising from the Mud', priceStones: 50, isPremium: true, isUnlocked: false }
];

const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  { id: 'sub-f', name: 'Mortal Wanderer', level: 'free', priceMonthly: 0, benefits: ['Standard reading speeds', 'Access all free public scripture chapters', 'Normal community forum rights'], color: 'from-zinc-800 to-zinc-900 border-zinc-700' },
  { id: 'sub-d', name: 'Dao Disciple', level: 'disciple', priceMonthly: 9.99, benefits: ['500 Bonus Spirit Stones monthly', 'Read 5 dynamic fast-pass chapters ahead', 'Special Golden Scribe profile emblem', 'No platform banner interruptions'], color: 'from-purple-950 via-zinc-950 to-zinc-950 border-purple-800/40' },
  { id: 'sub-s', name: 'Immortal Sovereign', level: 'sovereign', priceMonthly: 24.99, benefits: ['1500 Bonus Spirit Stones monthly', 'Unlimited fast-pass unlocks across all novels', 'Custom chat font aura reflections', 'Aura-forged exclusive world guides'], color: 'from-amber-950 via-zinc-950 to-zinc-950 border-amber-500/30' },
  { id: 'sub-a', name: 'Author Pro Meridian', level: 'author_pro', priceMonthly: 19.99, benefits: ['Advanced AI generation analytics', 'Multi-model draft assistance prompts', 'Commission discount (reduced platform split)', 'Promoted ranking visibility boosts'], color: 'from-indigo-950 via-zinc-950 to-zinc-950 border-indigo-500/30' }
];

const INITIAL_REVENUE: AuthorRevenueMetrics = {
  totalEarnedUSD: 3420.50,
  availableBalanceUSD: 1240.00,
  pendingBalanceUSD: 320.00,
  commissionRate: 0.30, // 30% platform split, 70% author split
  earningsByNovel: {
    'A Sage Rising from the Mud': 2140.50,
    'Sovereign Core Chronicle': 1280.00
  },
  earningsByChapter: {
    'Chapter 341: Sacred Furnace Meltdown': 540.00,
    'Chapter 342: The Alchemy Paradox': 420.00,
    'Chapter 1: The Broken Root': 1180.00
  },
  tipsReceivedUSD: 240.00
};

const INITIAL_PAYOUTS: PayoutRequest[] = [
  { id: 'po-1', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30), amountUSD: 850.00, method: 'bank_transfer', status: 'disbursed', taxIdConfirmed: true },
  { id: 'po-2', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15), amountUSD: 1100.00, method: 'paypal', status: 'disbursed', taxIdConfirmed: true }
];

const TOP_UP_PACKAGES = [
  { id: 'p-1', stones: 100, bonus: 10, priceUSD: 0.99, popular: false },
  { id: 'p-2', stones: 500, bonus: 75, priceUSD: 4.99, popular: false },
  { id: 'p-3', stones: 1000, bonus: 200, priceUSD: 9.99, popular: true },
  { id: 'p-4', stones: 2500, bonus: 600, priceUSD: 24.99, popular: false },
  { id: 'p-5', stones: 5000, bonus: 1500, priceUSD: 49.99, popular: false }
];

interface MonetizationSystemProps {
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

export default function MonetizationSystem({ onTriggerToast }: MonetizationSystemProps) {
  
  // ==========================================
  // VIEW AND INTERACTION STATE CHANNELS
  // ==========================================
  
  // Tabs: Core Navigation
  const [activeTab, setActiveTab] = useState<'wallet' | 'chapters' | 'subscriptions' | 'author_earnings' | 'disputes'>('wallet');
  
  // Wallet states
  const [wallet, setWallet] = useState<WalletState>(INITIAL_WALLET);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(INITIAL_PAYMENT_METHODS);
  
  // Chapters unlocked states
  const [chapters, setChapters] = useState<ChapterPricing[]>(INITIAL_PRICING);
  const [selectedNovel, setSelectedNovel] = useState<string>('A Sage Rising from the Mud');
  
  // Active subscription tier simulation
  const [userSubscription, setUserSubscription] = useState<SubscriptionPlan>(SUBSCRIPTION_PLANS[0]);
  const [subscriptionRenewalDate, setSubscriptionRenewalDate] = useState<Date | null>(null);
  
  // Author metrics & Payout status state
  const [authorRevenue, setAuthorRevenue] = useState<AuthorRevenueMetrics>(INITIAL_REVENUE);
  const [payouts, setPayouts] = useState<PayoutRequest[]>(INITIAL_PAYOUTS);
  
  // Dispute and refunds state
  const [disputes, setDisputes] = useState<DisputeRecord[]>([
    { id: 'disp-1', transactionId: 'tx-101', reason: 'Double charged due to severe Qi connection timeout.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), status: 'under_review' }
  ]);
  
  // Modal / Input temporary states
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(TOP_UP_PACKAGES[2]);
  
  // Payment gateway simulation states
  const [paymentMethodForm, setPaymentMethodForm] = useState({
    type: 'card' as 'card' | 'paypal' | 'mobile_money',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    phoneNo: '',
    paypalEmail: ''
  });
  const [showAddPaymentMethod, setShowAddPaymentMethod] = useState(false);
  
  // Payout request inputs
  const [payoutAmount, setPayoutAmount] = useState('500');
  const [payoutMethod, setPayoutMethod] = useState<'bank_transfer' | 'paypal'>('bank_transfer');
  const [taxForm, setTaxForm] = useState({
    fullName: '',
    taxId: '',
    country: 'United States',
    acceptTerms: false
  });
  const [taxIdVerified, setTaxIdVerified] = useState(false);

  // Tip author simulation
  const [tipAmountStones, setTipAmountStones] = useState('100');
  const [selectedAuthorForTip, setSelectedAuthorForTip] = useState('Grandmaster Void');

  // Pricing promotional and referral codes
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscountPercent, setCouponDiscountPercent] = useState(0);
  const [referralCodeInput, setReferralCodeInput] = useState('');

  // Dispute Request inputs
  const [selectedTxForDispute, setSelectedTxForDispute] = useState<string>('');
  const [disputeReasonText, setDisputeReasonText] = useState('');

  // Dynamic Sandboxed Error & Security parameters
  const [simPaymentFailure, setSimPaymentFailure] = useState(false);
  const [simFraudAlert, setSimFraudAlert] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'EUR' | 'GBP' | 'NGN' | 'KES'>('USD');

  // ==========================================
  // COMMERCE MULTIPLIERS / REGIONAL CALCULATOR
  // ==========================================

  const regionalExchangeRate = useMemo(() => {
    switch (selectedCurrency) {
      case 'EUR': return { symbol: '€', rate: 0.92 };
      case 'GBP': return { symbol: '£', rate: 0.78 };
      case 'NGN': return { symbol: '₦', rate: 1520.00 };
      case 'KES': return { symbol: 'KSh', rate: 129.50 };
      default: return { symbol: '$', rate: 1.00 };
    }
  }, [selectedCurrency]);

  const convertUSDToRegional = (amountUSD: number) => {
    const rateObj = regionalExchangeRate;
    return `${rateObj.symbol}${(amountUSD * rateObj.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // ==========================================
  // 1. TRANSACTION WALLET TOP-UP FLOW
  // ==========================================

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();
    if (cleanCode === 'ALCH_BOOST_20') {
      setCouponDiscountPercent(20);
      onTriggerToast('gold', 'Promotional Qi Inscribed', 'Vanguard 20% discount coupon applied successfully to top-up packages!');
    } else if (cleanCode === 'FREE_STONES_10') {
      setWallet(prev => ({ ...prev, bonusCredits: prev.bonusCredits + 10 }));
      onTriggerToast('success', 'Promo Credits Gifted', 'Claimed 10 free Bonus Spirit Credits!');
      setCouponCode('');
    } else {
      onTriggerToast('error', 'Incompatible Meridian Code', 'This coupon has been depleted or is invalid in this world plane.');
    }
  };

  const handlePurchaseStones = () => {
    if (paymentMethods.length === 0) {
      onTriggerToast('error', 'No Payment Anchor', 'You must establish a payment source (Visa/PayPal/Mobile Money) before refining coins.');
      return;
    }

    if (simPaymentFailure) {
      // Simulate failed bank handshake
      const failedRecord: TransactionRecord = {
        id: `tx-fail-${Date.now()}`,
        timestamp: new Date(),
        type: 'topup',
        amountStones: selectedPackage.stones,
        amountUSD: selectedPackage.priceUSD,
        description: `Failed purchase: ${selectedPackage.stones} Spirit Stones`,
        status: 'failed',
        referenceId: `NIP-ERR-${Math.floor(Math.random() * 900000 + 100000)}`
      };

      setTransactions(prev => [failedRecord, ...prev]);
      onTriggerToast('error', 'Sovereign Core Rejected', 'Payment failed! 3D-Secure spiritual challenge rejected by your bank server.');
      setShowTopUpModal(false);
      return;
    }

    if (simFraudAlert) {
      onTriggerToast('warning', 'Vault Lockdown Alert', 'Suspicious activity flag raised. Real-time anti-fraud filters blocked this transaction.');
      return;
    }

    // Happy Path
    const discountFactor = (100 - couponDiscountPercent) / 100;
    const finalPriceUSD = selectedPackage.priceUSD * discountFactor;
    const defaultMethodLabel = paymentMethods.find(p => p.isDefault)?.label || 'Stored Payment Token';

    const bonusGained = selectedPackage.bonus + (couponDiscountPercent > 0 ? Math.floor(selectedPackage.stones * 0.1) : 0);
    
    // Update balance
    setWallet(prev => ({
      spiritStones: prev.spiritStones + selectedPackage.stones,
      bonusCredits: prev.bonusCredits + bonusGained
    }));

    // Record Transaction
    const newTx: TransactionRecord = {
      id: `tx-added-${Date.now()}`,
      timestamp: new Date(),
      type: 'topup',
      amountStones: selectedPackage.stones,
      amountUSD: finalPriceUSD,
      description: `Purchased ${selectedPackage.stones} Spirit Stones (+${bonusGained} Bonus)`,
      status: 'completed',
      paymentMethodUsed: defaultMethodLabel,
      referenceId: `NIP-TX-${Math.floor(Math.random() * 900000 + 100000)}`
    };

    setTransactions(prev => [newTx, ...prev]);
    onTriggerToast('gold', 'Refining Successful', `Refined ${selectedPackage.stones} Spirit Stones (+${bonusGained} Bonus) via ${defaultMethodLabel}!`);
    setShowTopUpModal(false);
    
    // Reset coupon
    setCouponDiscountPercent(0);
    setCouponCode('');
  };

  const handleAddPaymentMethod = (e: React.FormEvent) => {
    e.preventDefault();
    let label = '';
    let extra = '';

    if (paymentMethodForm.type === 'card') {
      if (paymentMethodForm.cardNumber.length < 4) {
        onTriggerToast('error', 'Card Format Mismatch', 'Invalid card meridian sequence.');
        return;
      }
      label = `Visa ending in ${paymentMethodForm.cardNumber.slice(-4)}`;
      extra = paymentMethodForm.cardExpiry || '12/29';
    } else if (paymentMethodForm.type === 'paypal') {
      if (!paymentMethodForm.paypalEmail.includes('@')) {
        onTriggerToast('error', 'PayPal Target Missing', 'Invalid PayPal email address.');
        return;
      }
      label = paymentMethodForm.paypalEmail;
      extra = 'Verified';
    } else if (paymentMethodForm.type === 'mobile_money') {
      if (paymentMethodForm.phoneNo.length < 6) {
        onTriggerToast('error', 'Phone Anchor Required', 'Invalid Mobile Money portal sequence.');
        return;
      }
      label = `AetherMobile Pay (${paymentMethodForm.phoneNo.slice(-4)})`;
      extra = 'Secured via SIM';
    }

    const newMethod: PaymentMethod = {
      id: `pay-${Date.now()}`,
      type: paymentMethodForm.type,
      label,
      expiryOrPhone: extra,
      isDefault: paymentMethods.length === 0 // Default if it is the first one
    };

    setPaymentMethods(prev => prev.map(p => ({ ...p, isDefault: false })).concat(newMethod));
    setShowAddPaymentMethod(false);
    setPaymentMethodForm({ type: 'card', cardNumber: '', cardExpiry: '', cardCvv: '', phoneNo: '', paypalEmail: '' });
    onTriggerToast('success', 'Payment Anchor Anchored', `New payment option "${label}" registered using token validation.`);
  };

  const handleRemovePaymentMethod = (id: string) => {
    setPaymentMethods(prev => {
      const filtered = prev.filter(p => p.id !== id);
      if (filtered.length > 0 && !filtered.some(p => p.isDefault)) {
        filtered[0].isDefault = true; // Auto-appoint new default
      }
      return filtered;
    });
    onTriggerToast('info', 'Anchor Severed', 'Payment source unlinked from your platform profile.');
  };

  const handleSetDefaultPaymentMethod = (id: string) => {
    setPaymentMethods(prev => prev.map(p => ({ ...p, isDefault: p.id === id })));
    onTriggerToast('success', 'Primary Channel Aligned', 'Selected default payment method for fast-purchasing.');
  };

  // ==========================================
  // 2. PAID CONTENT UNLOCK SYSTEM
  // ==========================================

  const handleUnlockChapter = (chapterId: string) => {
    const chapter = chapters.find(c => c.chapterId === chapterId);
    if (!chapter) return;

    if (chapter.isUnlocked) {
      onTriggerToast('info', 'Already Inscribed', 'You have already unlocked this chapter scripture.');
      return;
    }

    // Compute cost
    const cost = chapter.priceStones;
    const totalUserCredits = wallet.spiritStones + wallet.bonusCredits;

    if (totalUserCredits < cost) {
      onTriggerToast('error', 'Depleted Spirit Reserve', `Unlocking requires ${cost} Spirit Stones. Select a refill refill from the pavilion.`);
      setActiveTab('wallet');
      return;
    }

    // Deduct bonus first, then standard stones
    let finalBonus = wallet.bonusCredits;
    let finalStones = wallet.spiritStones;

    if (finalBonus >= cost) {
      finalBonus -= cost;
    } else {
      const remainingCost = cost - finalBonus;
      finalBonus = 0;
      finalStones -= remainingCost;
    }

    setWallet({ spiritStones: finalStones, bonusCredits: finalBonus });
    setChapters(prev => prev.map(c => c.chapterId === chapterId ? { ...c, isUnlocked: true } : c));

    // Record Transaction
    const newTx: TransactionRecord = {
      id: `tx-un-${Date.now()}`,
      timestamp: new Date(),
      type: 'chapter_unlock',
      amountStones: -cost,
      amountUSD: 0,
      description: `Unlocked Chapter ${chapter.chapterNumber}: "${chapter.title}" of ${chapter.novelTitle}`,
      status: 'completed',
      referenceId: `NIP-UN-${Math.floor(Math.random() * 900000 + 100000)}`
    };

    setTransactions(prev => [newTx, ...prev]);
    onTriggerToast('gold', 'Chapter Inscribed', `Vessel Unlocked! Chapter ${chapter.chapterNumber} now readable under secure DRM decoding.`);

    // Simulate transfering split to author
    const authorSplitUSD = (cost * 0.01) * (1 - authorRevenue.commissionRate); // simple conversion factor
    setAuthorRevenue(prev => ({
      ...prev,
      totalEarnedUSD: prev.totalEarnedUSD + authorSplitUSD,
      availableBalanceUSD: prev.availableBalanceUSD + authorSplitUSD,
      earningsByNovel: {
        ...prev.earningsByNovel,
        [chapter.novelTitle]: (prev.earningsByNovel[chapter.novelTitle] || 0) + authorSplitUSD
      },
      earningsByChapter: {
        ...prev.earningsByChapter,
        [`Chapter ${chapter.chapterNumber}: ${chapter.title}`]: (prev.earningsByChapter[`Chapter ${chapter.chapterNumber}: ${chapter.title}`] || 0) + authorSplitUSD
      }
    }));
  };

  const handleUnlockAllPremium = () => {
    // Bundle unlock discount: Unlocks all remaining locked chapters
    const lockedChapters = chapters.filter(c => !c.isUnlocked);
    if (lockedChapters.length === 0) {
      onTriggerToast('info', 'Infinite Wisdom Recieved', 'All current scriptures are already unlocked.');
      return;
    }

    // Price is total of locked chapters with a 20% bundle discount
    const rawTotal = lockedChapters.reduce((sum, c) => sum + c.priceStones, 0);
    const bundleDiscountPrice = Math.floor(rawTotal * 0.8);
    const totalUserCredits = wallet.spiritStones + wallet.bonusCredits;

    if (totalUserCredits < bundleDiscountPrice) {
      onTriggerToast('error', 'Inadequate Qi Reservoir', `Bundle unlock requires ${bundleDiscountPrice} Spirit Stones (20% off!). Please recharge.`);
      setActiveTab('wallet');
      return;
    }

    // Deduct credit
    let finalBonus = wallet.bonusCredits;
    let finalStones = wallet.spiritStones;

    if (finalBonus >= bundleDiscountPrice) {
      finalBonus -= bundleDiscountPrice;
    } else {
      const remainingCost = bundleDiscountPrice - finalBonus;
      finalBonus = 0;
      finalStones -= remainingCost;
    }

    setWallet({ spiritStones: finalStones, bonusCredits: finalBonus });
    setChapters(prev => prev.map(c => ({ ...c, isUnlocked: true })));

    // Record Transaction
    const newTx: TransactionRecord = {
      id: `tx-un-bundle-${Date.now()}`,
      timestamp: new Date(),
      type: 'bundle_unlock',
      amountStones: -bundleDiscountPrice,
      amountUSD: 0,
      description: `Purchased Scripture Bundle Unlock (All Chapters: 20% Discount)`,
      status: 'completed',
      referenceId: `NIP-BD-${Math.floor(Math.random() * 900000 + 100000)}`
    };

    setTransactions(prev => [newTx, ...prev]);
    onTriggerToast('gold', 'Canon Refinement Clear', `Sovereign Scripture Pass unlocked! ${lockedChapters.length} premium chapters acquired.`);
  };

  // ==========================================
  // 3. MEMBERSHIP & SUBSCRIPTION HANDLERS
  // ==========================================

  const handleSubscribeToPlan = (planId: string) => {
    const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
    if (!plan) return;

    if (plan.priceMonthly === 0) {
      // Downgrade to free
      setUserSubscription(plan);
      setSubscriptionRenewalDate(null);
      onTriggerToast('info', 'Bound to Mortal Coil', 'Your subscription tier was returned to Mortal Wanderer.');
      return;
    }

    if (paymentMethods.length === 0) {
      onTriggerToast('error', 'Payment Channel Locked', 'To establish a monthly subscription, you must link a primary credit source.');
      return;
    }

    // Record debit transaction
    const newTx: TransactionRecord = {
      id: `tx-sub-${Date.now()}`,
      timestamp: new Date(),
      type: 'subscription',
      amountStones: 0,
      amountUSD: plan.priceMonthly,
      description: `Upgraded Membership: ${plan.name} Tier`,
      status: 'completed',
      paymentMethodUsed: paymentMethods.find(p => p.isDefault)?.label || 'Stored Payment Token',
      referenceId: `NIP-SUB-${Math.floor(Math.random() * 900000 + 100000)}`
    };

    // Credit bonus stones
    const stonesCredit = plan.level === 'disciple' ? 500 : plan.level === 'sovereign' ? 1500 : 0;
    setWallet(prev => ({ ...prev, spiritStones: prev.spiritStones + stonesCredit }));

    setTransactions(prev => [newTx, ...prev]);
    setUserSubscription(plan);
    
    // Set renewal date to 30 days from now
    const renewal = new Date();
    renewal.setDate(renewal.getDate() + 30);
    setSubscriptionRenewalDate(renewal);

    onTriggerToast('gold', 'Cultivation Tier Ascended', `Upgraded to ${plan.name}! Gained ${stonesCredit} complimentary Spirit Stones.`);
  };

  // ==========================================
  // 4. AUTHOR EARNINGS & PAYOUT SYSTEMS
  // ==========================================

  const handleVerifyTaxId = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taxForm.fullName || !taxForm.taxId || !taxForm.acceptTerms) {
      onTriggerToast('error', 'Tax Form Deficit', 'All identity fields must be complete and terms agreed to.');
      return;
    }

    setTaxIdVerified(true);
    onTriggerToast('success', 'W-8BEN / SSN Cleared', 'Identity validation complete. Payout routing channel established.');
  };

  const handleRequestPayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taxIdVerified) {
      onTriggerToast('error', 'Verification Deficit', 'You must verify your tax identity and financial clearance before withdrawing royalties.');
      return;
    }

    const withdrawAmount = parseFloat(payoutAmount);
    if (isNaN(withdrawAmount) || withdrawAmount < 100) {
      onTriggerToast('error', 'Threshold Restriction', 'The minimum disbursement threshold is $100.00 USD.');
      return;
    }

    if (withdrawAmount > authorRevenue.availableBalanceUSD) {
      onTriggerToast('error', 'Insufficient Royalties', 'Your available revenue balance is less than the requested amount.');
      return;
    }

    // Deduct available
    setAuthorRevenue(prev => ({
      ...prev,
      availableBalanceUSD: prev.availableBalanceUSD - withdrawAmount
    }));

    // Record Payout Request
    const newPayout: PayoutRequest = {
      id: `po-${Date.now()}`,
      timestamp: new Date(),
      amountUSD: withdrawAmount,
      method: payoutMethod === 'bank_transfer' ? 'bank_transfer' : 'paypal',
      status: 'pending',
      taxIdConfirmed: true
    };

    setPayouts(prev => [newPayout, ...prev]);
    onTriggerToast('gold', 'Payout Scroll Submitted', `Requested payout of $${withdrawAmount.toFixed(2)} USD to your linked portal.`);
    setPayoutAmount('100');
  };

  const handleTipAuthor = (e: React.FormEvent) => {
    e.preventDefault();
    const cost = parseInt(tipAmountStones);
    if (isNaN(cost) || cost <= 0) {
      onTriggerToast('error', 'Empty Vessel', 'Enter a valid positive number of Spirit Stones to tip.');
      return;
    }

    if (wallet.spiritStones < cost) {
      onTriggerToast('error', 'Depleted Vault', 'Insufficient Spirit Stones to dispatch tip. Please refill.');
      return;
    }

    // Deduct from reader
    setWallet(prev => ({ ...prev, spiritStones: prev.spiritStones - cost }));

    // Record Transaction
    const newTx: TransactionRecord = {
      id: `tx-tip-${Date.now()}`,
      timestamp: new Date(),
      type: 'tip',
      amountStones: -cost,
      amountUSD: 0,
      description: `Dispatched Spirit Tip to Author ${selectedAuthorForTip}`,
      status: 'completed',
      referenceId: `NIP-TIP-${Math.floor(Math.random() * 900000 + 100000)}`
    };

    setTransactions(prev => [newTx, ...prev]);
    onTriggerToast('gold', 'Tribute Received', `Dispatched tip of ${cost} Spirit Stones to ${selectedAuthorForTip}. Scribe inspired!`);

    // Add USD equivalent to author (70/30 split applies to tips as well)
    const usdEquivalent = (cost * 0.01) * (1 - authorRevenue.commissionRate);
    setAuthorRevenue(prev => ({
      ...prev,
      totalEarnedUSD: prev.totalEarnedUSD + usdEquivalent,
      availableBalanceUSD: prev.availableBalanceUSD + usdEquivalent,
      tipsReceivedUSD: prev.tipsReceivedUSD + usdEquivalent
    }));
  };

  // ==========================================
  // 5. COMMERCE REFUNDS & DISPUTES SYSTEM
  // ==========================================

  const handleFileDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTxForDispute) {
      onTriggerToast('error', 'Transaction Selection Required', 'Pick a recent transaction sequence from your record ledger.');
      return;
    }
    if (!disputeReasonText.trim()) {
      onTriggerToast('error', 'Details Missing', 'Describe the anomaly in the Qi transaction meridian.');
      return;
    }

    const newDispute: DisputeRecord = {
      id: `disp-${Date.now()}`,
      transactionId: selectedTxForDispute,
      reason: disputeReasonText,
      timestamp: new Date(),
      status: 'under_review'
    };

    setDisputes(prev => [newDispute, ...prev]);
    setDisputeReasonText('');
    setSelectedTxForDispute('');
    onTriggerToast('warning', 'Dispute Registered', 'Your ticket has been sent to our Financial Elders. Expect investigation within 24 hours.');
  };

  const handleSimulateDisputeResolution = (disputeId: string, action: 'refund' | 'reject') => {
    const dispute = disputes.find(d => d.id === disputeId);
    if (!dispute) return;

    if (action === 'refund') {
      // Find the transaction being disputed
      const tx = transactions.find(t => t.id === dispute.transactionId);
      if (tx) {
        // Reverse transaction values
        if (tx.amountStones < 0) {
          // It was a purchase/deduction, return stones
          setWallet(prev => ({ ...prev, spiritStones: prev.spiritStones + Math.abs(tx.amountStones) }));
        } else if (tx.amountUSD > 0) {
          // Cash refund simulated, would reverse balance
          onTriggerToast('info', 'External Reserve Refunded', `Simulated refunding $${tx.amountUSD} USD back to client account.`);
        }

        // Update tx status
        setTransactions(prev => prev.map(t => t.id === tx.id ? { ...t, status: 'refunded' } : t));
      }

      setDisputes(prev => prev.map(d => d.id === disputeId ? { ...d, status: 'resolved_refunded', responseSnippet: 'Refund processed. Platform integrity maintained.' } : d));
      onTriggerToast('success', 'Refund Handshake Complete', 'Transaction reversed. Spirit stones returned to user wallet.');
    } else {
      setDisputes(prev => prev.map(d => d.id === disputeId ? { ...d, status: 'rejected', responseSnippet: 'No duplicate billing detected on database audit.' } : d));
      onTriggerToast('error', 'Claim Discharged', 'Financial claim rejected. Fraud filters confirmed a legitimate transaction.');
    }
  };

  return (
    <div className="space-y-8 select-text" id="monetization-pavilion-matrix">
      
      {/* ==========================================
          A. BRAND HERO HEADER & CURRENCY STATUS
          ========================================== */}
      <div className="p-6 bg-zinc-900/40 border border-[var(--border-color)] rounded-2xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 relative z-10">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[var(--accent-gold)] uppercase font-bold block">
            SACRED REVENUE MATRICES
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
            Platform Treasury & Wallet
          </h2>
          <p className="text-xs text-[var(--text-secondary)] max-w-xl">
            Acquire Spirit Stones, subscribe to advanced disciple tiers, unlock fast-pass chapters, dispatch author tips, and manage payout ledgers under regional pricing.
          </p>
        </div>

        {/* Dynamic Reader Wallet Indicator */}
        <div className="p-4 bg-zinc-950/90 border border-zinc-800 rounded-xl space-y-3 relative z-10 w-full lg:w-96 shrink-0">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
            <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider">YOUR PLATFORM CORE</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-[9px] text-emerald-400 font-bold font-mono">Secure Node</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-[var(--text-muted)] block font-mono">SPIRIT STONES</span>
              <div className="flex items-center gap-1.5">
                <Coins className="w-4.5 h-4.5 text-[var(--accent-gold)]" />
                <strong className="text-lg text-[var(--text-primary)]">{wallet.spiritStones}</strong>
              </div>
            </div>
            
            <div className="space-y-1 border-l border-zinc-800 pl-4">
              <span className="text-[10px] text-[var(--text-muted)] block font-mono">BONUS CREDITS</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <strong className="text-lg text-[var(--text-primary)]">{wallet.bonusCredits}</strong>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-[10px] text-[var(--text-muted)] border-t border-zinc-900">
            <span>Level: <strong className="text-white capitalize">{userSubscription.level}</strong></span>
            <span>Gateway: <strong className="text-white">AetherCard</strong></span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button 
              onClick={() => setShowTopUpModal(true)}
              className="py-1.5 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold uppercase rounded-lg transition-all text-center cursor-pointer flex items-center justify-center gap-1"
            >
              <Coins className="w-3.5 h-3.5" />
              Recharge Stones
            </button>
            <button 
              onClick={() => setActiveTab('chapters')}
              className="py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-850 text-[10px] font-bold uppercase rounded-lg transition-all text-center cursor-pointer"
            >
              Unlock Chapters
            </button>
          </div>
        </div>

        <div className="absolute top-0 right-0 w-80 h-80 bg-[var(--accent-purple)] opacity-[0.02] rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* ==========================================
          SANDBOX SIMULATOR & SECURITY BARRIERS
          ========================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-zinc-950/40 p-4 border border-zinc-900 rounded-xl text-xs">
        <div className="space-y-1">
          <span className="font-bold text-white flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-gold)]" />
            Vanguard Security Sandbox
          </span>
          <p className="text-[10px] text-[var(--text-muted)]">Induce payment processing failures, anti-fraud triggers, and multi-currency exchange rates.</p>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-zinc-400 block uppercase font-mono">REGIONAL PRICING PLANE</label>
          <div className="grid grid-cols-5 gap-1 bg-zinc-900 p-0.5 rounded-lg border border-zinc-800">
            {(['USD', 'EUR', 'GBP', 'NGN', 'KES'] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => {
                  setSelectedCurrency(curr);
                  onTriggerToast('info', 'Exchange Plane Translocated', `Subscribed checkout interfaces transformed to ${curr} pricing matrix.`);
                }}
                className={`py-1 rounded text-[9px] font-bold cursor-pointer transition-all ${
                  selectedCurrency === curr 
                    ? 'bg-[var(--accent-purple)] text-white shadow-xs' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-end">
          <button 
            onClick={() => {
              setSimPaymentFailure(!simPaymentFailure);
              onTriggerToast(simPaymentFailure ? 'success' : 'error', simPaymentFailure ? 'Meridian Unlocked' : 'Transaction Block Activated', simPaymentFailure ? 'Cleared payment gateway bottlenecks.' : 'Simulation forced card failures activated.');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
              simPaymentFailure 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)]'
            }`}
          >
            {simPaymentFailure ? 'Reset Card Gateway' : 'Forced Failure'}
          </button>
          
          <button 
            onClick={() => {
              setSimFraudAlert(!simFraudAlert);
              onTriggerToast(simFraudAlert ? 'success' : 'warning', simFraudAlert ? 'Fraud Flag Cleared' : 'Platform Fraud Alert Mode', simFraudAlert ? 'Cleared security screening mocks.' : 'Anti-money-laundering block mock activated.');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[9px] font-bold uppercase transition-all cursor-pointer ${
              simFraudAlert 
                ? 'bg-orange-600 text-white animate-pulse' 
                : 'bg-zinc-900 hover:bg-zinc-800 text-[var(--text-secondary)]'
            }`}
          >
            {simFraudAlert ? 'Clear Suspicion' : 'Force Fraud Block'}
          </button>
        </div>
      </div>

      {/* ==========================================
          B. SUB-TABS CORE NAVIGATION BAR
          ========================================== */}
      <div className="flex border-b border-[var(--border-color)] justify-start gap-1 p-1 bg-zinc-950/40 rounded-full max-w-2xl overflow-x-auto scrollbar-none">
        {[
          { id: 'wallet', label: 'Stones Shop & Wallet', icon: Coins },
          { id: 'chapters', label: 'Premium Scriptures', icon: Lock },
          { id: 'subscriptions', label: 'Divine Memberships', icon: Award },
          { id: 'author_earnings', label: 'Author Treasury', icon: Landmark },
          { id: 'disputes', label: 'Disputes & Disputes', icon: Scale }
        ].map((tab) => {
          const IconComp = tab.icon;
          const isSelected = activeTab === tab.id;
          
          return (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-3.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                isSelected 
                  ? 'bg-[var(--accent-purple)] text-white shadow-md' 
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==========================================
          C. MAIN INTERACTIVE CONTENT AREA
          ========================================== */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: STONES SHOP & WALLET TOP-UP */}
        {activeTab === 'wallet' && (
          <motion.div 
            key="wallet-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            
            {/* STONES OFFER GRID */}
            <div className="space-y-3">
              <h3 className="font-display font-black text-sm text-[var(--text-primary)] uppercase tracking-wider flex items-center gap-2">
                <Coins className="w-4 h-4 text-[var(--accent-gold)]" />
                Refine Spirit Coins (Recharge Packages)
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Acquiring Spirit Coins supports your authors via a 70% direct royalty payout structure. Choose a spiritual package:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {TOP_UP_PACKAGES.map((pkg) => (
                  <div 
                    key={pkg.id} 
                    className={`p-4 bg-zinc-950/60 border rounded-xl flex flex-col justify-between transition-all relative overflow-hidden ${
                      pkg.popular 
                        ? 'border-[var(--accent-gold)] bg-amber-500/[0.03] scale-102 shadow-xs' 
                        : 'border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {pkg.popular && (
                      <span className="absolute top-0 right-0 bg-[var(--accent-gold)] text-black font-mono font-bold text-[8px] uppercase px-1.5 py-0.5 rounded-bl">
                        Vanguard Choice
                      </span>
                    )}

                    <div className="space-y-2">
                      <span className="text-[10px] text-[var(--text-muted)] uppercase block font-mono">SPIRIT TIER</span>
                      <h4 className="font-display font-black text-lg text-white flex items-center gap-1">
                        {pkg.stones}
                        <span className="text-xs font-bold text-[var(--accent-gold)]">Stones</span>
                      </h4>
                      {pkg.bonus > 0 && (
                        <div className="inline-flex items-center gap-1 text-[9px] text-purple-400 font-mono bg-purple-500/10 px-1.5 py-0.5 rounded">
                          <Sparkles className="w-3 h-3" />
                          +{pkg.bonus} Bonus Qi
                        </div>
                      )}
                    </div>

                    <div className="pt-4 space-y-2 border-t border-zinc-900 mt-4">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[9px] text-zinc-500 font-mono">Regional Cost:</span>
                        <strong className="text-xs text-white">{convertUSDToRegional(pkg.priceUSD)}</strong>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedPackage(pkg);
                          setShowTopUpModal(true);
                        }}
                        className="w-full py-1.5 bg-zinc-900 hover:bg-[var(--accent-gold)] hover:text-black text-[10px] font-bold uppercase rounded transition-all cursor-pointer text-center block"
                      >
                        Refine Core
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PAYMENT SOURCES & PROMO CENTER */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* L: PAYMENT CARDS & METHODS */}
              <div className="lg:col-span-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <h4 className="font-display font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-purple-400" />
                    Linked Payment Channels
                  </h4>
                  <button 
                    onClick={() => setShowAddPaymentMethod(!showAddPaymentMethod)}
                    className="text-[10px] text-[var(--accent-gold)] hover:underline flex items-center gap-1 cursor-pointer font-bold uppercase"
                  >
                    <Plus className="w-3 h-3" /> Link Gate
                  </button>
                </div>

                {/* Collapsible Payment Form */}
                {showAddPaymentMethod && (
                  <form onSubmit={handleAddPaymentMethod} className="p-4 bg-zinc-950 border border-purple-500/25 rounded-xl space-y-3">
                    <h5 className="text-[11px] font-bold text-white uppercase font-mono">Establish a Secure Vault Anchor</h5>
                    
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { type: 'card', label: 'Card' },
                        { type: 'paypal', label: 'PayPal' },
                        { type: 'mobile_money', label: 'Mobile Money' }
                      ].map((m) => (
                        <button
                          key={m.type}
                          type="button"
                          onClick={() => setPaymentMethodForm(prev => ({ ...prev, type: m.type as any }))}
                          className={`py-1.5 rounded text-[10px] font-bold uppercase transition-all border cursor-pointer ${
                            paymentMethodForm.type === m.type 
                              ? 'bg-purple-500/10 border-purple-500/45 text-purple-400' 
                              : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    {paymentMethodForm.type === 'card' && (
                      <div className="space-y-2 text-xs">
                        <div className="space-y-1">
                          <label className="text-[9px] text-zinc-400 block font-mono">CARD SEQUENCE (16 DIGITS)</label>
                          <input 
                            type="text" 
                            placeholder="4000 1234 5678 9010" 
                            value={paymentMethodForm.cardNumber}
                            onChange={(e) => setPaymentMethodForm(prev => ({ ...prev, cardNumber: e.target.value }))}
                            className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-[9px] text-zinc-400 block font-mono">EXPIRATION</label>
                            <input 
                              type="text" 
                              placeholder="MM/YY" 
                              value={paymentMethodForm.cardExpiry}
                              onChange={(e) => setPaymentMethodForm(prev => ({ ...prev, cardExpiry: e.target.value }))}
                              className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-zinc-400 block font-mono">SECURITY SIGN (CVV)</label>
                            <input 
                              type="password" 
                              placeholder="***" 
                              value={paymentMethodForm.cardCvv}
                              onChange={(e) => setPaymentMethodForm(prev => ({ ...prev, cardCvv: e.target.value }))}
                              className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethodForm.type === 'paypal' && (
                      <div className="space-y-1 text-xs">
                        <label className="text-[9px] text-zinc-400 block font-mono">PAYPAL EMAIL ADDRESS</label>
                        <input 
                          type="email" 
                          placeholder="daoist@heavenlygate.org" 
                          value={paymentMethodForm.paypalEmail}
                          onChange={(e) => setPaymentMethodForm(prev => ({ ...prev, paypalEmail: e.target.value }))}
                          className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white"
                        />
                      </div>
                    )}

                    {paymentMethodForm.type === 'mobile_money' && (
                      <div className="space-y-1 text-xs">
                        <label className="text-[9px] text-zinc-400 block font-mono">MOBILE MONEY PHONE NUMBER</label>
                        <input 
                          type="text" 
                          placeholder="+234 812 345 6789" 
                          value={paymentMethodForm.phoneNo}
                          onChange={(e) => setPaymentMethodForm(prev => ({ ...prev, phoneNo: e.target.value }))}
                          className="w-full bg-zinc-900 border border-zinc-850 p-2 rounded text-xs text-white"
                        />
                      </div>
                    )}

                    <div className="flex gap-2 pt-2">
                      <button 
                        type="submit"
                        className="flex-1 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold uppercase rounded cursor-pointer"
                      >
                        Secure Link
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setShowAddPaymentMethod(false)}
                        className="px-3 py-1.5 bg-zinc-900 text-zinc-400 text-[10px] font-bold uppercase rounded cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {paymentMethods.length === 0 ? (
                  <div className="p-6 text-center border border-dashed border-zinc-800 rounded-xl space-y-2">
                    <CreditCard className="w-8 h-8 text-zinc-600 mx-auto" />
                    <h5 className="text-xs font-bold text-zinc-400">No payment channels established</h5>
                    <p className="text-[10px] text-[var(--text-muted)] max-w-sm mx-auto">Link credit sources or Mobile Money phones to refine premium spirit tokens.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {paymentMethods.map((m) => (
                      <div key={m.id} className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-xl flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-zinc-900 flex items-center justify-center shrink-0">
                            {m.type === 'card' ? <CreditCard className="w-4 h-4 text-blue-400" /> : m.type === 'paypal' ? <Smartphone className="w-4 h-4 text-indigo-400" /> : <Smartphone className="w-4 h-4 text-emerald-400" />}
                          </div>
                          <div>
                            <span className="font-bold text-white block">{m.label}</span>
                            <span className="text-[9px] text-[var(--text-muted)]">Anchor: {m.expiryOrPhone}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {m.isDefault ? (
                            <span className="px-1.5 py-0.5 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[8px] font-mono font-bold rounded uppercase">
                              Primary Gateway
                            </span>
                          ) : (
                            <button 
                              onClick={() => handleSetDefaultPaymentMethod(m.id)}
                              className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-[9px] font-bold uppercase rounded text-zinc-400 hover:text-white cursor-pointer"
                            >
                              Make Primary
                            </button>
                          )}
                          <button 
                            onClick={() => handleRemovePaymentMethod(m.id)}
                            className="p-1 text-red-500 hover:bg-red-500/10 rounded cursor-pointer"
                            title="Unlink"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* R: PROMOS & STONES CALCULATOR */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-amber-500" />
                  Coupons & Promos
                </h4>

                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <p className="text-[10px] text-[var(--text-secondary)]">
                    Inscribe promotional core runes here to claim free credits or discount your stone refills. (Try <strong className="text-[var(--accent-gold)]">ALCH_BOOST_20</strong> or <strong className="text-[var(--accent-gold)]">FREE_STONES_10</strong>)
                  </p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. ALCH_BOOST_20" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-zinc-950 border border-zinc-800 p-2 rounded text-xs text-white uppercase font-mono"
                    />
                    <button 
                      type="submit"
                      className="px-3 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold uppercase rounded cursor-pointer"
                    >
                      Inscribe
                    </button>
                  </div>
                </form>

                <div className="pt-2 border-t border-zinc-900 space-y-3">
                  <span className="text-[10px] text-[var(--text-muted)] uppercase block font-mono">Sovereign Rules</span>
                  <ul className="text-[10px] text-zinc-400 space-y-1">
                    <li className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-500 shrink-0" />
                      Platform Split: 70% direct to authors.
                    </li>
                    <li className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-500 shrink-0" />
                      Free preview chapters never expire.
                    </li>
                    <li className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-500 shrink-0" />
                      Refund disputes reviewed within 24 hours.
                    </li>
                  </ul>
                </div>
              </div>

            </div>

            {/* TRANSACTION REGISTER HISTORY */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
              <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center gap-1.5">
                <History className="w-4 h-4 text-emerald-400" />
                Treasury Ledger (Receipts & Logs)
              </h4>

              {transactions.length === 0 ? (
                <div className="p-6 text-center text-zinc-500">
                  No transaction handshakes recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-400">
                    <thead>
                      <tr className="border-b border-zinc-900 text-zinc-500 uppercase tracking-wider text-[9px] font-mono">
                        <th className="py-2.5">Date</th>
                        <th className="py-2.5">Transaction</th>
                        <th className="py-2.5">Platform Coins</th>
                        <th className="py-2.5">Total Amount</th>
                        <th className="py-2.5">Linked Channel</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-zinc-950/20">
                          <td className="py-3 font-mono text-[10px]">
                            {tx.timestamp.toLocaleDateString()}
                          </td>
                          <td className="py-3">
                            <div>
                              <strong className="text-zinc-200 block">{tx.description}</strong>
                              <span className="text-[9px] text-zinc-600 font-mono">Ref: {tx.referenceId}</span>
                            </div>
                          </td>
                          <td className="py-3 font-mono font-bold">
                            {tx.amountStones === 0 ? (
                              <span className="text-zinc-600">—</span>
                            ) : tx.amountStones > 0 ? (
                              <span className="text-emerald-400">+{tx.amountStones} Qi</span>
                            ) : (
                              <span className="text-amber-500">{tx.amountStones} Qi</span>
                            )}
                          </td>
                          <td className="py-3 font-mono text-zinc-200 font-semibold">
                            {tx.amountUSD === 0 ? 'Free/Bonus' : convertUSDToRegional(tx.amountUSD)}
                          </td>
                          <td className="py-3 text-[10px] text-zinc-500">
                            {tx.paymentMethodUsed || 'System Balance'}
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase font-mono ${
                              tx.status === 'completed' 
                                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                                : tx.status === 'failed' 
                                ? 'bg-red-500/10 border border-red-500/20 text-red-400' 
                                : tx.status === 'refunded' 
                                ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400'
                                : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                            }`}>
                              {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* TOP-UP RECHARGE CONFIRMATION DIALOG MODAL */}
            {showTopUpModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs select-text">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full max-w-md p-6 bg-zinc-950 border border-amber-500/30 rounded-2xl space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <h4 className="font-display font-black text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Coins className="w-5 h-5 text-[var(--accent-gold)]" />
                      Refining Confirmation
                    </h4>
                    <button 
                      onClick={() => setShowTopUpModal(false)}
                      className="text-zinc-500 hover:text-white text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-zinc-900/60 rounded-xl space-y-2">
                      <span className="text-[10px] text-[var(--text-muted)] block uppercase font-mono">SELECTED RECHARGE</span>
                      <div className="flex justify-between items-baseline">
                        <strong className="text-lg text-white font-display font-black">{selectedPackage.stones} Spirit Stones</strong>
                        <span className="text-sm text-white font-mono">{convertUSDToRegional(selectedPackage.priceUSD)}</span>
                      </div>
                      <span className="text-[10px] text-purple-400 block">+ {selectedPackage.bonus} Complementary bonus credits included</span>
                    </div>

                    {/* Regional Exchange Rate Conversion indicator */}
                    <div className="flex items-center justify-between text-xs text-zinc-400 p-2 border-b border-zinc-900">
                      <span>Refining Target:</span>
                      <strong className="text-white font-mono">{convertUSDToRegional(selectedPackage.priceUSD)} {selectedCurrency}</strong>
                    </div>

                    {couponDiscountPercent > 0 && (
                      <div className="flex items-center justify-between text-xs text-emerald-400 p-2 bg-emerald-500/5 rounded">
                        <span>Dynamic Promo Applied (20% Off):</span>
                        <strong className="font-mono">-{convertUSDToRegional(selectedPackage.priceUSD * 0.2)}</strong>
                      </div>
                    )}

                    {/* Primary payment indicator */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-zinc-400 block uppercase font-mono">PRIMARY TRANSFER SOURCE</span>
                      {paymentMethods.length === 0 ? (
                        <div className="p-3 bg-red-950/10 border border-red-500/25 rounded-lg text-xs text-red-400">
                          Please link a card or phone wallet before authorizing this transaction.
                        </div>
                      ) : (
                        <div className="p-3 bg-zinc-900 rounded-lg flex items-center justify-between text-xs text-white">
                          <span>{paymentMethods.find(p => p.isDefault)?.label}</span>
                          <span className="text-[10px] text-zinc-500 font-mono">Secure Token</span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 bg-zinc-900/40 border border-zinc-800 rounded-lg text-[10px] text-[var(--text-muted)] leading-relaxed">
                      By authorizing this transaction, you accept that 70% of the proceeds are cleared into Author split escrow. Bonus credits expire within 12 months.
                    </div>
                  </div>

                  <div className="flex gap-3 pt-3">
                    <button 
                      onClick={handlePurchaseStones}
                      disabled={paymentMethods.length === 0}
                      className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-black text-xs font-bold uppercase rounded-xl transition-all cursor-pointer"
                    >
                      Authorize Transfer
                    </button>
                    <button 
                      onClick={() => setShowTopUpModal(false)}
                      className="px-4 py-2.5 bg-zinc-900 text-zinc-400 text-xs font-bold uppercase rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              </div>
            )}

          </motion.div>
        )}

        {/* TAB 2: CHAPTER UNLOCK SYSTEM & FREE PREVIEWS */}
        {activeTab === 'chapters' && (
          <motion.div 
            key="chapters-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            
            <div className="p-5 bg-zinc-900/30 border border-zinc-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display font-black text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[var(--accent-gold)]" />
                  Premium Scripture Index & Locks
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Unlock future chapters or acquire a complete scripture passes for premium story contents.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <select 
                  value={selectedNovel} 
                  onChange={(e) => setSelectedNovel(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 p-2 rounded text-xs text-white"
                >
                  {FEATURED_NOVELS.map(n => <option key={n.title} value={n.title}>{n.title}</option>)}
                </select>

                <button 
                  onClick={handleUnlockAllPremium}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-400 text-black text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                >
                  Unlock All Pass (20% Off!)
                </button>
              </div>
            </div>

            {/* CHAPTER INTERACTIVE CHANNELS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapters.map((ch) => (
                <div 
                  key={ch.chapterId}
                  className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                    ch.isUnlocked 
                      ? 'bg-zinc-950/40 border-zinc-900' 
                      : 'bg-gradient-to-r from-zinc-950 via-zinc-950 to-zinc-900 border-zinc-850'
                  }`}
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">CH {ch.chapterNumber}</span>
                      <h4 className="text-xs font-bold text-white truncate block">{ch.title}</h4>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] truncate block">{ch.novelTitle}</p>
                    
                    <div className="flex items-center gap-2 pt-1">
                      {ch.isPremium ? (
                        <span className="px-1.5 py-0.5 bg-amber-500/15 border border-amber-500/20 text-[var(--accent-gold)] text-[8px] font-mono font-bold rounded uppercase">
                          Premium Scripture
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-mono font-bold rounded uppercase">
                          Free Preview
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    {ch.isUnlocked ? (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/5 text-emerald-400 border border-emerald-500/25 rounded-lg text-xs font-mono">
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Readable</span>
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleUnlockChapter(ch.chapterId)}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Unlock ({ch.priceStones} Qi)</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        )}

        {/* TAB 3: MEMBERSHIPS & SUBSCRIPTIONS */}
        {activeTab === 'subscriptions' && (
          <motion.div 
            key="subscriptions-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            
            <div className="text-center space-y-2 max-w-xl mx-auto py-4">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-wider">
                Venerable Cultivation Memberships
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Acquire premium core subscription matrix filters. Disciple members gain unlimited free access, monthly coin grants, and visual aura features.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const isSelected = userSubscription.id === plan.id;
                return (
                  <div 
                    key={plan.id}
                    className={`bg-gradient-to-b ${plan.color} border p-5 rounded-2xl flex flex-col justify-between space-y-6 transition-all ${
                      isSelected ? 'ring-2 ring-purple-500 ring-offset-2 ring-offset-black scale-102' : 'opacity-90'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[9px] text-[var(--accent-gold)] uppercase font-mono tracking-widest block font-bold">SOVEREIGN PLANE</span>
                        <h4 className="font-display font-black text-base text-white">{plan.name}</h4>
                      </div>

                      <div className="border-t border-zinc-900 pt-3">
                        <span className="text-2xl font-black text-white font-mono">
                          {plan.priceMonthly === 0 ? 'Free' : convertUSDToRegional(plan.priceMonthly)}
                        </span>
                        {plan.priceMonthly > 0 && <span className="text-[10px] text-zinc-500 font-mono">/month</span>}
                      </div>

                      <ul className="space-y-2 text-[10px] text-zinc-400">
                        {plan.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                            <Check className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-zinc-950">
                      {isSelected ? (
                        <div className="w-full py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center text-[10px] font-bold uppercase rounded-xl font-mono">
                          ✓ Active Membership
                        </div>
                      ) : (
                        <button 
                          onClick={() => handleSubscribeToPlan(plan.id)}
                          className="w-full py-2 bg-zinc-900 hover:bg-white hover:text-black text-[10px] font-bold uppercase rounded-xl transition-all cursor-pointer text-center block"
                        >
                          {plan.priceMonthly === 0 ? 'Downgrade' : 'Ascend Tier'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Renewal and status panels */}
            {subscriptionRenewalDate && (
              <div className="p-4 bg-purple-950/10 border border-purple-500/20 rounded-xl flex items-center justify-between text-xs text-purple-400 max-w-md mx-auto">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Next automatic renewal schedule:</span>
                </div>
                <strong className="font-mono">{subscriptionRenewalDate.toLocaleDateString()} ({convertUSDToRegional(userSubscription.priceMonthly)})</strong>
              </div>
            )}

          </motion.div>
        )}

        {/* TAB 4: AUTHOR EARNINGS & TREASURY */}
        {activeTab === 'author_earnings' && (
          <motion.div 
            key="author-earnings-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            
            {/* AUDITING HEADER */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl">
                <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">ROYALTY ACCUMULATED</span>
                <strong className="text-xl text-white block mt-1">${authorRevenue.totalEarnedUSD.toFixed(2)}</strong>
                <span className="text-[9px] text-zinc-500 block">Life-time gross sales ledger</span>
              </div>
              
              <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl">
                <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">ESCROW PENDING</span>
                <strong className="text-xl text-amber-500 block mt-1">${authorRevenue.pendingBalanceUSD.toFixed(2)}</strong>
                <span className="text-[9px] text-zinc-500 block">Escrow hold security buffer</span>
              </div>

              <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl">
                <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">WITHDRAWABLE REVENUE</span>
                <strong className="text-xl text-emerald-400 block mt-1">${authorRevenue.availableBalanceUSD.toFixed(2)}</strong>
                <span className="text-[9px] text-zinc-500 block">Available clearance balance</span>
              </div>

              <div className="p-4 bg-purple-950/20 border border-purple-500/25 rounded-xl">
                <span className="text-[9px] text-[var(--text-muted)] font-mono block uppercase">TIPS EARNED</span>
                <strong className="text-xl text-purple-400 block mt-1">${authorRevenue.tipsReceivedUSD.toFixed(2)}</strong>
                <span className="text-[9px] text-zinc-500 block">From reader appreciation</span>
              </div>
            </div>

            {/* SPLIT CONFIGURATION PANELS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* CLEARANCE WITHDRAWAL ENGINE */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center gap-1.5">
                  <Landmark className="w-4 h-4 text-emerald-400" />
                  Royalties Clearance & Payout
                </h4>

                {taxIdVerified ? (
                  <form onSubmit={handleRequestPayout} className="space-y-4">
                    <div className="p-3 bg-zinc-950/60 border border-emerald-500/15 rounded-lg text-xs text-zinc-400 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Financial verification complete. IRS W-8BEN/W-9 verified for tax filing.</span>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400 block font-mono">PAYOUT CHANNEL TYPE</label>
                      <select 
                        value={payoutMethod} 
                        onChange={(e) => setPayoutMethod(e.target.value as any)}
                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-xs text-white"
                      >
                        <option value="bank_transfer">Direct Bank Wire ACH</option>
                        <option value="paypal">PayPal Merchant Account</option>
                      </select>
                    </div>

                    <div className="space-y-1 text-xs">
                      <label className="text-[10px] text-zinc-400 block font-mono">WITHDRAW AMOUNT (MIN $100.00)</label>
                      <div className="flex gap-2">
                        <input 
                          type="number" 
                          min="100"
                          max={authorRevenue.availableBalanceUSD}
                          placeholder="500" 
                          value={payoutAmount}
                          onChange={(e) => setPayoutAmount(e.target.value)}
                          className="flex-1 bg-zinc-950 border border-zinc-800 p-2 rounded text-xs text-white font-mono"
                        />
                        <button 
                          type="submit"
                          className="px-4 bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-bold uppercase rounded cursor-pointer"
                        >
                          Request Payout
                        </button>
                      </div>
                      <span className="text-[9px] text-zinc-500">Maximum withdrawable: ${authorRevenue.availableBalanceUSD.toFixed(2)} USD</span>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyTaxId} className="space-y-4">
                    <div className="p-3 bg-amber-500/5 border border-amber-500/20 text-amber-500 text-xs rounded-lg space-y-1 leading-relaxed">
                      <strong className="block flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> Compliance Clearance Required</strong>
                      To comply with global anti-laundering systems and tax withholding codes, you must confirm your tax identity before receiving disbursements.
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="space-y-1">
                        <label className="text-[9px] text-zinc-400 block font-mono">LEGAL FULL NAME</label>
                        <input 
                          type="text" 
                          placeholder="Lu Chen" 
                          value={taxForm.fullName}
                          onChange={(e) => setTaxForm(prev => ({ ...prev, fullName: e.target.value }))}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] text-zinc-400 block font-mono">TAX ID / SSN / EIN</label>
                        <input 
                          type="text" 
                          placeholder="XX-XXXXXXX" 
                          value={taxForm.taxId}
                          onChange={(e) => setTaxForm(prev => ({ ...prev, taxId: e.target.value }))}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-white"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-xs text-zinc-400 select-none cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={taxForm.acceptTerms}
                        onChange={(e) => setTaxForm(prev => ({ ...prev, acceptTerms: e.target.checked }))}
                        className="accent-purple-500 cursor-pointer"
                      />
                      <span>I confirm under penalty of perjury that this data is accurate.</span>
                    </label>

                    <button 
                      type="submit"
                      className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold uppercase rounded-lg transition-all cursor-pointer"
                    >
                      Verify Legal Identity
                    </button>
                  </form>
                )}
              </div>

              {/* TIPPING SIMULATOR */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-purple-400" />
                  Divine Tribute (Simulate Reader Tips)
                </h4>

                <form onSubmit={handleTipAuthor} className="space-y-4">
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Dispatched Spirit Stones transfer USD equivalent straight to the author's treasury wallet. Scribes receive a 70% share instantly.
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-400 block font-mono">TARGET SCRIBE</label>
                      <select 
                        value={selectedAuthorForTip} 
                        onChange={(e) => setSelectedAuthorForTip(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-white"
                      >
                        <option value="Grandmaster Void">Grandmaster Void</option>
                        <option value="Cyber Quill">Cyber Quill</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-400 block font-mono">STONES TRIBUTE</label>
                      <select 
                        value={tipAmountStones} 
                        onChange={(e) => setTipAmountStones(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-white font-mono"
                      >
                        <option value="100">100 Stones</option>
                        <option value="500">500 Stones</option>
                        <option value="1000">1000 Stones</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold uppercase rounded-lg transition-all cursor-pointer"
                  >
                    Send Tribute
                  </button>
                </form>
              </div>

            </div>

            {/* DISBURSEMENT LOGS */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-3">
              <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2">
                Payout Disbursement History
              </h4>

              {payouts.length === 0 ? (
                <div className="p-6 text-center text-zinc-600 text-xs">
                  No disbursement clearances recorded on this soul matrix.
                </div>
              ) : (
                <div className="space-y-2">
                  {payouts.map((po) => (
                    <div key={po.id} className="p-3 bg-zinc-950/30 border border-zinc-900 rounded-lg flex items-center justify-between text-xs font-mono text-zinc-400">
                      <div>
                        <span className="text-white block font-sans">USD ${po.amountUSD.toFixed(2)}</span>
                        <span className="text-[9px] text-zinc-600">Disbursed via {po.method} • {po.timestamp.toLocaleDateString()}</span>
                      </div>

                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        po.status === 'disbursed' 
                          ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                          : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                      }`}>
                        {po.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </motion.div>
        )}

        {/* TAB 5: REFUNDS & DISPUTES SYSTEM */}
        {activeTab === 'disputes' && (
          <motion.div 
            key="disputes-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            
            {/* L: FILE DISPUTE CLAIM */}
            <div className="lg:col-span-1 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
              <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2">
                Request a refund / dispute
              </h4>

              <form onSubmit={handleFileDispute} className="space-y-4">
                <p className="text-[10px] text-[var(--text-secondary)]">
                  If you experienced double charges, duplicate unlocks, or network lag, file a ticket sequence directly with financial auditors.
                </p>

                <div className="space-y-1">
                  <label className="text-[9px] text-zinc-400 block font-mono">TARGET TX REFERENCE ID</label>
                  <select 
                    value={selectedTxForDispute}
                    onChange={(e) => setSelectedTxForDispute(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-xs text-white"
                  >
                    <option value="">Select Transaction</option>
                    {transactions.map(t => <option key={t.id} value={t.id}>{t.description.slice(0,35)}... (${t.amountUSD || t.amountStones})</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-zinc-400 block font-mono">EXPLANATION OF THE ISSUES</label>
                  <textarea 
                    rows={4}
                    placeholder="Double charged during high latency spikes..."
                    value={disputeReasonText}
                    onChange={(e) => setDisputeReasonText(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-xs text-white focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold uppercase rounded-lg transition-all cursor-pointer"
                >
                  Submit Dispute Claim
                </button>
              </form>
            </div>

            {/* R: DISPUTES LEDGER & MODERATION REVIEW QUEUE */}
            <div className="lg:col-span-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-5 space-y-4">
              <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center justify-between">
                <span>Refund Review Board (Auditor Workspace)</span>
                <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-[9px] text-zinc-500 font-mono">Audit Desk</span>
              </h4>

              {disputes.length === 0 ? (
                <div className="p-6 text-center text-zinc-600 text-xs">
                  No disputes or active refund challenges pending in this sector.
                </div>
              ) : (
                <div className="space-y-3">
                  {disputes.map((d) => (
                    <div key={d.id} className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <div>
                          <strong className="text-white block uppercase font-mono text-[10px]">CLAIM {d.id}</strong>
                          <span className="text-[9px] text-zinc-500">Tx Target: {d.transactionId} • {d.timestamp.toLocaleDateString()}</span>
                        </div>

                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase font-mono ${
                          d.status === 'resolved_refunded' 
                            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                            : d.status === 'rejected' 
                            ? 'bg-red-500/10 border border-red-500/20 text-red-400' 
                            : 'bg-amber-500/10 border border-amber-500/20 text-amber-400 animate-pulse'
                        }`}>
                          {d.status}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-400 italic">
                        "{d.reason}"
                      </p>

                      {d.responseSnippet && (
                        <div className="p-2.5 bg-zinc-900 rounded text-[11px] text-zinc-500">
                          <strong>Response:</strong> {d.responseSnippet}
                        </div>
                      )}

                      {/* Simulation controls for moderator reviews */}
                      {d.status === 'under_review' && (
                        <div className="flex justify-end gap-2 border-t border-zinc-900 pt-2 text-[10px]">
                          <button 
                            onClick={() => handleSimulateDisputeResolution(d.id, 'refund')}
                            className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded cursor-pointer uppercase font-bold"
                          >
                            Approve Refund
                          </button>
                          <button 
                            onClick={() => handleSimulateDisputeResolution(d.id, 'reject')}
                            className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded cursor-pointer uppercase font-bold"
                          >
                            Reject Dispute
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
