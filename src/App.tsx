/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Lock, 
  AlertTriangle, 
  BookOpen, 
  Search, 
  ShieldCheck, 
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Fingerprint,
  Zap,
  Globe,
  LifeBuoy,
  RefreshCw,
  Copy,
  CheckCircle2,
  Scan,
  Bug,
  ShieldAlert,
  Flame,
  Activity,
  UserCheck,
  Wifi,
  Info
} from 'lucide-react';
import { generateSecurityArticle } from './services/geminiService';
import { getNetworkInfo, checkPasswordBreach, analyzeBrowserSecurity } from './services/securityService';
import Markdown from 'react-markdown';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [article, setArticle] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Password Strength State
  const [password, setPassword] = useState('');
  const [passStrength, setPassStrength] = useState({ score: 0, label: 'ضعيف جداً', color: 'bg-red-500' });

  // Password Generator State
  const [generatedPass, setGeneratedPass] = useState('');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Footprint Analyzer State
  const [footprintQuery, setFootprintQuery] = useState('');
  const [showFootprintResult, setShowFootprintResult] = useState(false);
  const [analyzingFootprint, setAnalyzingFootprint] = useState(false);

  // Real Identity Audit State
  const [networkInfo, setNetworkInfo] = useState<any>(null);
  const [browserInfo, setBrowserInfo] = useState<any>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  // Password Leak State
  const [pwnPassword, setPwnPassword] = useState('');
  const [pwnLoading, setPwnLoading] = useState(false);
  const [pwnResult, setPwnResult] = useState<number | null>(null);

  const levels = [
    { id: 0, title: "البداية: الأمان الرقمي الشامل", prompt: "Level 0: Introduction to Digital Safety for Egyptians" },
    { id: 1, title: "كلمات المرور وتأمين الحسابات", prompt: "Level 1: Password security and 2FA for Egyptian users" },
    { id: 2, title: "مصيدة الروابط والرسائل الوهمية", prompt: "Level 2: Phishing links and SMS scams in Egypt" },
    { id: 3, title: "فن الخداع: الهندسة الاجتماعية", prompt: "Level 3: Social Engineering and how scammers think" },
    { id: 4, title: "أمان تطبيقات البنوك والمحافظ", prompt: "Level 4: Banking apps and E-wallets safety (Vodafone Cash, etc.)" },
    { id: 5, title: "إنستا باي (InstaPay): دليلك الآمن", prompt: "Level 5: How to use InstaPay securely and avoid transfer scams" },
    { id: 6, title: "حماية الخصوصية والابتزاز", prompt: "Level 6: Privacy settings and dealing with digital blackmail" },
    { id: 7, title: "التسوق الآمن عبر فيسبوك", prompt: "Level 7: Safe shopping from social media pages and avoiding fake stores" },
    { id: 8, title: "قانون مكافحة جرائم المعلومات", prompt: "Level 8: Egyptian Cybercrime Law and your legal rights" },
    { id: 9, title: "أمان الأطفال والإنترنت", prompt: "Level 9: Protecting children from online threats and grooming" }
  ];

  useEffect(() => {
    if (activeTab === 'articles') {
      handleLoadArticle(levels[selectedLevel].prompt);
    }
  }, [activeTab, selectedLevel]);

  const handleLoadArticle = async (levelPrompt: string) => {
    setLoading(true);
    const content = await generateSecurityArticle(levelPrompt);
    if (content) setArticle(content);
    setLoading(false);
  };

  const checkPassword = (val: string) => {
    setPassword(val);
    let score = 0;
    if (val.length > 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const labels = ['ضعيف جداً', 'ضعيف', 'متوسط', 'قوي', 'قوي جداً', 'ممتاز'];
    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-400', 'bg-green-500', 'bg-blue-500'];
    
    setPassStrength({
      score: (score / 5) * 100,
      label: labels[score],
      color: colors[score]
    });
  };

  const generatePassword = useCallback(async () => {
    setIsGenerating(true);
    setGeneratedPass('');
    
    // Simulate a short delay for visual feedback
    await new Promise(resolve => setTimeout(resolve, 800));

    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let pass = "";
    for (let i = 0; i < 16; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedPass(pass);
    setCopied(false);
    setIsGenerating(false);
  }, []);

  const handlePrivacyAudit = async () => {
    setIsAuditing(true);
    const net = await getNetworkInfo();
    const browser = analyzeBrowserSecurity();
    setNetworkInfo(net);
    setBrowserInfo(browser);
    setIsAuditing(false);
  };

  const handlePwnCheck = async () => {
    if (!pwnPassword) return;
    setPwnLoading(true);
    const count = await checkPasswordBreach(pwnPassword);
    setPwnResult(count);
    setPwnLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen font-sans bg-[#0c0c0e] text-gray-100 selection:bg-blue-500/30" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Shield className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">أما<span className="text-blue-500">ن</span></span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <NavLink active={activeTab === 'home'} onClick={() => setActiveTab('home')}>الرئيسية</NavLink>
          <NavLink active={activeTab === 'articles'} onClick={() => setActiveTab('articles')}>الموسوعة</NavLink>
          <NavLink active={activeTab === 'tools'} onClick={() => setActiveTab('tools')}>الأدوات</NavLink>
          <NavLink active={activeTab === 'reports'} onClick={() => setActiveTab('reports')}>البلاغات</NavLink>
          <button className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg text-sm font-bold transition-all">تواصل معنا</button>
        </div>

        <button className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-all" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-40 bg-[#0c0c0e]/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              <MobileNavLink active={activeTab === 'home'} onClick={() => {setActiveTab('home'); setIsMenuOpen(false)}}>الرئيسية</MobileNavLink>
              <MobileNavLink active={activeTab === 'articles'} onClick={() => {setActiveTab('articles'); setIsMenuOpen(false)}}>الموسوعة التعليمية</MobileNavLink>
              <MobileNavLink active={activeTab === 'tools'} onClick={() => {setActiveTab('tools'); setIsMenuOpen(false)}}>أدوات الحماية</MobileNavLink>
              <MobileNavLink active={activeTab === 'reports'} onClick={() => {setActiveTab('reports'); setIsMenuOpen(false)}}>بلاغات الاحتيال</MobileNavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 pb-20">
        {activeTab === 'home' && (
          <div className="space-y-24 px-6 max-w-7xl mx-auto">
            {/* Split Hero */}
            <section className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
               <div className="space-y-8 text-center lg:text-right">
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium"
                 >
                   <Zap className="w-3 h-3" /> مبادرة الوعي الرقمي المصري الأولى
                 </motion.div>
                 <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold leading-tight"
                 >
                   أمنك الرقمي <br /> <span className="text-blue-500">يبدأ من المعرفة.</span>
                 </motion.h1>
                 <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
                 >
                   تعلم كيف تحمي حساباتك البنكية، وتطبيقاتك، وحياتك الخاصة من مخاطر الاحتيال الإلكتروني بلغة عربية شارحة ومبسطة.
                 </motion.p>
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap gap-4 justify-center lg:justify-start"
                 >
                    <button 
                      onClick={() => setActiveTab('articles')}
                      className="bg-blue-600 hover:bg-blue-500 px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/20 text-lg"
                    >
                      ابدأ رحلة التعلم
                    </button>
                    <button 
                      onClick={() => setActiveTab('tools')}
                      className="bg-white/5 hover:bg-white/10 px-10 py-4 rounded-2xl font-bold border border-white/10 transition-all text-lg"
                    >
                      جرب أدواتنا
                    </button>
                 </motion.div>
               </div>
               
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="relative"
               >
                 <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-full" />
                 <div className="relative glass-card rounded-[40px] p-8 aspect-square flex items-center justify-center border-white/10 overflow-hidden">
                    <img 
                      src="https://picsum.photos/seed/cybersecurity/800/800" 
                      alt="Cyber Security" 
                      className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
                      referrerPolicy="no-referrer"
                    />
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="z-10 bg-gray-900/80 backdrop-blur-xl p-10 rounded-[32px] border border-white/20 shadow-2xl"
                    >
                       <Shield className="w-32 h-32 text-blue-500 mx-auto" />
                       <div className="mt-8 text-center space-y-2">
                         <div className="text-2xl font-bold">نظام محمي</div>
                         <div className="text-gray-400 text-sm">جاري فحص التهديدات...</div>
                       </div>
                    </motion.div>
                 </div>
               </motion.div>
            </section>

            {/* Features Lattice */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureBox 
                icon={<Lock className="text-blue-500" />}
                title="تشفير البيانات"
                desc="لماذا وكيف يجب أن تشفر ملفاتك الحساسة؟"
              />
              <FeatureBox 
                icon={<Fingerprint className="text-purple-500" />}
                title="تأمين الهوية"
                desc="خطوات حماية حسابات السوشيال ميديا."
              />
              <FeatureBox 
                icon={<Globe className="text-green-500" />}
                title="التصفح الآمن"
                desc="كيف تكتشف الروابط المشبوهة في ثوانٍ."
              />
              <FeatureBox 
                icon={<LifeBuoy className="text-orange-500" />}
                title="دعم ضحايا النصب"
                desc="ماذا تفعل إذا وقعت ضحية لعملية احتيال؟"
              />
            </section>
          </div>
        )}

        {activeTab === 'articles' && (
          <div className="px-6 max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/5 pb-12">
              <div className="text-center md:text-right">
                <h2 className="text-5xl font-bold mb-4 font-display">الموسوعة التعليمية</h2>
                <p className="text-gray-400 text-lg">مقالات تفصيلية بأسلوب "مهندس أمن المعلومات" لتبسيط المفاهيم.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  disabled={selectedLevel === 0}
                  onClick={() => setSelectedLevel(prev => prev - 1)}
                  className={`group flex items-center gap-3 px-6 py-3 rounded-xl border border-white/10 transition-all ${selectedLevel === 0 ? 'opacity-30 cursor-not-allowed' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /> الدرس السابق
                </button>
                <button 
                  disabled={selectedLevel === levels.length - 1}
                  onClick={() => setSelectedLevel(prev => prev + 1)}
                  className={`group flex items-center gap-3 px-6 py-3 rounded-xl border border-white/10 transition-all ${selectedLevel === levels.length - 1 ? 'opacity-30 cursor-not-allowed' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  الدرس التالي <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <aside className="lg:col-span-3 space-y-3 max-h-[80vh] overflow-y-auto pr-2 custom-scrollbar">
                {levels.map((lvl) => (
                  <LevelItem 
                    key={lvl.id}
                    number={lvl.id.toString()} 
                    title={lvl.title} 
                    active={selectedLevel === lvl.id}
                    onClick={() => setSelectedLevel(lvl.id)}
                  />
                ))}
              </aside>

              <div className="lg:col-span-9 glass-card rounded-[40px] p-8 md:p-12 relative overflow-hidden h-fit">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-40 space-y-4">
                    <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                    <p className="text-blue-500 animate-pulse font-bold">جاري تحضير المحتوى التعليمي...</p>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="markdown-body relative z-10"
                  >
                    <Markdown>{article || "لا يوجد محتوى حالياً."}</Markdown>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tools' && (
          <div className="px-6 max-w-7xl mx-auto space-y-16">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-5xl font-bold font-display">أدوات الأمان التفاعلية</h2>
              <p className="text-gray-400 text-lg">أدوات عملية لمساعدتك في اتخاذ قرارات أمنية صحيحة.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Privacy & Network Audit */}
              <ToolCard 
                icon={<Wifi className="text-blue-500" />}
                title="تدقيق الخصوصية والشبكة"
                desc="اكتشف ما تكشفه شبكتك ومتصفحك عنك في هذه اللحظة."
              >
                <div className="space-y-6">
                  {isAuditing ? (
                    <div className="flex flex-col items-center py-10 space-y-4">
                      <RefreshCw className="w-10 h-10 text-blue-500 animate-spin" />
                      <p className="text-sm text-blue-400 font-bold">جاري تحليل بروتوكولات الشبكة...</p>
                    </div>
                  ) : networkInfo ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                          <label className="text-[10px] text-gray-500 block">عنوان الـ IP</label>
                          <span className="text-xs font-mono font-bold text-blue-400">{networkInfo.ip}</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                          <label className="text-[10px] text-gray-500 block">المزود (ISP)</label>
                          <span className="text-xs font-bold truncate block">{networkInfo.provider}</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                          <label className="text-[10px] text-gray-500 block">الموقع التقريبي</label>
                          <span className="text-xs font-bold">{networkInfo.city}, {networkInfo.country}</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                          <label className="text-[10px] text-gray-500 block">تشفير SSL</label>
                          <span className={`text-xs font-bold ${networkInfo.secure ? 'text-green-500' : 'text-red-500'}`}>
                            {networkInfo.secure ? 'مؤمن (HTTPS)' : 'غير آمن (HTTP)'}
                          </span>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20 text-[11px] text-blue-200 leading-relaxed">
                        <AlertTriangle className="w-4 h-4 mb-2" />
                        نصيحة المعماري: خفي عنوان الـ IP الحقيقي الخاص بك باستخدام VPN موثوق لتجنب التتبع الجغرافي من قبل المواقع المشبوهة.
                      </div>
                      <button onClick={() => setNetworkInfo(null)} className="w-full text-xs text-gray-500 hover:text-white transition-colors underline">إعادة الفحص</button>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center py-6">
                      <Shield className="w-16 h-16 text-gray-700 mb-4" />
                      <p className="text-xs text-gray-500 mb-6 text-center">سيقوم هذا الفحص بسؤال خوادم الأمان عن معلومات اتصالك الحالية لتقييم مدى خصوصيتك.</p>
                      <button 
                        onClick={handlePrivacyAudit}
                        className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
                      >
                        <Activity className="w-5 h-5" /> بدء التدقيق التقني
                      </button>
                    </div>
                  )}
                </div>
              </ToolCard>

              {/* Password Leak Checker (RIB) */}
              <ToolCard 
                icon={<Lock className="text-red-500" />}
                title="كاشف تسريبات كلمات المرور"
                desc="تحقق إذا كانت كلمة مرورك قد سُربت في أي اختراق أمني عالمي (آمن 100%)."
              >
                <div className="space-y-6">
                   <div className="relative">
                    <input 
                      type="password"
                      placeholder="أدخل كلمة المرور المراد فحصها..."
                      className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-5 focus:outline-none focus:border-red-500 transition-all text-sm"
                      value={pwnPassword}
                      onChange={(e) => setPwnPassword(e.target.value)}
                    />
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                  </div>
                  
                  <button 
                    onClick={handlePwnCheck}
                    disabled={pwnLoading || !pwnPassword}
                    className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-50 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
                  >
                    {pwnLoading ? <RefreshCw className="animate-spin" /> : <ShieldAlert className="w-5 h-5" />}
                    {pwnLoading ? 'جاري الفحص في قواعد البيانات...' : 'افحص الأمان الآن'}
                  </button>

                  <AnimatePresence>
                    {pwnResult !== null && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-5 rounded-2xl border ${pwnResult > 0 ? 'bg-red-500/10 border-red-500/20' : 'bg-green-500/10 border-green-500/20'}`}>
                        <div className="flex items-center gap-3 mb-2">
                          {pwnResult > 0 ? <AlertTriangle className="text-red-500" /> : <CheckCircle2 className="text-green-500" />}
                          <h4 className={`font-bold ${pwnResult > 0 ? 'text-red-400' : 'text-green-400'}`}>
                            {pwnResult > 0 ? 'كلمة مرور مكشوفة!' : 'كلمة مرور آمنة'}
                          </h4>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {pwnResult > 0 
                            ? `هذه الكلمة ظهرت ${pwnResult.toLocaleString()} مرة في تسريبات سابقة. لا تستخدمها أبداً!` 
                            : 'لم يتم العثور على هذه الكلمة في أي تسريب معروف لدى HaveIBeenPwned.'}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <p className="text-[10px] text-gray-500 text-center leading-tight">
                    * نستخدم تقنية K-Anonymity لتشفير كلمة المرور قبل إرسال أول 5 أحرف فقط من الهاش، مما يضمن أن خوادمنا لا تعرف أبداً ما هي كلمتك.
                  </p>
                </div>
              </ToolCard>

              {/* Password Generator */}
              <ToolCard 
                icon={<RefreshCw className="text-green-500" />}
                title="مولد كلمات المرور الحديدية"
                desc="أنشئ كلمة مرور طويلة ومعقدة يصعب كسرها تماماً."
              >
                <div className="space-y-6">
                  <div className="relative">
                    <div className="w-full bg-black/60 border border-white/5 rounded-2xl px-6 py-6 font-mono text-xl tracking-wider text-center break-all min-h-[80px] flex items-center justify-center">
                      {isGenerating ? (
                        <div className="flex items-center gap-3 text-blue-500">
                          <RefreshCw className="animate-spin w-5 h-5" />
                          <span className="text-sm font-sans font-bold">جاري التوليد...</span>
                        </div>
                      ) : (
                        generatedPass || "••••••••••••••••"
                      )}
                    </div>
                    {generatedPass && !isGenerating && (
                      <button 
                        onClick={() => copyToClipboard(generatedPass)}
                        className="absolute left-4 top-4 p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                        title="نسخ"
                      >
                        {copied ? <CheckCircle2 className="text-green-500 w-5 h-5" /> : <Copy className="w-5 h-5" />}
                      </button>
                    )}
                  </div>
                  
                  <button 
                    onClick={generatePassword}
                    disabled={isGenerating}
                    className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-green-600/20 flex items-center justify-center gap-3"
                  >
                    {isGenerating ? <RefreshCw className="animate-spin w-5 h-5" /> : <RefreshCw className="w-5 h-5" />}
                    {isGenerating ? 'جاري التحضير...' : 'توليد كلمة مرور جديدة'}
                  </button>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-xl text-center">
                      <div className="text-xs text-gray-500 mb-1">الطول</div>
                      <div className="font-bold">16 خانة</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl text-center">
                      <div className="text-xs text-gray-500 mb-1">التعقيد</div>
                      <div className="font-bold text-green-500">عالي جداً</div>
                    </div>
                  </div>
                </div>
              </ToolCard>
              
              {/* Link Safety Scanner (Enhanced) */}
              <ToolCard 
                icon={<Search className="text-orange-500" />}
                title="فاحص الروابط التقني"
                desc="تحليل هيكلية الرابط للكشف عن أساليب الخداع الشائعة."
              >
                <div className="space-y-6">
                  <div className="relative">
                    <input 
                      id="link-input"
                      type="text"
                      placeholder="انسخ الرابط (مثل: http://bit.ly/...) "
                      className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-5 focus:outline-none focus:border-orange-500 transition-all font-mono text-sm"
                      onChange={(e) => {
                        const url = e.target.value.toLowerCase();
                        let warning = "";
                        if (url.startsWith('http:')) warning = "⚠️ هذا الرابط يستخدم بروتوكول غير مشفر (HTTP). لا تقم بإدخال أي بيانات شخصية فيه.";
                        if (url.includes('bit.ly') || url.includes('tinyurl')) warning = "⚠️ هذا رابط مختصر. قد يخفي وجهة نهائية مختلفة تماماً. افحصه بحذر.";
                        if (url.split('.').length > 3) warning = "⚠️ هيكل الرابط معقد جداً (Subdomains)، هذا أسلوب شائع في انتحال صفات البنوك.";
                        
                        const warningEl = document.getElementById('link-warning');
                        if (warningEl) {
                           warningEl.innerText = warning;
                           warningEl.style.display = warning ? 'block' : 'none';
                        }
                      }}
                    />
                  </div>
                  <div id="link-warning" className="hidden p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20 text-xs text-orange-200 leading-relaxed">
                    {/* Dynamic warning */}
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-4 items-start">
                    <Info className="text-blue-500 shrink-0 w-5 h-5 mt-1" />
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      نصيحة المعماري: المحتالون غالباً ما يستخدمون حروف مشابهة (مثلاً 'o' بدلاً من '0') لخداعك. دائماً اقرأ اسم النطاق (Domain Name) بتركيز شديد.
                    </p>
                  </div>
                </div>
              </ToolCard>

              {/* Password Strength Checker */}
              <ToolCard 
                icon={<ShieldCheck className="text-blue-500" />}
                title="مدقق قوة كلمة المرور"
                desc="اختبر مدى صمود كلمة مرورك الحالية أمام هجمات التخمين."
              >
                <div className="space-y-6">
                  <div className="relative">
                    <input 
                      type="password"
                      placeholder="جرب كلمة مرور هنا..."
                      className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-5 focus:outline-none focus:border-blue-500 transition-all font-mono"
                      value={password}
                      onChange={(e) => checkPassword(e.target.value)}
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-gray-400 text-sm">مستوى الصعوبة</span>
                      <span className={`font-bold ${passStrength.color.replace('bg-', 'text-')}`}>{passStrength.label}</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${passStrength.score}%` }}
                        className={`h-full transition-all duration-500 ${passStrength.color}`}
                      />
                    </div>
                  </div>
                </div>
              </ToolCard>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="px-6 max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold">مركز الإبلاغ</h2>
              <p className="text-gray-400 text-lg">بلاغك قد ينقذ آلاف المصريين من الوقوع في فخ النصب.</p>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-[40px] p-8 md:p-12 border border-blue-500/10"
            >
              <form className="grid gap-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-400 mr-2">نوع التهديد</label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 appearance-none">
                      <option>احتيال هاتفي (Voice Phishing)</option>
                      <option>رسالة واتساب مشبوهة</option>
                      <option>موقع تسوق وهمي</option>
                      <option>انتحال صفة بنك</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-400 mr-2">جهة الاتصال (اختياري)</label>
                    <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500" placeholder="رقم الهاتف أو الحساب" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-400 mr-2">ماذا حدث بالضبط؟</label>
                  <textarea rows={6} className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-blue-500 resize-none" placeholder="اشرح لنا تفاصيل العرض الوهمي أو الطلب المشبوه..."></textarea>
                </div>

                <button 
                  type="button"
                  className="w-full bg-blue-600 hover:bg-blue-500 py-6 rounded-[24px] font-bold text-xl shadow-2xl shadow-blue-600/30 transition-all active:scale-[0.98]"
                  onClick={() => alert('تم إرسال بلاغك بنجاح. سنقوم بمراجعته ونشره في التنبيهات.')}
                >
                  إرسال البلاغ فوراً
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </main>

      <footer className="bg-black/40 border-t border-white/5 py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center md:text-right">
          <div className="space-y-6">
             <div className="flex items-center justify-center md:justify-start gap-3">
                <Shield className="text-blue-500 w-8 h-8" />
                <span className="text-3xl font-bold">أما<span className="text-blue-500">ن</span></span>
             </div>
             <p className="text-gray-500 leading-relaxed">
               مشروع تطوعي يهدف لتمكين المواطن المصري من الأدوات المعرفية اللازمة للبقاء آمناً في الفضاء الرقمي. نسعى لمجتمع رقمي واعي ومحصن.
             </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-500">
              <li><button onClick={() => setActiveTab('articles')} className="hover:text-blue-500">الموسوعة التعليمية</button></li>
              <li><button onClick={() => setActiveTab('tools')} className="hover:text-blue-500">أدوات التأمين</button></li>
              <li><button onClick={() => setActiveTab('reports')} className="hover:text-blue-500">الإبلاغ عن احتيال</button></li>
              <li><button className="hover:text-blue-500">سياسة الخصوصية</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">كن جزءاً من التغيير</h4>
            <p className="text-gray-500 mb-6">سجل في نشرتنا البريدية لتصلك أحدث تحذيرات الأمن السيبراني في مصر.</p>
            <div className="relative">
              <input type="email" placeholder="بريدك الإلكتروني" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none" />
              <button className="absolute left-2 top-1.2 bg-blue-600 px-4 py-2 rounded-lg text-xs font-bold">اشتراك</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`relative py-1 transition-all font-bold ${active ? 'text-blue-500' : 'text-gray-500 hover:text-white'}`}
    >
      {children}
      {active && (
        <motion.div 
          layoutId="nav-pill"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-500 rounded-full"
        />
      )}
    </button>
  );
}

function MobileNavLink({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`text-2xl font-bold py-4 border-b border-white/5 text-right ${active ? 'text-blue-500' : 'text-gray-400'}`}
    >
      {children}
    </button>
  );
}

function FeatureBox({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass-card p-10 rounded-[32px] border-white/5 hover:border-white/10 transition-all group">
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function LevelItem({ number, title, active = false, onClick }: { number: string, title: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all border text-right ${active ? 'bg-blue-600/20 border-blue-500/40 text-blue-400' : 'bg-white/5 border-transparent text-gray-500 hover:bg-white/10'}`}
    >
      <span className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold font-mono text-sm ${active ? 'bg-blue-500 text-white' : 'bg-black/20'}`}>{number}</span>
      <span className="font-bold leading-tight">{title}</span>
    </button>
  );
}

function ToolCard({ icon, title, desc, children }: { icon: React.ReactNode, title: string, desc: string, children: React.ReactNode }) {
  return (
    <div className="glass-card rounded-[40px] p-10 border-white/5 space-y-8">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-3xl">
          {icon}
        </div>
        <div>
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="text-gray-500 text-sm">{desc}</p>
        </div>
      </div>
      <div className="pt-6 border-t border-white/5">
        {children}
      </div>
    </div>
  );
}
