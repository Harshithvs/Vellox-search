import React, { useState } from 'react';
import {
  Search,
  Mic,
  Camera,
  Zap,
  Cpu,
  Lock,
  ShieldCheck,
  Moon,
  ArrowRight,
} from 'lucide-react';

const REIMAGINE_TABS = [
  {
    id: 'router',
    title: 'Instant search with 512-D Intent & Trie',
    badge: 'New',
    windowTitle: 'velloX Search',
    searchText: 'python fastapi',
  },
  {
    id: 'multimodal',
    title: 'Speak or scan images with Voice & Lens',
    badge: 'New',
    windowTitle: 'velloX Voice & Lens',
    searchText: 'Listening • Drop Image',
  },
  {
    id: 'kids',
    title: 'Safe discovery with Kids & Bedtime Shield',
    badge: 'New',
    windowTitle: 'velloX Kids Portal',
    searchText: 'space planets for kids',
  },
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

            {/* Clean Full-Width Visual Canvas */}
            <div className="min-h-[300px] bg-[#0a0e1f]">
              <div
                key={current.id}
                className="min-h-[300px] p-6 sm:p-7 flex flex-col justify-between saas-reel-enter"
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
                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Left Visual Card: Smart Guardrail Filter */}
                      <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 via-[#0b1f22] to-black/40 border border-emerald-400/30 p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-center justify-between">
                          <div className="relative w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                            <span className="absolute inset-0 rounded-2xl bg-emerald-400/20 animate-ping" />
                            <ShieldCheck className="relative w-5 h-5 text-emerald-300" />
                          </div>
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                            G / TV-Y7
                          </span>
                        </div>

                        <div>
                          <div className="text-sm font-bold text-white">Smart Guardrail Filter</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">Real-time query screening</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="flex-1 text-center py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
                            ✓ Safe Allowed
                          </span>
                          <span className="flex-1 text-center py-1 rounded-lg bg-rose-500/15 border border-rose-400/30 text-[10px] font-mono text-rose-300">
                            ✕ Unsafe Cut
                          </span>
                        </div>
                      </div>

                      {/* Right Visual Card: Bedtime & PIN Parental Gate */}
                      <div className="rounded-2xl bg-gradient-to-br from-pink-500/15 via-[#1c1029] to-black/40 border border-pink-400/30 p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl bg-pink-500/20 border border-pink-400/40 flex items-center justify-center">
                            <Moon className="w-5 h-5 text-pink-300" />
                          </div>
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30 inline-flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5" />
                            PIN Gate
                          </span>
                        </div>

                        <div>
                          <div className="text-sm font-bold text-white">Bedtime Lock</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">Scheduled screen control</div>
                        </div>

                        {/* Sleek 4-Dot PIN Visual */}
                        <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
                          <div className="flex items-center gap-2">
                            {[0, 1, 2, 3].map((dot) => (
                              <span
                                key={dot}
                                className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6]"
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono text-pink-300">Locked</span>
                        </div>
                      </div>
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
