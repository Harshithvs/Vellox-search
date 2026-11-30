import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  ShieldCheck,
  Lock,
  Code2,
  PieChart,
  CheckCircle2,
  Circle,
  Mic,
  Gamepad2,
} from 'lucide-react';

const UPDATES = [
  {
    id: 'trie-intelligence',
    badge: 'New feature',
    title: 'Trie Intelligence: Sub-3ms prefix & latency charts',
    description:
      'Monitor query speed and 3x history ranking in real time with deterministic O(L) Trie lookup breakdowns and platform telemetry.',
    headerBg: 'bg-gradient-to-br from-[#3b1668] via-[#1c1347] to-[#0c1024]',
    preview: (
      <div className="w-full h-full p-4 flex items-center justify-center">
        <div className="w-full h-full rounded-2xl bg-[#0a0d1a]/95 border border-white/10 shadow-2xl p-3 flex gap-3 overflow-hidden">
          {/* Mini Left Sidebar */}
          <div className="w-12 rounded-xl bg-white/[0.03] border border-white/5 p-1.5 flex flex-col items-center gap-2">
            <img
              src="/vellox-logo.png"
              alt="velloX"
              className="w-4 h-4 rounded object-cover ring-1 ring-cyan-400/40"
            />
            <span className="text-[8px] font-mono text-cyan-300 bg-cyan-500/15 px-1.5 py-0.5 rounded w-full text-center">
              O(L)
            </span>
            <span className="text-[8px] font-mono text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded w-full text-center">
              3x
            </span>
            <span className="text-[8px] font-mono text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded w-full text-center">
              DFS
            </span>
          </div>

          {/* Main Telemetry Area */}
          <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-300">
              <span>
                Trie Speed <span className="text-slate-500">•</span>{' '}
                <span className="text-emerald-400 font-semibold">1.20 ms</span>
              </span>
              <span className="text-[9px] font-mono text-slate-400">Live Index</span>
            </div>

            <div className="flex items-center gap-3 my-auto">
              {/* Multi-Color SVG Doughnut Chart with O(L) Center */}
              <div className="relative w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4.5"
                    strokeDasharray="24 82"
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="4.5"
                    strokeDasharray="28 82"
                    strokeDashoffset="-24"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4.5"
                    strokeDasharray="16 82"
                    strokeDashoffset="-52"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="4.5"
                    strokeDasharray="14 82"
                    strokeDashoffset="-68"
                  />
                </svg>
                <span className="absolute text-[9px] font-mono font-bold text-white">O(L)</span>
              </div>

              {/* Labeled velloX Telemetry Bars */}
              <div className="flex-1 space-y-1.5 min-w-0">
                <div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-300 mb-0.5">
                    <span>History 3x</span>
                    <span className="text-purple-300">0.4ms</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-400 w-[92%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-300 mb-0.5">
                    <span>Prefix Match</span>
                    <span className="text-emerald-300">0.5ms</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 w-[78%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-300 mb-0.5">
                    <span>Trie DFS</span>
                    <span className="text-amber-300">0.3ms</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 w-[64%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'federated-flow',
    badge: 'New feature',
    title: 'Federated Search Matrix in real time',
    description:
      'Dispatch concurrent queries across YouTube, LinkedIn, Monster, Foundit, and Reels with instant suggestions and live payload inspection.',
    headerBg: 'bg-gradient-to-br from-[#0e4e63] via-[#0c2b48] to-[#091224]',
    preview: (
      <div className="w-full h-full p-4 flex items-center justify-center">
        <div className="w-full rounded-2xl bg-[#0a0f1d]/95 border border-white/10 shadow-2xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-400/25">
              Asyncio Live
            </span>
            <span className="text-[10px] text-slate-400">Parallel</span>
          </div>

          <div className="space-y-2 pt-0.5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="truncate">YouTube &amp; Reels video index</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Circle className="w-4 h-4 text-sky-400/70 flex-shrink-0" />
              <span className="truncate">LinkedIn &amp; Monster career feed</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Circle className="w-4 h-4 text-sky-400/70 flex-shrink-0" />
              <span className="truncate">Sync Content Inspector JSON</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'privacy-kids-shield',
    badge: 'New feature',
    title: 'Air-gapped Profile & Kids Shield',
    description:
      'Your profiles and saved credentials stay 100% private in your browser—with PIN-gated Kids Mode, bedtime lock, and zero chat tracking.',
    headerBg: 'bg-gradient-to-br from-[#4c1d95] via-[#2e1065] to-[#120b29]',
    preview: (
      <div className="w-full h-full p-5 relative flex items-center justify-center">
        {/* Top-Left Mini Tile */}
        <div className="absolute top-4 left-7 w-9 h-9 rounded-xl bg-[#0e1226]/95 border border-white/10 flex items-center justify-center shadow-lg">
          <Zap className="w-4 h-4 text-amber-400" />
        </div>
        {/* Top-Right Mini Tile */}
        <div className="absolute top-4 right-7 w-9 h-9 rounded-xl bg-[#0e1226]/95 border border-white/10 flex items-center justify-center shadow-lg">
          <PieChart className="w-4 h-4 text-purple-300" />
        </div>
        {/* Bottom-Left Mini Tile */}
        <div className="absolute bottom-4 left-7 w-9 h-9 rounded-xl bg-[#0e1226]/95 border border-white/10 flex items-center justify-center shadow-lg">
          <Lock className="w-4 h-4 text-emerald-400" />
        </div>
        {/* Bottom-Right Mini Tile */}
        <div className="absolute bottom-4 right-7 w-9 h-9 rounded-xl bg-[#0e1226]/95 border border-white/10 flex items-center justify-center shadow-lg">
          <Code2 className="w-4 h-4 text-pink-400" />
        </div>

        {/* Center Glowing Shield Tile */}
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/30 border border-indigo-300/35 shadow-[0_0_40px_rgba(99,102,241,0.4)] flex items-center justify-center backdrop-blur-md">
          <ShieldCheck className="w-7 h-7 text-white" />
        </div>
      </div>
    ),
  },
  {
    id: 'voice-lens-ocr',
    badge: 'New feature',
    title: 'Multimodal Voice & Lens OCR',
    description:
      'Speak naturally across 10+ languages with live Web Audio frequency bars or drop any image for instant Tesseract.js text search.',
    headerBg: 'bg-gradient-to-br from-[#1e3a8a] via-[#172554] to-[#090d20]',
    preview: (
      <div className="w-full h-full p-4 flex items-center justify-center">
        <div className="w-full rounded-2xl bg-[#0a0f1d]/95 border border-white/10 shadow-2xl p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
              <Mic className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Voice &amp; OCR</div>
              <div className="text-[10px] text-cyan-300 font-mono">10 Languages</div>
            </div>
          </div>
          <div className="flex items-center gap-1 h-8">
            {['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#4285F4'].map((c, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-full saas-wave-bar"
                style={{
                  height: `${16 + (idx % 3) * 6}px`,
                  backgroundColor: c,
                  animationDelay: `${idx * 0.12}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'offline-arcade',
    badge: 'New feature',
    title: 'Auto-Launching Offline Arcade',
    description:
      'Active 2.5s network heartbeat detects offline drops automatically and launches a playable HTML5 Canvas Surf & Dino game.',
    headerBg: 'bg-gradient-to-br from-[#78350f] via-[#451a03] to-[#130a06]',
    preview: (
      <div className="w-full h-full p-4 flex items-center justify-center">
        <div className="w-full rounded-2xl bg-[#0a0d1a]/95 border border-white/10 shadow-2xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Surf &amp; Dino Mode</div>
              <div className="text-[10px] text-amber-300 font-mono">Auto-Launch Offline</div>
            </div>
          </div>
          <span className="text-xl">🏄</span>
        </div>
      </div>
    ),
  },
];

export default function WhatsNewSection({ onLaunchApp }) {
  const scrollRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -380 : 380;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section className="mt-20 sm:mt-24">
      {/* Header Row */}
      <div className="flex items-end justify-between gap-4 mb-7">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            What&apos;s new in velloX
          </h2>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 cursor-pointer transition-colors"
          >
            <span>{showAll ? 'Show carousel view' : 'See all updates'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Circular Left / Right Carousel Arrows */}
        {!showAll && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-slate-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-slate-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Horizontal Carousel or Expanded Grid */}
      <div
        ref={scrollRef}
        className={
          showAll
            ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        }
      >
        {UPDATES.map((item) => (
          <div
            key={item.id}
            onClick={onLaunchApp}
            className={`group rounded-2xl bg-[#080b18] border border-white/10 hover:border-indigo-400/45 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col shadow-xl ${
              showAll
                ? 'w-full aspect-square'
                : 'w-[310px] sm:w-[350px] lg:w-[365px] h-[365px] snap-start flex-shrink-0'
            }`}
          >
            {/* Top Saturated Gradient Banner with Floating Dark UI Card */}
            <div className={`h-44 ${item.headerBg} relative overflow-hidden flex-shrink-0`}>
              {item.preview}
            </div>

            {/* Solid Dark Obsidian Card Body */}
            <div className="p-5 flex-1 flex flex-col">
              <div className="mb-2.5">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                  {item.badge}
                </span>
              </div>

              <h3 className="font-display text-lg font-extrabold text-white leading-snug mb-2 group-hover:text-sky-300 transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
