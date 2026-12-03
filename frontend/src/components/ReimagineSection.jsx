import React, { useState } from 'react';
import {
  Search,
  Home,
  Mic,
  Camera,
  ShieldCheck,
  Sparkles,
  Zap,
  Cpu,
  Lock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const REIMAGINE_TABS = [
  {
    id: 'router',
    title: 'Instant search with 512-D Intent & Trie',
    badge: 'New',
    sidebarId: 'vellox',
    windowTitle: 'velloX Search',
    searchText: 'python fastapi',
  },
  {
    id: 'multimodal',
    title: 'Speak or scan images with Voice & Lens',
    badge: 'New',
    sidebarId: 'voice',
    windowTitle: 'velloX Voice & Lens',
    searchText: 'Listening • Drop Image',
  },
  {
    id: 'kids',
    title: 'Safe discovery with Kids & Bedtime Shield',
    badge: 'New',
    sidebarId: 'kids',
    windowTitle: 'velloX Kids Portal',
    searchText: 'space planets for kids',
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

  const handleAdvanceNext = () => {
    setActiveIdx((prev) => (prev + 1) % REIMAGINE_TABS.length);
  };

  const current = REIMAGINE_TABS[activeIdx];

  return (
    <section className="relative mt-20 sm:mt-24 rounded-[2.5rem] overflow-hidden border border-purple-400/25 bg-gradient-to-br from-[#3d1568] via-[#26114d] to-[#11163b] px-5 sm:px-10 lg:px-12 py-14 sm:py-20 shadow-[0_25px_80px_rgba(49,17,89,0.45)]">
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
          Intelligence in velloX delivers clarity, not just links — making every search faster, safer, and smarter.
        </p>
      </div>

      {/* Interactive 2-Column Showcase */}
      <div className="relative z-10 grid lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        {/* Left Column: 3 Clean Pill Cards */}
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
                    ? 'bg-white/[0.12] border-white/40 shadow-[0_12px_35px_rgba(0,0,0,0.28)] scale-[1.01]'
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

                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
                    <div
                      key={tab.id}
                      onAnimationEnd={handleAdvanceNext}
                      className="h-full bg-gradient-to-r from-white via-cyan-200 to-cyan-400 rounded-full saas-tab-progress"
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: Clean Visual macOS velloX Preview Window */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#130b29] border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.55)] overflow-hidden">
            {/* macOS Top Window Bar */}
            <div className="px-4 py-2.5 bg-[#1c0f3a] border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-lg bg-white/[0.08] border border-white/10 flex items-center gap-2 text-[11px] text-purple-100/80 font-mono truncate">
                <Search className="w-3 h-3 text-cyan-300 flex-shrink-0" />
                <span className="truncate">{current.searchText}</span>
              </div>

              <img
                src="/vellox-logo.png"
                alt="velloX"
                className="w-6 h-6 rounded-md object-cover ring-1 ring-white/25 flex-shrink-0"
              />
            </div>

            {/* Inner Workspace Split */}
            <div className="flex min-h-[320px]">
              {/* Interactive Mini Sidebar */}
              <div className="w-14 sm:w-16 bg-[#170c31] border-r border-white/10 py-3.5 flex flex-col items-center gap-2.5 flex-shrink-0">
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
                          ? 'bg-purple-500/35 text-white ring-1 ring-purple-300/40'
                          : 'text-purple-200/55 hover:text-white hover:bg-white/[0.06]'
                      }`}
                      title={item.label}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[9px] font-medium leading-none">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Visual Canvas (Minimal Text, Rich UI) */}
              <div
                key={current.id}
                className="flex-1 bg-[#0a0e1f] p-5 sm:p-6 flex flex-col justify-between saas-reel-enter min-w-0"
              >
                {/* SCENE 1: 512-D Intent & Trie Visual */}
                {current.id === 'router' && (
                  <div className="my-auto space-y-4">
                    <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/[0.05] border border-cyan-400/35 shadow-lg">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Search className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span className="text-sm font-medium text-white truncate">
                          python fastapi search
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-mono font-semibold flex-shrink-0">
                        1.2 ms
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-gradient-to-br from-cyan-500/15 via-[#0e1730] to-white/[0.02] border border-cyan-400/25 p-4 flex flex-col justify-between gap-3">
                        <div className="flex items-center justify-between">
                          <span className="w-8 h-8 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                            <Cpu className="w-4 h-4 text-cyan-300" />
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                            512-D Vector
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Semantic Intent Router</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">16 Domains • Meaning Match</div>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" />
                        </div>
                      </div>

                      <div className="rounded-2xl bg-gradient-to-br from-amber-500/15 via-[#1a1428] to-white/[0.02] border border-amber-400/25 p-4 flex flex-col justify-between gap-3">
                        <div className="flex items-center justify-between">
                          <span className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center">
                            <Zap className="w-4 h-4 text-amber-300" />
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                            O(L) Time
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Prefix Trie Engine</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">3x History Boost • Zero Lag</div>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-amber-400 to-rose-400" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-cyan-300/90 font-mono">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>512-D Intent Router Active</span>
                    </div>
                  </div>
                )}

                {/* SCENE 2: Voice Waveform & Lens OCR Visual */}
                {current.id === 'multimodal' && (
                  <div className="my-auto grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-gradient-to-br from-indigo-500/15 via-[#0e1530] to-black/40 border border-indigo-400/30 p-5 flex flex-col items-center justify-center text-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center">
                        <Mic className="w-5 h-5 text-cyan-300" />
                      </div>
                      <div className="flex items-center justify-center gap-1.5 h-10">
                        {['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#4285F4', '#EA4335', '#FBBC05'].map(
                          (c, idx) => (
                            <span
                              key={idx}
                              className="w-1.5 h-8 rounded-full saas-wave-bar"
                              style={{
                                backgroundColor: c,
                                animationDelay: `${idx * 0.11}s`,
                              }}
                            />
                          )
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">velloX Voice</div>
                        <div className="text-[11px] text-cyan-300 font-mono">10+ Languages</div>
                      </div>
                    </div>

                    <div className="relative rounded-2xl bg-gradient-to-br from-amber-500/15 via-[#181326] to-black/40 border border-amber-400/30 p-5 overflow-hidden flex flex-col items-center justify-center text-center gap-3">
                      <div className="saas-scan-line absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_10px_#fbbf24]" />
                      <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
                        <Camera className="w-5 h-5 text-amber-300" />
                      </div>
                      <div className="w-28 space-y-1.5 opacity-80">
                        <div className="h-2 rounded-full bg-white/25 w-full" />
                        <div className="h-2 rounded-full bg-white/15 w-3/4 mx-auto" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">velloX Lens</div>
                        <div className="text-[11px] text-amber-300 font-mono">Instant OCR Scan</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 3: Kids Mode & Bedtime Shield Visual */}
                {current.id === 'kids' && (
                  <div className="my-auto space-y-4">
                    <div className="rounded-2xl bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-cyan-500/10 border border-emerald-400/35 p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/25 flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5 text-emerald-300" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Kids Safe Shield</div>
                          <div className="text-[11px] text-emerald-300 font-mono">G / TV-Y7 Verified</div>
                        </div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      {[
                        { emoji: '🚀', label: 'Space' },
                        { emoji: '🦕', label: 'Dinosaurs' },
                        { emoji: '🎨', label: 'Cartoons' },
                      ].map((tile) => (
                        <div
                          key={tile.label}
                          className="rounded-2xl bg-white/[0.04] border border-white/10 py-3.5 px-2 hover:border-emerald-400/40 transition-colors"
                        >
                          <div className="text-2xl mb-1">{tile.emoji}</div>
                          <div className="text-xs font-semibold text-white">{tile.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
                      <span className="inline-flex items-center gap-2 text-slate-300">
                        <Lock className="w-3.5 h-3.5 text-pink-400" />
                        <span>Bedtime Lock</span>
                      </span>
                      <span className="font-mono text-[11px] text-pink-300">PIN Protected</span>
                    </div>
                  </div>
                )}

                {/* Minimal Action Footer */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">{current.windowTitle}</span>
                  <button
                    type="button"
                    onClick={onLaunchApp}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
                  >
                    <span>Try Live</span>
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
