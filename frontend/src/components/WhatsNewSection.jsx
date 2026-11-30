import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Sparkles,
  Mic,
  ShieldCheck,
  Gamepad2,
  Zap,
  CheckCircle2,
} from 'lucide-react';

const UPDATES = [
  {
    id: 'trie-autocomplete',
    badge: 'New feature',
    title: 'velloX O(L) Trie: Sub-3ms predictive search & 3x history boost',
    description:
      'Deterministic prefix matching returns ranked suggestions in milliseconds regardless of dataset size.',
    gradient: 'from-cyan-500/20 via-blue-600/20 to-indigo-600/25',
    preview: (
      <div className="w-full h-full p-3.5 flex flex-col justify-center gap-2">
        <div className="rounded-xl bg-[#0b1024]/95 border border-cyan-400/30 px-3 py-2 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[11px] font-mono text-slate-200">react 19 hooks</span>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
            1.2ms
          </span>
        </div>
        <div className="rounded-xl bg-[#0b1024]/85 border border-white/10 p-2 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-slate-300 px-1">
            <span>react 19 useOptimistic</span>
            <span className="text-amber-400 font-mono text-[9px]">3x History</span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
            <span>react 19 server actions</span>
            <span className="text-cyan-400 font-mono text-[9px]">Trie</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'voice-lens',
    badge: 'New feature',
    title: 'velloX Voice & Lens OCR Intelligence',
    description:
      'Speak in 10+ languages with live Web Audio frequency bars or drop any screenshot for instant OCR search.',
    gradient: 'from-indigo-500/20 via-purple-600/20 to-pink-500/20',
    preview: (
      <div className="w-full h-full p-3.5 flex items-center justify-center gap-2.5">
        <div className="flex-1 rounded-xl bg-[#0b1024]/95 border border-indigo-400/30 p-3 flex flex-col items-center justify-center gap-2 shadow-lg">
          <Mic className="w-4 h-4 text-indigo-400" />
          <div className="flex items-center gap-1 h-7">
            {['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#4285F4'].map((c, idx) => (
              <span
                key={idx}
                className="w-1 rounded-full saas-wave-bar"
                style={{
                  height: `${14 + (idx % 3) * 6}px`,
                  backgroundColor: c,
                  animationDelay: `${idx * 0.12}s`,
                }}
              />
            ))}
          </div>
          <span className="text-[9px] font-mono text-indigo-300">10 Languages</span>
        </div>
        <div className="flex-1 rounded-xl bg-[#0b1024]/95 border border-amber-400/30 p-3 flex flex-col items-center justify-center gap-1.5 shadow-lg relative overflow-hidden">
          <div className="saas-scan-line absolute inset-x-2 h-0.5 bg-amber-400/80 shadow-[0_0_8px_#fbbf24]" />
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-[10px] font-semibold text-white">velloX Lens</span>
          <span className="text-[9px] font-mono text-slate-400">OCR Ready</span>
        </div>
      </div>
    ),
  },
  {
    id: 'kids-shield',
    badge: 'New feature',
    title: 'Kids Mode & PIN Bedtime Shield',
    description:
      'Dedicated child-safe discovery portal with real-time query filtering, safe alternatives, and bedtime lock.',
    gradient: 'from-emerald-500/20 via-teal-600/20 to-cyan-500/20',
    preview: (
      <div className="w-full h-full p-3.5 flex flex-col justify-center gap-2">
        <div className="rounded-xl bg-[#0b1024]/95 border border-emerald-400/35 p-2.5 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-white">Kids Portal Safe</div>
              <div className="text-[9px] text-emerald-300 font-mono">PIN Lock Active</div>
            </div>
          </div>
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1.5 text-[10px] text-slate-200 text-center">
            🚀 Space Science
          </div>
          <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1.5 text-[10px] text-slate-200 text-center">
            🦕 Dinosaurs
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'federated-search',
    badge: 'New feature',
    title: 'Parallel Asyncio Federated Engine',
    description:
      'Dispatches concurrent queries across developer, video, and career platforms and ranks unified intelligence cards.',
    gradient: 'from-purple-500/20 via-fuchsia-600/20 to-indigo-500/20',
    preview: (
      <div className="w-full h-full p-3.5 flex flex-col justify-center gap-2">
        <div className="flex items-center justify-between rounded-xl bg-[#0b1024]/95 border border-purple-400/30 px-3 py-2">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-[11px] font-semibold text-white">asyncio.gather</span>
          </div>
          <span className="text-[9px] font-mono text-purple-300">Parallel</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          {['YouTube', 'LinkedIn', 'Reels'].map((p) => (
            <div
              key={p}
              className="rounded-lg bg-white/[0.06] border border-white/10 py-1.5 text-[10px] font-medium text-slate-200"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'offline-arcade',
    badge: 'New feature',
    title: 'Auto-Launching Offline Surf & Dino Arcade',
    description:
      '2.5s connection heartbeat detects drops automatically and launches a playable HTML5 Canvas arcade.',
    gradient: 'from-amber-500/20 via-orange-600/20 to-rose-500/20',
    preview: (
      <div className="w-full h-full p-3.5 flex flex-col items-center justify-center gap-2">
        <div className="w-full rounded-xl bg-[#0b1024]/95 border border-amber-400/30 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Gamepad2 className="w-5 h-5 text-amber-400" />
            <div>
              <div className="text-[11px] font-semibold text-white">Surf &amp; Dino Mode</div>
              <div className="text-[9px] font-mono text-amber-300">HTML5 Canvas + Audio</div>
            </div>
          </div>
          <span className="text-lg">🏄</span>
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
      {/* Header Row (Slack "What's new" Layout) */}
      <div className="flex items-end justify-between gap-4 mb-7">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            What&apos;s new in velloX
          </h2>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 underline underline-offset-4 cursor-pointer transition-colors"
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
              className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-slate-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-slate-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105"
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
            className={`group rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col ${
              showAll ? 'w-full' : 'min-w-[300px] sm:min-w-[350px] lg:min-w-[370px] snap-start flex-shrink-0'
            }`}
          >
            {/* Top Visual Preview Card Banner */}
            <div
              className={`h-44 bg-gradient-to-br ${item.gradient} border-b border-white/10 relative overflow-hidden`}
            >
              {item.preview}
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col">
              <div className="mb-3">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-400/30">
                  {item.badge}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white leading-snug mb-2 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed flex-1">
                {item.description}
              </p>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-cyan-400 opacity-85 group-hover:opacity-100">
                <span>Try in velloX</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
