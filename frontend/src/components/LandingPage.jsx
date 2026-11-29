import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Zap,
  ShieldCheck,
  Mic,
  ArrowRight,
  Cpu,
  Layers,
  Globe,
  Lock,
  Gamepad2,
  CheckCircle2,
  Play,
  Terminal,
  ExternalLink,
  PieChart,
  AudioLines,
  Wifi,
  BatteryCharging,
} from 'lucide-react';

const LOOP_SCENES = [
  {
    id: 'brand',
    badge: '01 • SaaS Opener',
    title: 'vellox.live',
    subtitle: 'AI Search & Content Intelligence',
    query: 'search anything...',
    latency: 'LIVE',
    accent: 'from-amber-400 to-orange-500',
    glow: 'shadow-amber-500/25',
    items: [],
  },
  {
    id: 'trie',

    title: 'Sub-3ms Autocomplete',
    subtitle: 'Deterministic prefix lookup',
    query: 'react 19 server actions',
    latency: '1.2 ms',
    accent: 'from-cyan-400 to-blue-500',
    glow: 'shadow-cyan-500/25',
    items: [
      { label: 'react 19 server actions tutorial', tag: 'History 3x', color: 'text-cyan-400' },
      { label: 'react 19 useOptimistic hook guide', tag: 'Trie Match', color: 'text-indigo-400' },
      { label: 'react 19 vs nextjs performance', tag: 'Trending', color: 'text-emerald-400' },
    ],
  },
  {
    id: 'federated',
    badge: '03 • Asyncio Federated',
    title: 'Multi-Platform Search',
    subtitle: 'Concurrent live dispatch',
    query: 'full stack engineer',
    latency: '142 ms',
    accent: 'from-indigo-400 to-purple-500',
    glow: 'shadow-indigo-500/25',
    items: [
      { label: 'YouTube • System Design Masterclass', tag: 'Video', color: 'text-rose-400' },
      { label: 'LinkedIn • Senior Full-Stack Roles', tag: 'Jobs', color: 'text-sky-400' },
      { label: 'Monster & Foundit • Live Matches', tag: 'Career', color: 'text-purple-400' },
    ],
  },
  {
    id: 'multimodal',
    badge: '04 • Voice & Lens OCR',
    title: 'Speak or Scan Images',
    subtitle: 'Web Audio + Tesseract OCR',
    query: 'extracting text from screenshot...',
    latency: '10 Langs',
    accent: 'from-cyan-400 to-teal-400',
    glow: 'shadow-cyan-500/25',
    items: [
      { label: 'Real-Time Frequency Waveform', tag: 'Voice Mic', color: 'text-cyan-400' },
      { label: 'Drag & Drop Image Text Scan', tag: 'velloX Lens', color: 'text-amber-400' },
    ],
  },
  {
    id: 'kids',
    badge: '05 • Kids Safe Shield',
    title: 'Family & Bedtime Lock',
    subtitle: 'PIN-gated safe discovery',
    query: 'solar system planets for kids',
    latency: '100% Safe',
    accent: 'from-emerald-400 to-pink-500',
    glow: 'shadow-emerald-500/25',
    items: [
      { label: 'Strict Kids Query Safety Filter', tag: 'Protected', color: 'text-emerald-400' },
      { label: 'Curated Educational Feed', tag: 'Kids Portal', color: 'text-teal-400' },
      { label: 'PIN Bedtime & Screen Timer', tag: 'Parental', color: 'text-pink-400' },
    ],
  },
];

export default function LandingPage({ onLaunchApp }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  const activeScene = LOOP_SCENES[sceneIndex];

  const selectScene = (nextIndex) => {
    setSceneIndex(nextIndex);
    setTypedChars(0);
  };

  // Auto-loop scenes every 4.2 seconds (SaaS Opener Looped feel)
  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % LOOP_SCENES.length);
      setTypedChars(0);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  // Typewriter effect synced to current looped scene
  useEffect(() => {
    const targetLen = activeScene.query.length;
    const typeInterval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= targetLen) {
          clearInterval(typeInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 42);
    return () => clearInterval(typeInterval);
  }, [sceneIndex, activeScene.query]);

  return (
    <div className="min-h-screen bg-[#040612] text-slate-100 relative overflow-hidden selection:bg-indigo-500 selection:text-white">
      {/* Looped Animated Aurora & Grid Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="saas-orb-1 absolute -top-40 -left-32 w-[36rem] h-[36rem] rounded-full bg-indigo-600/25 blur-[130px]" />
        <div className="saas-orb-2 absolute top-1/4 -right-32 w-[34rem] h-[34rem] rounded-full bg-cyan-500/20 blur-[130px]" />
        <div className="saas-orb-3 absolute -bottom-40 left-1/3 w-[32rem] h-[32rem] rounded-full bg-purple-600/20 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(99, 102, 241, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.25) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          }}
        />
      </div>

      {/* Top Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040612]/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/vellox-logo.png"
              alt="velloX"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-cyan-400/50 shadow-lg shadow-cyan-500/20"
            />
            <span className="font-display font-extrabold text-xl tracking-tight">
              <span className="text-[#3b82f6]">v</span>
              <span className="text-[#ef4444]">e</span>
              <span className="text-[#f59e0b]">l</span>
              <span className="text-[#2563eb]">l</span>
              <span className="text-[#10b981]">o</span>
              <span className="text-[#ea580c]">X</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              AI Search Platform
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#architecture" className="hover:text-white transition-colors">
              Architecture
            </a>
            <a href="#stack" className="hover:text-white transition-colors">
              Tech Stack
            </a>
          </nav>

          <button
            onClick={onLaunchApp}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Launch App</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </header>

      {/* Hero Section: SaaS Opener Looped */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Kinetic SaaS Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-cyan-300 mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              O(L) Prefix Trie • Asyncio Federated Engine • Kids Shield
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5">
              Search Smarter.{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent saas-gradient-text">
                Across Every Platform.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              velloX unifies deterministic sub-3ms autocomplete, parallel federated search, real-time voice &amp; Lens OCR, and a PIN-protected Kids Portal into one futuristic workspace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <button
                onClick={onLaunchApp}
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl text-base font-semibold bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white shadow-xl shadow-indigo-500/30 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Launch velloX Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#features"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-base font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 transition-all"
              >
                <span>Explore Modules</span>
              </a>
            </div>

            {/* Floating Telemetry Pills */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 backdrop-blur-md">
                <div className="text-lg sm:text-xl font-bold text-cyan-400 font-mono">1–3ms</div>
                <div className="text-[11px] text-slate-400">Trie Lookup</div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 backdrop-blur-md">
                <div className="text-lg sm:text-xl font-bold text-indigo-400 font-mono">3x Boost</div>
                <div className="text-[11px] text-slate-400">History Ranking</div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 backdrop-blur-md">
                <div className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">Safe Mode</div>
                <div className="text-[11px] text-slate-400">Kids &amp; Bedtime</div>
              </div>
            </div>
          </div>

          {/* Right Column: Apple iPhone 17 Pro Max SaaS Opener Looped UI */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-6 sm:px-14">
            {/* Smooth Ambient Halo Behind iPhone */}
            <div className="absolute -inset-6 rounded-[4rem] bg-gradient-to-tr from-amber-500/20 via-purple-600/20 to-cyan-500/20 blur-3xl opacity-80 pointer-events-none" />

            {/* Centered iPhone 17 Pro Max Chassis Wrapper (True Pro Max Proportions) */}
            <div className="relative w-full max-w-[380px] sm:max-w-[400px] mx-auto saas-float-card">
              {/* Floating Edge Pill 1: Top-Left (Amber Glow) */}
              <button
                type="button"
                onClick={() => selectScene(1)}
                className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#090b16]/95 border text-xs font-semibold text-white shadow-lg transition-all duration-300 absolute -left-24 top-24 z-30 backdrop-blur-xl cursor-pointer hover:scale-105 saas-pill-bob-1 ${
                  sceneIndex === 1
                    ? 'border-amber-400 shadow-amber-500/40 ring-2 ring-amber-400/25 scale-105'
                    : 'border-amber-400/60 shadow-amber-500/20'
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Trie Flow</span>
              </button>

              {/* Floating Edge Pill 2: Upper-Right (Purple Glow) */}
              <button
                type="button"
                onClick={() => selectScene(2)}
                className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#090b16]/95 border text-xs font-semibold text-white shadow-lg transition-all duration-300 absolute -right-24 top-40 z-30 backdrop-blur-xl cursor-pointer hover:scale-105 saas-pill-bob-2 ${
                  sceneIndex === 2
                    ? 'border-purple-400 shadow-purple-500/40 ring-2 ring-purple-400/25 scale-105'
                    : 'border-purple-400/60 shadow-purple-500/20'
                }`}
              >
                <PieChart className="w-3.5 h-3.5 text-purple-400" />
                <span>Federated</span>
              </button>

              {/* Floating Edge Pill 3: Lower-Left (Cyan Glow) */}
              <button
                type="button"
                onClick={() => selectScene(3)}
                className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#090b16]/95 border text-xs font-semibold text-white shadow-lg transition-all duration-300 absolute -left-24 bottom-40 z-30 backdrop-blur-xl cursor-pointer hover:scale-105 saas-pill-bob-3 ${
                  sceneIndex === 3
                    ? 'border-cyan-400 shadow-cyan-500/40 ring-2 ring-cyan-400/25 scale-105'
                    : 'border-cyan-400/60 shadow-cyan-500/20'
                }`}
              >
                <AudioLines className="w-3.5 h-3.5 text-cyan-400" />
                <span>Voice &amp; Lens</span>
              </button>

              {/* Floating Edge Pill 4: Bottom-Right (Pink Glow) */}
              <button
                type="button"
                onClick={() => selectScene(4)}
                className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#090b16]/95 border text-xs font-semibold text-white shadow-lg transition-all duration-300 absolute -right-24 bottom-24 z-30 backdrop-blur-xl cursor-pointer hover:scale-105 saas-pill-bob-4 ${
                  sceneIndex === 4
                    ? 'border-pink-400 shadow-pink-500/40 ring-2 ring-pink-400/25 scale-105'
                    : 'border-pink-400/60 shadow-pink-500/20'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
                <span>Kids Shield</span>
              </button>

              {/* iPhone 17 Pro Max Left Side Hardware Buttons (Action + Volume) */}
              <div className="hidden sm:block absolute -left-[3px] top-28 w-[3px] h-8 rounded-l-sm bg-gradient-to-b from-stone-400 to-stone-600" />
              <div className="hidden sm:block absolute -left-[3px] top-44 w-[3px] h-14 rounded-l-sm bg-gradient-to-b from-stone-400 to-stone-600" />
              <div className="hidden sm:block absolute -left-[3px] top-64 w-[3px] h-14 rounded-l-sm bg-gradient-to-b from-stone-400 to-stone-600" />

              {/* iPhone 17 Pro Max Right Side Power Button */}
              <div className="hidden sm:block absolute -right-[3px] top-48 w-[3px] h-20 rounded-r-sm bg-gradient-to-b from-stone-400 to-stone-600" />

              {/* Brushed Titanium Outer Chassis */}
              <div className="relative rounded-[3.4rem] p-[6px] bg-gradient-to-br from-[#8c857b] via-[#3a3733] to-[#6e685f] shadow-[0_35px_85px_rgba(0,0,0,0.92),0_0_55px_rgba(245,158,11,0.12)]">
                {/* Ultra-Thin Black Inner Bezel & OLED Screen */}
                <div className="relative rounded-[3.1rem] bg-[#040408] ring-1 ring-black px-5 pt-3.5 pb-4 overflow-hidden">
                  {/* Subtle OLED Glass Diagonal Sheen */}
                  <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/[0.025] blur-2xl" />

                  {/* iOS Status Bar + Dynamic Island */}
                  <div className="flex items-center justify-between px-2 mb-5 relative z-10">
                    <span className="text-xs font-semibold tracking-tight text-white/90">
                      9:41
                    </span>

                    {/* Dynamic Island Pill */}
                    <div className="w-[106px] h-[25px] rounded-full bg-black border border-white/10 flex items-center justify-end px-2.5 shadow-inner">
                      <span className="w-3 h-3 rounded-full bg-[#0f172a] ring-1 ring-indigo-400/30 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-indigo-400/70" />
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-white/90">
                      <Wifi className="w-3.5 h-3.5" />
                      <BatteryCharging className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>

                  {/* Top App Bar: LIVE MOTION LOOP + Enter App */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                      <span className="text-[10px] font-bold tracking-wider uppercase text-slate-200">
                        Live Motion Loop
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={onLaunchApp}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f59e0b] hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(245,158,11,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      <span>Enter App</span>
                      <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>

                  {/* Animated Full-Screen Looped Reel Inside iPhone OLED (Tall Pro Max Proportions) */}
                  <div
                    key={activeScene.id}
                    className="min-h-[510px] flex flex-col justify-center saas-reel-enter"
                  >
                    {activeScene.id === 'brand' ? (
                      <div className="text-center py-10 flex flex-col items-center justify-center">
                        {/* Clean Logo Without Any White Outline */}
                        <div className="relative mb-6 group">
                          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/35 via-purple-500/35 to-amber-500/30 blur-xl opacity-85" />
                          <img
                            src="/vellox-logo.png"
                            alt="velloX"
                            className="relative w-28 h-28 rounded-full object-cover shadow-[0_0_40px_rgba(56,189,248,0.3)] ring-1 ring-white/20"
                          />
                        </div>
                        <div className="font-display text-5xl font-black tracking-tight text-white mb-2.5">
                          vellox<span className="text-amber-400">.live</span>
                        </div>
                        <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-8">
                          {activeScene.subtitle}
                        </p>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-amber-400/30 text-[11px] font-mono text-amber-300">
                          <Sparkles className="w-3.5 h-3.5 animate-spin" />
                          <span>Initializing Intelligence Loop...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col justify-center h-full py-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                              {activeScene.badge}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-gradient-to-r ${activeScene.accent} text-slate-950`}
                            >
                              {activeScene.latency}
                            </span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-1.5">
                            {activeScene.title}
                          </h3>
                          <p className="text-xs text-slate-400 mb-6">{activeScene.subtitle}</p>

                          {/* Typewriter Search Bar */}
                          <div className="flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 mb-5">
                            <Search className="w-4 h-4 text-amber-400 flex-shrink-0" />
                            <div className="flex-1 font-mono text-xs text-slate-100 truncate">
                              {activeScene.query.slice(0, typedChars)}
                              <span className="inline-block w-0.5 h-4 bg-amber-400 ml-0.5 align-middle animate-pulse" />
                            </div>
                          </div>

                          {/* Multimodal Live Waveform + OCR Laser Scan Visual */}
                          {activeScene.id === 'multimodal' && (
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              <div className="rounded-2xl bg-white/[0.03] border border-cyan-400/25 p-3.5 flex flex-col items-center justify-center">
                                <div className="flex items-center justify-center gap-1.5 h-12 mb-1.5">
                                  {['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#4285F4', '#EA4335', '#FBBC05'].map(
                                    (c, idx) => (
                                      <span
                                        key={idx}
                                        className="w-1.5 h-9 rounded-full saas-wave-bar"
                                        style={{
                                          backgroundColor: c,
                                          animationDelay: `${idx * 0.11}s`,
                                        }}
                                      />
                                    )
                                  )}
                                </div>
                                <span className="text-[11px] font-mono text-cyan-300">Live Voice</span>
                              </div>

                              <div className="relative rounded-2xl bg-white/[0.03] border border-amber-400/25 p-3.5 overflow-hidden flex flex-col items-center justify-center">
                                <div className="saas-scan-line absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#fbbf24]" />
                                <div className="text-[11px] font-mono text-slate-300 mb-1.5">OCR SCAN</div>
                                <div className="w-full space-y-1.5 opacity-70">
                                  <div className="h-1.5 rounded bg-white/20 w-4/5 mx-auto" />
                                  <div className="h-1.5 rounded bg-white/15 w-3/5 mx-auto" />
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Looped Result Rows */}
                          <div className="space-y-2.5">
                            {activeScene.items.map((item, idx) => (
                              <div
                                key={`${activeScene.id}-${idx}`}
                                className="flex items-center justify-between px-3.5 py-3 rounded-2xl bg-white/[0.04] border border-white/10"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${item.color}`} />
                                  <span className="text-xs text-slate-200 truncate">{item.label}</span>
                                </div>
                                <span className="ml-2 px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.06] text-slate-300 flex-shrink-0">
                                  {item.tag}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Progress Pills */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-1.5">
                      {LOOP_SCENES.map((scene, idx) => (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => selectScene(idx)}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === sceneIndex
                              ? 'w-7 bg-amber-400'
                              : 'w-2 bg-white/20 hover:bg-white/40'
                          }`}
                          title={scene.title}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">
                      {sceneIndex + 1} / {LOOP_SCENES.length}
                    </span>
                  </div>

                  {/* iOS Home Indicator */}
                  <div className="mt-4 flex justify-center">
                    <div className="w-32 h-1 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Features Section */}
        <section id="features" className="mt-24 sm:mt-28">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Platform Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-3">
              Built Like a Modern SaaS Suite
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Every module works together seamlessly — from low-latency data structures to multimodal AI inputs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="md:col-span-2 rounded-3xl bg-white/[0.03] border border-white/10 p-6 hover:border-cyan-400/30 transition-all backdrop-blur-md">
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">
                Deterministic O(L) Prefix Trie &amp; Federated Engine
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Autocomplete latency depends strictly on prefix length, never dataset size, while Python <code className="text-cyan-300">asyncio.gather</code> dispatches live queries concurrently across platforms.
              </p>
            </div>

            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 hover:border-indigo-400/30 transition-all backdrop-blur-md">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center mb-4">
                <Mic className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Voice &amp; Lens OCR</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Multi-language speech recognition with live audio frequency bars plus drag-and-drop image text extraction powered by Tesseract.js.
              </p>
            </div>

            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 hover:border-emerald-400/30 transition-all backdrop-blur-md">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Kids Mode &amp; Parental Gate</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Dedicated safe discovery feed, query safety validation, bedtime lock enforcement, and PIN-protected profile switching.
              </p>
            </div>

            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 hover:border-purple-400/30 transition-all backdrop-blur-md">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Profile Gate &amp; Privacy</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Separate Personal, Work, and Kids profiles with optional local password memory and zero private-chat scraping.
              </p>
            </div>

            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 hover:border-amber-400/30 transition-all backdrop-blur-md">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center mb-4">
                <Gamepad2 className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Offline Surf &amp; Dino Arcade</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Active connection heartbeat automatically launches a built-in HTML5 Canvas Surf &amp; Dino game whenever internet drops.
              </p>
            </div>
          </div>
        </section>

        {/* Architecture Flow Strip */}
        <section id="architecture" className="mt-24">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-950/50 via-[#0a0e24] to-cyan-950/40 border border-white/10 p-7 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-indigo-300">
                  System Pipeline
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  End-to-End Request Architecture
                </h2>
              </div>
              <button
                onClick={onLaunchApp}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-950 font-semibold text-sm hover:bg-cyan-50 transition-colors cursor-pointer self-start"
              >
                <span>Open Live Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { icon: Terminal, step: '01', name: 'Input Layer', desc: 'Debounced typing, Voice mic, or Lens OCR' },
                { icon: Cpu, step: '02', name: 'Prefix Trie', desc: 'O(L) lookup with 3x history priority' },
                { icon: Layers, step: '03', name: 'Asyncio Gather', desc: 'Parallel federated fetch & scoring' },
                { icon: Globe, step: '04', name: 'Live Inspector', desc: 'Ranked cards + JSON payload telemetry' },
              ].map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.step}
                    className="rounded-2xl bg-black/30 border border-white/10 p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className="w-5 h-5 text-cyan-400" />
                      <span className="text-xs font-mono text-slate-500">{node.step}</span>
                    </div>
                    <div className="font-semibold text-sm text-white mb-1">{node.name}</div>
                    <div className="text-xs text-slate-400 leading-relaxed">{node.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tech Stack Strip */}
        <section id="stack" className="mt-16 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-5">
            Powered By
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              'React 19',
              'Vite',
              'Tailwind CSS',
              'FastAPI',
              'Python asyncio',
              'Tesseract.js',
              'Web Audio API',
              'HTML5 Canvas',
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>velloX • AI Search Engine &amp; Content Intelligence Platform</span>
          <button
            onClick={onLaunchApp}
            className="text-cyan-400 hover:text-cyan-300 font-medium cursor-pointer"
          >
            Enter velloX Application →
          </button>
        </div>
      </footer>
    </div>
  );
}
