import React, { useState, useEffect } from 'react';
import {
  Search,
  Home,
  Mic,
  Camera,
  ShieldCheck,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Settings,
  MoreVertical,
} from 'lucide-react';

const REIMAGINE_TABS = [
  {
    id: 'router',
    title: 'Route queries in milliseconds with 512-D Intent & O(L) Trie',
    badge: 'New',
    sidebarId: 'vellox',
    windowTitle: 'velloX Intelligence',
    searchPlaceholder: 'python fastapi async search',
    userLabel: 'Developer Query',
    userInitials: 'DV',
    userBg: 'from-cyan-500 to-blue-600',
    userPrompt: 'Find async federated search architectures and FastAPI guides:',
    userBullets: [
      'Prioritize deterministic O(L) Prefix Trie matches',
      'Apply 3x History Weight multiplier on recent queries',
      'Dispatch parallel asyncio.gather across platforms',
    ],
    agentName: 'velloX Router',
    skills: [
      { label: '512-D Ontological Router', color: 'bg-sky-500/15 text-sky-300 border-sky-400/30' },
      { label: 'O(L) Prefix Trie • 1.2ms', color: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30' },
    ],
    statusText: 'Routing your query across 16 semantic domains & 5 platforms',
    outputs: [
      { title: 'FastAPI Asyncio Federated Search Masterclass', tag: 'YouTube • 3x History', tone: 'text-emerald-400' },
      { title: 'Senior Backend Engineer — Search Systems', tag: 'LinkedIn • Match 98%', tone: 'text-sky-400' },
    ],
  },
  {
    id: 'multimodal',
    title: 'Speak or scan screenshots using Voice & Lens OCR',
    badge: 'New',
    sidebarId: 'voice',
    windowTitle: 'velloX Voice & Lens',
    searchPlaceholder: 'Listening (10+ Languages) or Drop Image...',
    userLabel: 'Multimodal Input',
    userInitials: 'VL',
    userBg: 'from-purple-500 to-pink-600',
    userPrompt: 'Captured live voice & dropped screenshot for instant lookup:',
    userBullets: [
      'Real-time Web Audio API frequency spectrum waveform',
      'Client-side Tesseract.js OCR text extraction',
      'Zero-click math & unit conversion answers',
    ],
    agentName: 'velloX Lens',
    skills: [
      { label: 'Web Audio AnalyserNode', color: 'bg-purple-500/15 text-purple-300 border-purple-400/30' },
      { label: 'Tesseract.js OCR Engine', color: 'bg-amber-500/15 text-amber-300 border-amber-400/30' },
    ],
    statusText: 'Extracted clean text & synced directly to search bar',
    outputs: [
      { title: 'Live Speech Recognized: "React 19 server actions"', tag: 'en-US • Auto', tone: 'text-cyan-400' },
      { title: 'OCR Extracted Snippet Ready to Search', tag: '99.2% Conf.', tone: 'text-amber-400' },
    ],
  },
  {
    id: 'kids',
    title: 'Protect young learners with Kids Mode & Bedtime Shield',
    badge: 'New',
    sidebarId: 'kids',
    windowTitle: 'velloX Kids Shield',
    searchPlaceholder: 'solar system planets for kids',
    userLabel: 'Kids Portal Guardrail',
    userInitials: 'KS',
    userBg: 'from-emerald-500 to-teal-600',
    userPrompt: 'Validating every child search before any result loads:',
    userBullets: [
      'Strict G / TV-Y7 educational & cartoon content filter',
      'Instant safe alternative suggestions on blocked terms',
      'PIN-protected exit gate & scheduled bedtime lock',
    ],
    agentName: 'velloX Shield',
    skills: [
      { label: 'G/TV-Y7 Safety Validator', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' },
      { label: 'PIN Parental & Bedtime Lock', color: 'bg-pink-500/15 text-pink-300 border-pink-400/30' },
    ],
    statusText: 'Enforcing child-safe discovery perimeter in real time',
    outputs: [
      { title: 'Approved: "Solar System Planets & Space Science"', tag: 'Safe • G/TV-Y7', tone: 'text-emerald-400' },
      { title: 'Unsafe query intercepted → Safe alternatives shown', tag: 'Blocked', tone: 'text-rose-400', blocked: true },
    ],
  },
];

const SIDEBAR_ITEMS = [
  { id: 'vellox', label: 'velloX', icon: Sparkles, tabIdx: 0 },
  { id: 'home', label: 'Home', icon: Home, tabIdx: 0 },
  { id: 'voice', label: 'Voice', icon: Mic, tabIdx: 1 },
  { id: 'lens', label: 'Lens', icon: Camera, tabIdx: 1 },
  { id: 'kids', label: 'Kids', icon: ShieldCheck, tabIdx: 2 },
];

export default function ReimagineSection({ onLaunchApp }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance through the 3 interactive tabs every 5.5s (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REIMAGINE_TABS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = REIMAGINE_TABS[activeIdx];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mt-20 sm:mt-24 rounded-[2.5rem] overflow-hidden border border-purple-400/25 bg-gradient-to-br from-[#3d1568] via-[#26114d] to-[#11163b] px-5 sm:px-10 lg:px-12 py-14 sm:py-20 shadow-[0_25px_80px_rgba(49,17,89,0.45)]"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-500/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-cyan-400/15 blur-[110px]" />

      {/* Centered Editorial Headline & Subtext */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-12 sm:mb-14">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.12]">
          Reimagine what&apos;s possible with AI
          <br className="hidden sm:block" /> and{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-200 bg-clip-text text-transparent">
            intelligent search
          </span>
        </h2>
        <p className="mt-4 text-sm sm:text-base lg:text-lg text-purple-100/85 max-w-2xl mx-auto leading-relaxed">
          Intelligence in velloX delivers clarity, not just links. Tapped into our 512-D semantic intent router and deterministic O(L) Trie, it makes every connected platform and mode smarter in the process.
        </p>
      </div>

      {/* Interactive 2-Column Showcase (Slack-Inspired Pill Tabs + Live App Window) */}
      <div className="relative z-10 grid lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        {/* Left Column: 3 Interactive Pill Cards with Bottom Progress Indicator */}
        <div className="lg:col-span-5 space-y-4">
          {REIMAGINE_TABS.map((tab, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative w-full text-left rounded-[1.85rem] px-6 py-5 border transition-all duration-300 overflow-hidden cursor-pointer flex items-center justify-between gap-4 ${
                  isActive
                    ? 'bg-white/[0.11] border-white/40 shadow-[0_12px_35px_rgba(0,0,0,0.28)] scale-[1.01]'
                    : 'bg-white/[0.03] border-white/15 hover:bg-white/[0.07] hover:border-white/30'
                }`}
              >
                <span
                  className={`font-display text-base sm:text-lg font-bold leading-snug ${
                    isActive ? 'text-white' : 'text-purple-100/85'
                  }`}
                >
                  {tab.title}
                </span>

                <span className="px-3 py-1 rounded-full bg-white text-[#2b1055] text-xs font-bold flex-shrink-0 shadow-sm">
                  {tab.badge}
                </span>

                {/* Animated Progress Bar Along Bottom Edge of Active Pill */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
                    <div
                      key={`${tab.id}-${isPaused ? 'paused' : 'running'}`}
                      className={`h-full bg-gradient-to-r from-white via-cyan-200 to-cyan-400 rounded-full ${
                        isPaused ? 'w-full' : 'saas-tab-progress'
                      }`}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: Interactive macOS velloX App Preview Window */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#130b29] border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.55)] overflow-hidden">
            {/* macOS Top Window Chrome */}
            <div className="px-4 py-2.5 bg-[#1c0f3a] border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-lg bg-white/[0.08] border border-white/10 flex items-center gap-2 text-[11px] text-purple-100/80 font-mono truncate">
                <Search className="w-3 h-3 text-cyan-300 flex-shrink-0" />
                <span className="truncate">{current.searchPlaceholder}</span>
              </div>

              <img
                src="/vellox-logo.png"
                alt="velloX"
                className="w-6 h-6 rounded-md object-cover ring-1 ring-white/25 flex-shrink-0"
              />
            </div>

            {/* Inner Workspace Split: Mini Left Sidebar + Main Live Canvas */}
            <div className="flex min-h-[340px]">
              {/* Interactive Mini Sidebar */}
              <div className="w-14 sm:w-16 bg-[#170c31] border-r border-white/10 py-3 flex flex-col items-center gap-2.5 flex-shrink-0">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isHighlighted = current.sidebarId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(item.tabIdx)}
                      className={`w-11 py-1.5 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isHighlighted
                          ? 'bg-purple-500/30 text-white ring-1 ring-purple-300/40'
                          : 'text-purple-200/60 hover:text-white hover:bg-white/[0.06]'
                      }`}
                      title={item.label}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[9px] font-medium leading-none">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Crisp Interactive Content Canvas */}
              <div
                key={current.id}
                className="flex-1 bg-[#0b1022] p-4 sm:p-5 flex flex-col justify-between saas-reel-enter min-w-0"
              >
                <div>
                  {/* Inner App Header */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <img
                        src="/vellox-logo.png"
                        alt="velloX"
                        className="w-5 h-5 rounded object-cover"
                      />
                      <span className="font-display font-bold text-sm text-white">
                        {current.windowTitle}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Settings className="w-3.5 h-3.5" />
                      <MoreVertical className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Simulated User Request Row */}
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`w-8 h-8 rounded-lg bg-gradient-to-br ${current.userBg} flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0 shadow`}
                    >
                      {current.userInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white mb-0.5">{current.userLabel}</div>
                      <p className="text-xs text-slate-300 mb-2">{current.userPrompt}</p>
                      <ul className="space-y-1 text-[11px] text-slate-400">
                        {current.userBullets.map((b) => (
                          <li key={b} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                            <span className="truncate">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Simulated velloX Agent Action Row */}
                  <div className="flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-white mr-1">{current.agentName}</span>
                        {current.skills.map((skill) => (
                          <span
                            key={skill.label}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono border ${skill.color}`}
                          >
                            {skill.label}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-400">{current.statusText}</p>

                      {/* Live Output Preview Cards */}
                      <div className="space-y-1.5 pt-1">
                        {current.outputs.map((out) => (
                          <div
                            key={out.title}
                            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-black/35 border border-white/5"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {out.blocked ? (
                                <ShieldAlert className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                              ) : (
                                <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${out.tone}`} />
                              )}
                              <span className="text-[11px] text-slate-200 truncate">{out.title}</span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 flex-shrink-0">
                              {out.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">
                    {isPaused ? 'Paused on hover • Click any pill to explore' : 'Auto-cycling live preview'}
                  </span>
                  <button
                    type="button"
                    onClick={onLaunchApp}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
                  >
                    <span>Try Live in velloX</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
