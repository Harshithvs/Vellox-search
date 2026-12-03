import React, { useState } from 'react';
import {
  Mic,
  Camera,
  Lock,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';

const REIMAGINE_TABS = [
  {
    id: 'router',
    title: 'Instant search with 512-D Intent & Trie',
    badge: 'New',
  },
  {
    id: 'multimodal',
    title: 'Speak or scan images with Voice & Lens',
    badge: 'New',
  },
  {
    id: 'kids',
    title: 'Safe discovery with Kids & Bedtime Shield',
    badge: 'New',
  },
  {
    id: 'trust',
    title: 'Direct Google search — zero virus or data risk',
    badge: 'Safe',
  },
];

const ROUTER_STATES = [
  { subtitle: '16 Domains • Meaning Match', barWidth: '94%' },
  { subtitle: 'Code & AI • Vector Locked', barWidth: '98%' },
  { subtitle: 'Zero-Noise Intent Routing', barWidth: '96%' },
];

const TRIE_STATES = [
  { badge: 'O(L) Time', subtitle: '3x History Boost • Zero Lag', barWidth: '98%' },
  { badge: '0.8 ms Hit', subtitle: 'Instant Prefix Autocomplete', barWidth: '100%' },
  { badge: '3x Boosted', subtitle: 'Personal History Priority', barWidth: '96%' },
];

const GUARDRAIL_STATES = [
  '✓ Safe Content Verified',
  '✓ 100% Kid-Safe Active',
  '✓ Live Guardrail Locked',
];

const SHIELD_STATES = [
  { badge: '0% Risk', subtitle: 'No shady popups, downloads, or data corruption — ever' },
  { badge: '✓ 0 Threats', subtitle: 'Clean browser-only search — zero malware risk' },
  { badge: '100% Safe', subtitle: 'No shady popups, downloads, or data corruption — ever' },
];

export default function ReimagineSection({ onLaunchApp }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [routerClicks, setRouterClicks] = useState(0);
  const [trieClicks, setTrieClicks] = useState(0);
  const [guardrailClicks, setGuardrailClicks] = useState(0);
  const [googleClicks, setGoogleClicks] = useState(0);
  const [shieldClicks, setShieldClicks] = useState(0);

  const handleAdvanceNext = () => {
    setActiveIdx((prev) => (prev + 1) % REIMAGINE_TABS.length);
  };

  const current = REIMAGINE_TABS[activeIdx];
  const routerState = ROUTER_STATES[routerClicks % ROUTER_STATES.length];
  const trieState = TRIE_STATES[trieClicks % TRIE_STATES.length];
  const guardrailStatus = GUARDRAIL_STATES[guardrailClicks % GUARDRAIL_STATES.length];
  const shieldState = SHIELD_STATES[shieldClicks % SHIELD_STATES.length];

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
      <div className="relative z-10 grid lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
        {/* Left Column: 4 Clean Pill Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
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

        {/* Right Column: Clean Visual macOS velloX Preview Window (Matches Full Height of Left Column) */}
        <div className="lg:col-span-7 flex">
          <div className="w-full h-full flex flex-col rounded-3xl bg-[#130b29] border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.55)] overflow-hidden">
            {/* macOS Top Window Bar */}
            <div className="px-5 py-3 bg-[#1c0f3a] border-b border-white/10 flex items-center justify-between gap-3 flex-shrink-0">
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>

              <img
                src="/vellox-logo.png"
                alt="velloX"
                className="w-6 h-6 rounded-md object-cover ring-1 ring-white/25 flex-shrink-0"
              />
            </div>

            {/* Clean Full-Height Visual Canvas */}
            <div className="flex-1 flex flex-col min-h-[380px] bg-[#0a0e1f]">
              <div
                key={current.id}
                className="flex-1 p-7 sm:p-8 flex flex-col justify-between saas-reel-enter"
              >
                {/* SCENE 1: 512-D Intent & Trie Visual */}
                {current.id === 'router' && (
                  <div className="my-auto space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      {/* Left Card: Interactive 512-D Neural Vector Constellation */}
                      <button
                        type="button"
                        onClick={() => setRouterClicks((c) => c + 1)}
                        className="group relative w-full text-left rounded-2xl bg-gradient-to-br from-[#072a40] via-[#0a1636] to-[#050817] border border-cyan-400/35 hover:border-cyan-300/75 p-4 flex flex-col justify-between gap-3.5 overflow-hidden shadow-[inset_0_0_40px_rgba(34,211,238,0.12)] hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(34,211,238,0.22)] active:scale-[0.985] transition-all duration-300 cursor-pointer"
                      >
                        {/* Ambient Cyan & Indigo Neural Auras */}
                        <div className="pointer-events-none absolute -top-10 -left-8 w-36 h-36 rounded-full bg-cyan-400/15 blur-3xl group-hover:bg-cyan-400/25 transition-colors" />
                        <div className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-indigo-500/20 blur-3xl group-hover:bg-indigo-400/30 transition-colors" />

                        {/* Interactive Click Shockwave */}
                        {routerClicks > 0 && (
                          <span
                            key={routerClicks}
                            className="trust-ripple-click pointer-events-none absolute top-7 left-7 w-10 h-10 rounded-full border-2 border-cyan-300/80"
                          />
                        )}

                        {/* Twinkling Vector Constellation Stars */}
                        <span
                          className="bedtime-star pointer-events-none absolute top-4 right-24 w-1.5 h-1.5 rounded-full bg-cyan-200 shadow-[0_0_8px_#a5f3fc]"
                          style={{ animationDelay: '0.1s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-12 right-9 w-1 h-1 rounded-full bg-indigo-200 shadow-[0_0_6px_#c7d2fe]"
                          style={{ animationDelay: '0.9s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-12 right-16 w-1 h-1 rounded-full bg-sky-300 shadow-[0_0_6px_#7dd3fc]"
                          style={{ animationDelay: '1.5s' }}
                        />

                        {/* Top Row: Animated Neural Core + Live Multi-Branch Neural Intent Routing Web */}
                        <div className="relative z-10 flex items-center gap-3">
                          <div className="relative w-11 h-11 flex items-center justify-center flex-shrink-0">
                            <span className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-cyan-400/50" />
                            <span
                              className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-indigo-400/40"
                              style={{ animationDelay: '1.3s' }}
                            />
                            <svg
                              className="guardrail-orbit pointer-events-none absolute -inset-1.5 w-[56px] h-[56px]"
                              viewBox="0 0 60 60"
                              fill="none"
                            >
                              <circle
                                cx="30"
                                cy="30"
                                r="26"
                                stroke="rgba(56, 189, 248, 0.45)"
                                strokeWidth="1.2"
                                strokeDasharray="4 6"
                              />
                              <circle cx="30" cy="4" r="2.2" fill="#67e8f9" />
                              <circle cx="30" cy="56" r="1.8" fill="#818cf8" />
                            </svg>

                            <div className="relative w-11 h-11 rounded-2xl bg-cyan-950/85 border border-cyan-300/40 flex items-center justify-center shadow-[0_0_22px_rgba(34,211,238,0.28)] group-hover:scale-110 transition-transform duration-300">
                              <svg
                                className="card-float w-6 h-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                viewBox="0 0 28 28"
                                fill="none"
                              >
                                <defs>
                                  <linearGradient
                                    id="routerNeuralGrad"
                                    x1="3"
                                    y1="3"
                                    x2="25"
                                    y2="25"
                                    gradientUnits="userSpaceOnUse"
                                  >
                                    <stop offset="0%" stopColor="#a5f3fc" />
                                    <stop offset="50%" stopColor="#38bdf8" />
                                    <stop offset="100%" stopColor="#818cf8" />
                                  </linearGradient>
                                </defs>
                                <path
                                  d="M14 3.5L23 8.8v10.4L14 24.5 5 19.2V8.8L14 3.5Z"
                                  fill="url(#routerNeuralGrad)"
                                  fillOpacity="0.2"
                                  stroke="url(#routerNeuralGrad)"
                                  strokeWidth="1.6"
                                />
                                <path
                                  d="M14 9.2v9.6M9.5 11.8l9 4.4M18.5 11.8l-9 4.4"
                                  stroke="#bae6fd"
                                  strokeWidth="1.4"
                                  strokeLinecap="round"
                                />
                                <circle cx="14" cy="14" r="2.6" fill="#67e8f9" />
                              </svg>
                            </div>
                          </div>

                          {/* Live Neural Intent Routing Web Chamber */}
                          <div className="relative flex-1 min-w-0 h-11 rounded-xl bg-black/40 border border-cyan-400/25 overflow-hidden shadow-[inset_0_0_18px_rgba(34,211,238,0.12)]">
                            <svg
                              className="w-full h-full"
                              viewBox="0 0 130 44"
                              fill="none"
                              preserveAspectRatio="none"
                            >
                              {/* Static Faint Synapse Paths */}
                              <path
                                d="M18 22 C 48 22, 68 10, 112 10"
                                stroke="rgba(56, 189, 248, 0.22)"
                                strokeWidth="1.4"
                              />
                              <path
                                d="M18 22 L 112 22"
                                stroke="rgba(103, 232, 249, 0.28)"
                                strokeWidth="1.4"
                              />
                              <path
                                d="M18 22 C 48 22, 68 34, 112 34"
                                stroke="rgba(129, 140, 248, 0.22)"
                                strokeWidth="1.4"
                              />

                              {/* Animated Glowing Neural Signal Pulses */}
                              <path
                                d="M18 22 C 48 22, 68 10, 112 10"
                                pathLength="100"
                                stroke="#38bdf8"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeDasharray="22 78"
                                className="router-synapse-flow"
                                style={{ animationDelay: '0s' }}
                              />
                              <path
                                d="M18 22 L 112 22"
                                pathLength="100"
                                stroke="#67e8f9"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeDasharray="24 76"
                                className="router-synapse-flow"
                                style={{ animationDelay: '0.65s' }}
                              />
                              <path
                                d="M18 22 C 48 22, 68 34, 112 34"
                                pathLength="100"
                                stroke="#818cf8"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeDasharray="22 78"
                                className="router-synapse-flow"
                                style={{ animationDelay: '1.3s' }}
                              />

                              {/* Left Query Origin Node */}
                              <circle cx="18" cy="22" r="4.2" fill="#083344" stroke="#67e8f9" strokeWidth="1.5" />
                              <circle cx="18" cy="22" r="1.8" fill="#a5f3fc" />

                              {/* Right Domain Destination Nodes */}
                              <circle cx="112" cy="10" r="3" fill="#0c2d48" stroke="#38bdf8" strokeWidth="1.3" />
                              <circle cx="112" cy="22" r="3.4" fill="#083344" stroke="#67e8f9" strokeWidth="1.5" />
                              <circle cx="112" cy="34" r="3" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.3" />
                            </svg>
                          </div>
                        </div>

                        <div className="relative z-10">
                          <div className="text-sm font-bold text-white group-hover:text-cyan-100 transition-colors">
                            Semantic Intent Router
                          </div>
                          <div className="text-[11px] text-cyan-100/70 mt-0.5">{routerState.subtitle}</div>
                        </div>

                        {/* Live Shimmering Vector Confidence Bar */}
                        <div className="relative z-10 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="relative h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 transition-all duration-500 overflow-hidden"
                            style={{ width: routerState.barWidth }}
                          >
                            <div className="guardrail-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                          </div>
                        </div>
                      </button>

                      {/* Right Card: Interactive High-Velocity Prefix Trie Engine */}
                      <button
                        type="button"
                        onClick={() => setTrieClicks((c) => c + 1)}
                        className="group relative w-full text-left rounded-2xl bg-gradient-to-br from-[#3b1c0a] via-[#1c1028] to-[#080716] border border-amber-400/35 hover:border-amber-300/75 p-4 flex flex-col justify-between gap-3.5 overflow-hidden shadow-[inset_0_0_40px_rgba(251,191,36,0.12)] hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(251,191,36,0.22)] active:scale-[0.985] transition-all duration-300 cursor-pointer"
                      >
                        {/* Ambient Solar Amber & Rose Auras */}
                        <div className="pointer-events-none absolute -top-10 -left-8 w-36 h-36 rounded-full bg-amber-400/18 blur-3xl group-hover:bg-amber-400/28 transition-colors" />
                        <div className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-rose-500/18 blur-3xl group-hover:bg-rose-400/28 transition-colors" />

                        {/* Interactive Click Spark Shockwave */}
                        {trieClicks > 0 && (
                          <span
                            key={trieClicks}
                            className="trust-ripple-click pointer-events-none absolute top-7 left-7 w-10 h-10 rounded-full border-2 border-amber-300/80"
                          />
                        )}

                        {/* Twinkling Golden Spark Stars */}
                        <span
                          className="bedtime-star pointer-events-none absolute top-4 right-24 w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_#fde68a]"
                          style={{ animationDelay: '0.2s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-12 right-9 w-1 h-1 rounded-full bg-rose-200 shadow-[0_0_6px_#fecdd3]"
                          style={{ animationDelay: '1.1s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-12 right-16 w-1 h-1 rounded-full bg-orange-200 shadow-[0_0_6px_#fed7aa]"
                          style={{ animationDelay: '1.7s' }}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          {/* Animated Interlocking Twin-Gear Turbo Engine + Live 4-Cylinder Micro-Pistons */}
                          <div className="relative flex items-center gap-2.5">
                            <div className="relative w-12 h-12 flex items-center justify-center">
                              <span className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-amber-400/50" />
                              <span
                                className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-rose-400/40"
                                style={{ animationDelay: '1.3s' }}
                              />
                              {/* Precision Machined Flywheel & Glowing RPM Arc */}
                              <svg
                                className="orbit-reverse pointer-events-none absolute -inset-1.5 w-[60px] h-[60px]"
                                viewBox="0 0 60 60"
                                fill="none"
                              >
                                <defs>
                                  <linearGradient id="engineFlywheelGrad" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#fef08a" />
                                    <stop offset="50%" stopColor="#fbbf24" />
                                    <stop offset="100%" stopColor="#fb7185" />
                                  </linearGradient>
                                </defs>
                                <circle
                                  cx="30"
                                  cy="30"
                                  r="27"
                                  stroke="rgba(251, 191, 36, 0.3)"
                                  strokeWidth="1.2"
                                  strokeDasharray="2 3.5"
                                />
                                <circle
                                  cx="30"
                                  cy="30"
                                  r="27"
                                  stroke="url(#engineFlywheelGrad)"
                                  strokeWidth="1.9"
                                  strokeDasharray="32 140"
                                  strokeLinecap="round"
                                />
                                <circle cx="57" cy="30" r="2" fill="#fde047" />
                              </svg>

                              {/* Turbo Engine Housing with Meshed Twin Gears (8:6 Mechanical Ratio) */}
                              <div className="engine-housing-hum relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2d1306] via-[#1b0d1e] to-[#0d0814] border border-amber-300/45 flex items-center justify-center shadow-[0_0_24px_rgba(251,191,36,0.3)] group-hover:scale-105 transition-transform duration-300">
                                <svg
                                  className="w-8 h-8 drop-shadow-[0_0_9px_rgba(251,191,36,0.65)]"
                                  viewBox="0 0 32 32"
                                  fill="none"
                                >
                                  <defs>
                                    <linearGradient
                                      id="engineGearMainGrad"
                                      x1="4"
                                      y1="10"
                                      x2="22"
                                      y2="27"
                                      gradientUnits="userSpaceOnUse"
                                    >
                                      <stop offset="0%" stopColor="#fef08a" />
                                      <stop offset="55%" stopColor="#fbbf24" />
                                      <stop offset="100%" stopColor="#f97316" />
                                    </linearGradient>
                                    <linearGradient
                                      id="engineGearPinionGrad"
                                      x1="17"
                                      y1="4"
                                      x2="28"
                                      y2="16"
                                      gradientUnits="userSpaceOnUse"
                                    >
                                      <stop offset="0%" stopColor="#fed7aa" />
                                      <stop offset="50%" stopColor="#fb923c" />
                                      <stop offset="100%" stopColor="#fb7185" />
                                    </linearGradient>
                                  </defs>

                                  {/* Primary 8-Tooth Rotor Gear (Spins CW) */}
                                  <g className="engine-gear-cw" style={{ transformOrigin: '13px 18.5px' }}>
                                    <rect x="11.5" y="10.3" width="3" height="16.4" rx="1.15" fill="url(#engineGearMainGrad)" />
                                    <rect
                                      x="11.5"
                                      y="10.3"
                                      width="3"
                                      height="16.4"
                                      rx="1.15"
                                      fill="url(#engineGearMainGrad)"
                                      transform="rotate(45 13 18.5)"
                                    />
                                    <rect
                                      x="11.5"
                                      y="10.3"
                                      width="3"
                                      height="16.4"
                                      rx="1.15"
                                      fill="url(#engineGearMainGrad)"
                                      transform="rotate(90 13 18.5)"
                                    />
                                    <rect
                                      x="11.5"
                                      y="10.3"
                                      width="3"
                                      height="16.4"
                                      rx="1.15"
                                      fill="url(#engineGearMainGrad)"
                                      transform="rotate(135 13 18.5)"
                                    />
                                    <circle cx="13" cy="18.5" r="6.1" fill="url(#engineGearMainGrad)" />
                                    <circle cx="13" cy="18.5" r="2.7" fill="#1a0d16" />
                                    <circle cx="13" cy="18.5" r="1.2" fill="#fef9c3" />
                                  </g>

                                  {/* Secondary 6-Tooth Interlocking Pinion Gear (Spins CCW at 4/3 RPM) */}
                                  <g className="engine-gear-ccw" style={{ transformOrigin: '22.6px 10.2px' }}>
                                    <rect x="21.55" y="4.5" width="2.1" height="11.4" rx="0.9" fill="url(#engineGearPinionGrad)" />
                                    <rect
                                      x="21.55"
                                      y="4.5"
                                      width="2.1"
                                      height="11.4"
                                      rx="0.9"
                                      fill="url(#engineGearPinionGrad)"
                                      transform="rotate(60 22.6 10.2)"
                                    />
                                    <rect
                                      x="21.55"
                                      y="4.5"
                                      width="2.1"
                                      height="11.4"
                                      rx="0.9"
                                      fill="url(#engineGearPinionGrad)"
                                      transform="rotate(120 22.6 10.2)"
                                    />
                                    <circle cx="22.6" cy="10.2" r="4" fill="url(#engineGearPinionGrad)" />
                                    <circle cx="22.6" cy="10.2" r="1.65" fill="#1a0d16" />
                                    <circle cx="22.6" cy="10.2" r="0.75" fill="#fde68a" />
                                  </g>
                                </svg>
                              </div>
                            </div>

                            {/* Live Inline-4 Firing-Order Micro-Pistons (1-3-4-2 Engine Rhythm) */}
                            <div className="flex items-end gap-1 px-1.5 py-1 rounded-lg bg-black/40 border border-amber-400/25 shadow-[inset_0_0_12px_rgba(251,191,36,0.12)]">
                              {['0s', '0.36s', '0.18s', '0.54s'].map((delay, idx) => (
                                <div
                                  key={idx}
                                  className="relative w-[5px] h-6 rounded-full bg-amber-950/90 border border-amber-400/25 overflow-hidden flex flex-col justify-end items-center"
                                >
                                  <span
                                    className="engine-spark-fire pointer-events-none absolute top-0.5 inset-x-0 h-[2px] rounded-full bg-yellow-200 shadow-[0_0_6px_#fef08a]"
                                    style={{ animationDelay: delay }}
                                  />
                                  <div
                                    className="engine-piston flex flex-col items-center w-full"
                                    style={{ animationDelay: delay }}
                                  >
                                    <span className="w-full h-[5px] rounded-[2px] bg-gradient-to-b from-yellow-200 via-amber-400 to-rose-500 shadow-[0_0_6px_rgba(251,191,36,0.85)]" />
                                    <span className="w-[1.5px] h-2 bg-amber-200/75" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-300/35 inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse shadow-[0_0_6px_#fde047]" />
                            {trieState.badge}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <div className="text-sm font-bold text-white group-hover:text-amber-100 transition-colors">
                            Prefix Trie Engine
                          </div>
                          <div className="text-[11px] text-amber-100/70 mt-0.5">{trieState.subtitle}</div>
                        </div>

                        {/* Live Shimmering Velocity Bar */}
                        <div className="relative z-10 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="relative h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 transition-all duration-500 overflow-hidden"
                            style={{ width: trieState.barWidth }}
                          >
                            <div
                              className="guardrail-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                              style={{ animationDelay: '0.6s' }}
                            />
                          </div>
                        </div>
                      </button>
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
                      {/* Left Visual Card: Interactive Live Laser Guardrail Filter */}
                      <button
                        type="button"
                        onClick={() => setGuardrailClicks((c) => c + 1)}
                        className="group relative w-full text-left rounded-2xl bg-gradient-to-br from-[#06362e] via-[#072026] to-[#050c16] border border-emerald-400/35 hover:border-emerald-300/75 p-5 flex flex-col justify-between gap-4 overflow-hidden shadow-[inset_0_0_40px_rgba(16,185,129,0.14)] hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(16,185,129,0.24)] active:scale-[0.985] transition-all duration-300 cursor-pointer"
                      >
                        {/* Ambient Emerald & Cyan Shield Auras */}
                        <div className="pointer-events-none absolute -top-10 -left-8 w-36 h-36 rounded-full bg-emerald-400/18 blur-3xl group-hover:bg-emerald-400/28 transition-colors" />
                        <div className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-cyan-400/18 blur-3xl group-hover:bg-cyan-400/28 transition-colors" />

                        {/* Interactive Click Guardrail Pulse */}
                        {guardrailClicks > 0 && (
                          <span
                            key={guardrailClicks}
                            className="trust-ripple-click pointer-events-none absolute top-8 left-8 w-11 h-11 rounded-full border-2 border-emerald-300/85"
                          />
                        )}

                        {/* Subtle Floating Protection Particles */}
                        <span
                          className="bedtime-star pointer-events-none absolute top-4 right-10 w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]"
                          style={{ animationDelay: '0.2s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-16 left-24 w-1 h-1 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9]"
                          style={{ animationDelay: '1.1s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-14 right-8 w-1 h-1 rounded-full bg-teal-200 shadow-[0_0_6px_#99f6e4]"
                          style={{ animationDelay: '1.7s' }}
                        />

                        {/* Top Row: Animated Scanning Shield Emblem + Live Real-Time Laser Guardrail Chamber */}
                        <div className="relative z-10 flex items-center gap-3">
                          {/* Animated Sonar Radar + Orbiting Cyber Shield Emblem */}
                          <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                            <span className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-emerald-400/50" />
                            <span
                              className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-cyan-300/40"
                              style={{ animationDelay: '1.3s' }}
                            />
                            <svg
                              className="guardrail-orbit pointer-events-none absolute -inset-1.5 w-[60px] h-[60px]"
                              viewBox="0 0 60 60"
                              fill="none"
                            >
                              <circle
                                cx="30"
                                cy="30"
                                r="27"
                                stroke="rgba(52, 211, 153, 0.5)"
                                strokeWidth="1.2"
                                strokeDasharray="5 6"
                              />
                              <circle cx="30" cy="3" r="2" fill="#6ee7b7" />
                              <circle cx="30" cy="57" r="1.8" fill="#22d3ee" />
                            </svg>

                            <div className="relative w-12 h-12 rounded-2xl bg-emerald-950/85 border border-emerald-300/40 flex items-center justify-center overflow-hidden shadow-[0_0_24px_rgba(16,185,129,0.32)] group-hover:scale-110 transition-transform duration-300">
                              <span className="guardrail-shield-scan pointer-events-none absolute inset-x-1.5 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-200 to-transparent shadow-[0_0_8px_#6ee7b7]" />
                              <svg
                                className="card-float w-6 h-6 drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                                viewBox="0 0 28 28"
                                fill="none"
                              >
                                <defs>
                                  <linearGradient id="shieldGrad" x1="4" y1="2" x2="24" y2="26" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#6ee7b7" />
                                    <stop offset="55%" stopColor="#10b981" />
                                    <stop offset="100%" stopColor="#22d3ee" />
                                  </linearGradient>
                                </defs>
                                <path
                                  d="M14 2.5L4.5 6.5v6.8c0 6.1 4.05 11.78 9.5 13.2 5.45-1.42 9.5-7.1 9.5-13.2V6.5L14 2.5Z"
                                  fill="url(#shieldGrad)"
                                  fillOpacity="0.24"
                                  stroke="url(#shieldGrad)"
                                  strokeWidth="1.8"
                                />
                                <path
                                  d="M10.2 14.3l2.6 2.6 5.2-5.4"
                                  stroke="#a7f3d0"
                                  strokeWidth="2.1"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          </div>

                          {/* Live Laser Screening Pipeline (Safe Queries Pass Through • Threats Deflect at Barrier) */}
                          <div className="relative flex-1 min-w-0 h-11 rounded-xl bg-black/40 border border-emerald-400/25 overflow-hidden shadow-[inset_0_0_18px_rgba(16,185,129,0.12)]">
                            {/* Upper & Lower Luminous Guardrail Tracks */}
                            <div className="pointer-events-none absolute inset-x-2 top-2 h-[1px] bg-gradient-to-r from-cyan-400/15 via-emerald-300/45 to-emerald-400/20" />
                            <div className="pointer-events-none absolute inset-x-2 bottom-2 h-[1px] bg-gradient-to-r from-cyan-400/15 via-emerald-300/45 to-emerald-400/20" />

                            {/* Vertical Center Laser Guardrail Barrier + Traveling Scanner Bead */}
                            <div className="pointer-events-none absolute left-1/2 top-1.5 bottom-1.5 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-emerald-300 to-transparent shadow-[0_0_12px_#34d399]" />
                            <span className="guardrail-gate-scan pointer-events-none absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-200 shadow-[0_0_10px_#6ee7b7]" />

                            {/* Clean Safe Queries Streaming Straight Through */}
                            <span
                              className="guardrail-safe-pass pointer-events-none absolute top-1/2 w-2 h-2 rounded-full"
                              style={{ animationDelay: '0s' }}
                            />
                            <span
                              className="guardrail-safe-pass pointer-events-none absolute top-1/2 w-1.5 h-1.5 rounded-full"
                              style={{ animationDelay: '0.8s' }}
                            />
                            <span
                              className="guardrail-safe-pass pointer-events-none absolute top-1/2 w-2 h-2 rounded-full"
                              style={{ animationDelay: '1.6s' }}
                            />

                            {/* Unsafe / Noisy Particles Deflected & Blocked at Laser Barrier */}
                            <span
                              className="guardrail-threat-block pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]"
                              style={{ animationDelay: '0.35s' }}
                            />
                            <span
                              className="guardrail-threat-block pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]"
                              style={{ animationDelay: '1.75s' }}
                            />

                            {/* Right-Side Clean Output Beacon */}
                            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-emerald-300 drop-shadow-[0_0_6px_rgba(52,211,153,0.9)]">
                              ✓
                            </span>
                          </div>
                        </div>

                        <div className="relative z-10">
                          <div className="text-sm font-bold text-white group-hover:text-emerald-100 transition-colors">
                            Smart Guardrail Filter
                          </div>
                          <div className="text-[11px] text-emerald-200/70 mt-0.5">
                            Real-time safe query screening
                          </div>
                        </div>

                        {/* Live Shimmer Verified Status Strip */}
                        <div className="relative z-10 overflow-hidden rounded-xl bg-emerald-500/15 border border-emerald-400/35 py-1.5 px-3 text-center">
                          <div className="guardrail-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-300/25 to-transparent" />
                          <span className="relative text-[10px] font-mono font-semibold text-emerald-200">
                            {guardrailStatus}
                          </span>
                        </div>
                      </button>

                      {/* Right Visual Card: Dreamy Animated Moon & Starry Sky Bedtime Lock */}
                      <div className="relative rounded-2xl bg-gradient-to-br from-[#231048] via-[#130b2e] to-[#070818] border border-purple-400/35 p-5 flex flex-col justify-between gap-4 overflow-hidden shadow-[inset_0_0_40px_rgba(168,85,247,0.12)]">
                        {/* Ambient Night-Sky Moonbeam Glow */}
                        <div className="pointer-events-none absolute -top-10 -left-8 w-36 h-36 rounded-full bg-amber-300/15 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-indigo-500/20 blur-3xl" />

                        {/* Twinkling Night-Sky Stars */}
                        <span
                          className="bedtime-star pointer-events-none absolute top-4 right-24 w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_#fde68a]"
                          style={{ animationDelay: '0s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-11 right-12 w-1 h-1 rounded-full bg-purple-200 shadow-[0_0_6px_#e9d5ff]"
                          style={{ animationDelay: '0.8s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-16 left-24 w-1 h-1 rounded-full bg-cyan-200 shadow-[0_0_6px_#a5f3fc]"
                          style={{ animationDelay: '1.5s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-16 right-8 w-1.5 h-1.5 rounded-full bg-amber-100 shadow-[0_0_8px_#fef3c7]"
                          style={{ animationDelay: '1.1s' }}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          {/* Floating Luminous Crescent Moon + Orbit Ring + Drifting Zzz */}
                          <div className="relative flex items-center gap-2">
                            <div className="relative w-12 h-12 rounded-2xl bg-indigo-950/70 border border-amber-300/30 flex items-center justify-center shadow-[0_0_24px_rgba(251,191,36,0.22)]">
                              <svg
                                className="bedtime-moon w-7 h-7 drop-shadow-[0_0_10px_rgba(253,224,71,0.75)]"
                                viewBox="0 0 32 32"
                                fill="none"
                              >
                                <defs>
                                  <linearGradient id="moonGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#fef08a" />
                                    <stop offset="55%" stopColor="#fbbf24" />
                                    <stop offset="100%" stopColor="#f472b6" />
                                  </linearGradient>
                                </defs>
                                <path
                                  d="M23.5 19.8A10.2 10.2 0 0 1 12.2 8.5c0-1.3.25-2.54.7-3.68A10.8 10.8 0 1 0 27.18 19.1c-1.14.45-2.38.7-3.68.7Z"
                                  fill="url(#moonGrad)"
                                />
                                <circle cx="22.5" cy="8.5" r="1.4" fill="#fef9c3" />
                              </svg>
                            </div>

                            {/* Drifting Sleep Glyphs */}
                            <div className="relative h-8 w-8 pointer-events-none select-none font-display font-bold">
                              <span
                                className="bedtime-zzz absolute left-0 bottom-0 text-[10px] text-amber-200/90"
                                style={{ animationDelay: '0s' }}
                              >
                                z
                              </span>
                              <span
                                className="bedtime-zzz absolute left-2.5 bottom-2 text-xs text-purple-200/90"
                                style={{ animationDelay: '0.9s' }}
                              >
                                Z
                              </span>
                              <span
                                className="bedtime-zzz absolute left-4 bottom-3.5 text-[10px] text-pink-200/90"
                                style={{ animationDelay: '1.8s' }}
                              >
                                z
                              </span>
                            </div>
                          </div>

                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-300/30 inline-flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5 text-amber-300" />
                            PIN Gate
                          </span>
                        </div>

                        <div className="relative z-10">
                          <div className="text-sm font-bold text-white">Bedtime Lock</div>
                          <div className="text-[11px] text-purple-200/70 mt-0.5">
                            Peaceful night schedule &amp; auto-lock
                          </div>
                        </div>

                        {/* Sleek Luminous 4-Dot PIN Visual */}
                        <div className="relative z-10 flex items-center justify-between px-3 py-1.5 rounded-xl bg-black/45 border border-purple-300/20 backdrop-blur-md">
                          <div className="flex items-center gap-2">
                            {[0, 1, 2, 3].map((dot) => (
                              <span
                                key={dot}
                                className="w-2 h-2 rounded-full bg-gradient-to-tr from-amber-300 to-pink-400 shadow-[0_0_10px_rgba(251,191,36,0.75)] animate-pulse"
                                style={{ animationDelay: `${dot * 0.25}s` }}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono text-amber-200">Night Locked</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 4: Direct Google Redirect & Zero-Risk Comfort Visual */}
                {current.id === 'trust' && (
                  <div className="my-auto space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Left Card: Interactive Holographic Official Google-Only Redirect */}
                      <button
                        type="button"
                        onClick={() => setGoogleClicks((c) => c + 1)}
                        className="group relative w-full text-left rounded-2xl bg-gradient-to-br from-[#0a245c] via-[#0b1636] to-[#050817] border border-blue-400/35 hover:border-sky-300/75 p-5 flex flex-col justify-between gap-4 overflow-hidden shadow-[inset_0_0_40px_rgba(59,130,246,0.14)] hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(59,130,246,0.24)] active:scale-[0.985] transition-all duration-300 cursor-pointer"
                      >
                        {/* Ambient Sapphire & Verified Emerald Auras */}
                        <div className="pointer-events-none absolute -top-10 -left-8 w-36 h-36 rounded-full bg-blue-500/20 blur-3xl group-hover:bg-blue-400/30 transition-colors" />
                        <div className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-emerald-400/15 blur-3xl group-hover:bg-emerald-400/25 transition-colors" />

                        {/* Interactive Click Verification Wave */}
                        {googleClicks > 0 && (
                          <span
                            key={googleClicks}
                            className="trust-ripple-click pointer-events-none absolute top-8 left-8 w-11 h-11 rounded-full border-2 border-sky-300/80"
                          />
                        )}

                        {/* Twinkling Google-Spectrum Micro Stars */}
                        <span
                          className="bedtime-star pointer-events-none absolute top-4 right-28 w-1.5 h-1.5 rounded-full bg-[#4285F4] shadow-[0_0_8px_#4285F4]"
                          style={{ animationDelay: '0s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-12 right-10 w-1 h-1 rounded-full bg-[#34A853] shadow-[0_0_6px_#34A853]"
                          style={{ animationDelay: '0.8s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-16 left-24 w-1 h-1 rounded-full bg-[#FBBC05] shadow-[0_0_6px_#FBBC05]"
                          style={{ animationDelay: '1.4s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-14 right-8 w-1 h-1 rounded-full bg-[#EA4335] shadow-[0_0_6px_#EA4335]"
                          style={{ animationDelay: '1.9s' }}
                        />

                        {/* Top Row: Clipped Neon 4-Color Google Emblem + Live Direct Redirect Express Tunnel */}
                        <div className="relative z-10 flex items-center gap-3">
                          {/* Crisp Rounded-2xl Frame with Seamless Flowing 4-Color Google Rim */}
                          <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                            <span className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-sky-400/45" />
                            <div className="relative w-12 h-12 rounded-2xl p-[2px] overflow-hidden shadow-[0_0_24px_rgba(66,133,244,0.34)] group-hover:scale-105 transition-transform duration-300">
                              <div
                                className="google-orbit-spin pointer-events-none absolute -inset-4"
                                style={{
                                  background:
                                    'conic-gradient(from 0deg, #4285F4, #34A853, #FBBC05, #EA4335, #4285F4)',
                                }}
                              />
                              <div className="relative w-full h-full rounded-[0.88rem] bg-[#0b1533] flex items-center justify-center">
                                <svg className="card-float w-5 h-5" viewBox="0 0 24 24">
                                  <path
                                    fill="#4285F4"
                                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                                  />
                                  <path
                                    fill="#34A853"
                                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                                  />
                                  <path
                                    fill="#FBBC05"
                                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                                  />
                                  <path
                                    fill="#EA4335"
                                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* Live Direct Optical Redirect Express Tunnel (vX -> Google Verified Node) */}
                          <div className="relative flex-1 min-w-0 h-11 rounded-xl bg-black/40 border border-sky-400/25 overflow-hidden flex items-center justify-between px-2.5 shadow-[inset_0_0_18px_rgba(59,130,246,0.14)]">
                            {/* Origin Node: velloX */}
                            <div className="relative z-10 w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-300/45 flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.28)]">
                              <span className="text-[9px] font-black tracking-tight text-cyan-200">vX</span>
                            </div>

                            {/* Glowing Optical Track + Sequentially Flowing Chevrons */}
                            <div className="relative flex-1 h-full flex items-center justify-center mx-1.5">
                              <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] bg-gradient-to-r from-cyan-400/35 via-sky-400/60 to-emerald-400/45" />
                              <div className="relative z-10 flex items-center gap-1.5 text-[11px] font-bold select-none pointer-events-none">
                                <span
                                  className="google-chevron-flow text-[#4285F4]"
                                  style={{ animationDelay: '0s' }}
                                >
                                  ›
                                </span>
                                <span
                                  className="google-chevron-flow text-[#FBBC05]"
                                  style={{ animationDelay: '0.28s' }}
                                >
                                  ›
                                </span>
                                <span
                                  className="google-chevron-flow text-[#34A853]"
                                  style={{ animationDelay: '0.56s' }}
                                >
                                  ›
                                </span>
                              </div>
                            </div>

                            {/* Google-Spectrum Light Packets Zipping Directly Across */}
                            <span
                              className="google-packet-zip pointer-events-none absolute top-1/2 w-2 h-2 rounded-full bg-[#4285F4] shadow-[0_0_10px_#4285F4]"
                              style={{ animationDelay: '0s' }}
                            />
                            <span
                              className="google-packet-zip pointer-events-none absolute top-1/2 w-1.5 h-1.5 rounded-full bg-[#FBBC05] shadow-[0_0_8px_#FBBC05]"
                              style={{ animationDelay: '0.62s' }}
                            />
                            <span
                              className="google-packet-zip pointer-events-none absolute top-1/2 w-2 h-2 rounded-full bg-[#34A853] shadow-[0_0_10px_#34A853]"
                              style={{ animationDelay: '1.24s' }}
                            />

                            {/* Verified Official Google Destination Node */}
                            <div className="relative z-10 w-6 h-6 rounded-full bg-white/[0.08] border border-sky-300/45 flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(66,133,244,0.38)]">
                              <span className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-sky-300/60" />
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                                <path
                                  fill="#4285F4"
                                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                                />
                                <path
                                  fill="#34A853"
                                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                                />
                                <path
                                  fill="#FBBC05"
                                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                                />
                                <path
                                  fill="#EA4335"
                                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                                />
                              </svg>
                            </div>
                          </div>
                        </div>

                        <div className="relative z-10">
                          <div className="text-sm font-bold text-white group-hover:text-sky-100 transition-colors">
                            Redirects Only to Google
                          </div>
                          <div className="text-[11px] text-sky-100/70 mt-0.5">
                            Every web search opens trusted Google results directly
                          </div>
                        </div>

                        {/* Live Shimmering Google URL Strip */}
                        <div className="relative z-10 overflow-hidden flex items-center justify-center px-3 py-1.5 rounded-xl bg-black/45 border border-sky-400/25 backdrop-blur-md text-[10px] font-mono">
                          <div className="guardrail-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-sky-300/20 to-transparent" />
                          <span className="relative text-sky-300 inline-flex items-center gap-1.5">
                            <Lock className="w-2.5 h-2.5 text-emerald-400" />
                            https://google.com
                          </span>
                        </div>
                      </button>

                      {/* Right Card: Interactive Zero-Risk Cyber Vault & Clean Protection */}
                      <button
                        type="button"
                        onClick={() => setShieldClicks((c) => c + 1)}
                        className="group relative w-full text-left rounded-2xl bg-gradient-to-br from-[#06362e] via-[#072026] to-[#040b15] border border-emerald-400/35 hover:border-emerald-300/75 p-5 flex flex-col justify-between gap-4 overflow-hidden shadow-[inset_0_0_40px_rgba(16,185,129,0.14)] hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(16,185,129,0.24)] active:scale-[0.985] transition-all duration-300 cursor-pointer"
                      >
                        {/* Ambient Emerald & Cyan Cyber Vault Auras */}
                        <div className="pointer-events-none absolute -top-10 -left-8 w-36 h-36 rounded-full bg-emerald-400/18 blur-3xl group-hover:bg-emerald-400/28 transition-colors" />
                        <div className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-cyan-400/18 blur-3xl group-hover:bg-cyan-400/28 transition-colors" />

                        {/* Interactive Click Firewall Pulse */}
                        {shieldClicks > 0 && (
                          <span
                            key={shieldClicks}
                            className="trust-ripple-click pointer-events-none absolute top-8 left-8 w-11 h-11 rounded-full border-2 border-emerald-300/85"
                          />
                        )}

                        {/* Twinkling Clean Protection Particles */}
                        <span
                          className="bedtime-star pointer-events-none absolute top-4 right-24 w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]"
                          style={{ animationDelay: '0.2s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute top-12 right-10 w-1 h-1 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9]"
                          style={{ animationDelay: '1s' }}
                        />
                        <span
                          className="bedtime-star pointer-events-none absolute bottom-14 right-12 w-1 h-1 rounded-full bg-teal-200 shadow-[0_0_6px_#99f6e4]"
                          style={{ animationDelay: '1.6s' }}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          {/* Animated Sonar Radar + Orbiting Firewall Ring + Floating Shield + Drifting Glyphs */}
                          <div className="relative flex items-center gap-2">
                            <div className="relative w-12 h-12 flex items-center justify-center">
                              <span className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-emerald-400/55" />
                              <span
                                className="guardrail-sonar pointer-events-none absolute inset-0 rounded-full border border-cyan-300/45"
                                style={{ animationDelay: '1.3s' }}
                              />
                              <svg
                                className="guardrail-orbit pointer-events-none absolute -inset-1.5 w-[60px] h-[60px]"
                                viewBox="0 0 60 60"
                                fill="none"
                              >
                                <circle
                                  cx="30"
                                  cy="30"
                                  r="27"
                                  stroke="rgba(52, 211, 153, 0.5)"
                                  strokeWidth="1.2"
                                  strokeDasharray="5 6"
                                />
                                <circle cx="30" cy="3" r="2.2" fill="#6ee7b7" />
                                <circle cx="30" cy="57" r="1.8" fill="#22d3ee" />
                              </svg>

                              <div className="relative w-12 h-12 rounded-2xl bg-emerald-950/85 border border-emerald-300/40 flex items-center justify-center shadow-[0_0_24px_rgba(16,185,129,0.32)] group-hover:scale-110 transition-transform duration-300">
                                <svg
                                  className="card-float w-6 h-6 drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                                  viewBox="0 0 28 28"
                                  fill="none"
                                >
                                  <defs>
                                    <linearGradient
                                      id="trustVaultShieldGrad"
                                      x1="4"
                                      y1="2"
                                      x2="24"
                                      y2="26"
                                      gradientUnits="userSpaceOnUse"
                                    >
                                      <stop offset="0%" stopColor="#6ee7b7" />
                                      <stop offset="55%" stopColor="#10b981" />
                                      <stop offset="100%" stopColor="#22d3ee" />
                                    </linearGradient>
                                  </defs>
                                  <path
                                    d="M14 2.5L4.5 6.5v6.8c0 6.1 4.05 11.78 9.5 13.2 5.45-1.42 9.5-7.1 9.5-13.2V6.5L14 2.5Z"
                                    fill="url(#trustVaultShieldGrad)"
                                    fillOpacity="0.24"
                                    stroke="url(#trustVaultShieldGrad)"
                                    strokeWidth="1.8"
                                  />
                                  <path
                                    d="M10.2 14.3l2.6 2.6 5.2-5.4"
                                    stroke="#a7f3d0"
                                    strokeWidth="2.1"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </div>
                            </div>

                            {/* Drifting Clean-Shield Micro Glyphs */}
                            <div className="relative h-8 w-7 pointer-events-none select-none font-mono font-bold">
                              <span
                                className="bedtime-zzz absolute left-0 bottom-0 text-[9px] text-emerald-200/90"
                                style={{ animationDelay: '0.1s' }}
                              >
                                0%
                              </span>
                              <span
                                className="bedtime-zzz absolute left-2.5 bottom-2 text-[9px] text-cyan-200/90"
                                style={{ animationDelay: '1.05s' }}
                              >
                                ✓
                              </span>
                              <span
                                className="bedtime-zzz absolute left-4 bottom-3.5 text-[9px] text-teal-200/90"
                                style={{ animationDelay: '1.95s' }}
                              >
                                ✦
                              </span>
                            </div>
                          </div>

                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-300/35 inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
                            {shieldState.badge}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <div className="text-sm font-bold text-white group-hover:text-emerald-100 transition-colors">
                            No Virus • No Data Risk
                          </div>
                          <div className="text-[11px] text-emerald-100/70 mt-0.5">{shieldState.subtitle}</div>
                        </div>

                        {/* Minimal Live Shimmering Clean-Integrity Pulse Wave */}
                        <div className="relative z-10 flex items-center gap-2 pt-0.5">
                          <div className="relative flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div className="relative h-full w-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 overflow-hidden">
                              <div className="guardrail-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                            </div>
                          </div>
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse flex-shrink-0" />
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Creative Interactive Trust & Comfort Visual Cards */}
      <div className="relative z-10 mt-10 pt-8 border-t border-white/15 space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          {/* Card 1: Official Google-Only Redirect */}
          <button
            type="button"
            onClick={() => setActiveIdx(3)}
            className="group relative text-left rounded-2xl p-4 bg-gradient-to-br from-blue-500/15 via-white/[0.04] to-transparent border border-blue-400/25 hover:border-blue-300/60 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(59,130,246,0.22)] transition-all duration-300 overflow-hidden cursor-pointer flex items-center gap-3.5"
          >
            <div className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full bg-blue-400/20 blur-2xl group-hover:bg-blue-400/35 transition-colors" />
            <div className="relative w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#1c103b] animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white group-hover:text-sky-200 transition-colors">
                Official Google Only
              </div>
              <div className="text-[11px] text-purple-100/75 truncate">
                Verified direct redirects every time
              </div>
            </div>
          </button>

          {/* Card 2: Zero Virus & Data Corruption Risk */}
          <button
            type="button"
            onClick={() => setActiveIdx(3)}
            className="group relative text-left rounded-2xl p-4 bg-gradient-to-br from-emerald-500/15 via-white/[0.04] to-transparent border border-emerald-400/25 hover:border-emerald-300/60 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(16,185,129,0.22)] transition-all duration-300 overflow-hidden cursor-pointer flex items-center gap-3.5"
          >
            <div className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full bg-emerald-400/20 blur-2xl group-hover:bg-emerald-400/35 transition-colors" />
            <div className="relative w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white group-hover:text-emerald-200 transition-colors">
                Zero Virus or Data Risk
              </div>
              <div className="text-[11px] text-purple-100/75 truncate">
                No downloads, popups, or corruption
              </div>
            </div>
          </button>

          {/* Card 3: Friendly & Comfort-First Browsing */}
          <button
            type="button"
            onClick={onLaunchApp}
            className="group relative text-left rounded-2xl p-4 bg-gradient-to-br from-amber-500/15 via-white/[0.04] to-transparent border border-amber-400/25 hover:border-amber-300/60 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(245,158,11,0.22)] transition-all duration-300 overflow-hidden cursor-pointer flex items-center gap-3.5"
          >
            <div className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full bg-amber-400/20 blur-2xl group-hover:bg-amber-400/35 transition-colors" />
            <div className="relative w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-400/35 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white group-hover:text-amber-200 transition-colors">
                Friendly &amp; Stress-Free
              </div>
              <div className="text-[11px] text-purple-100/75 truncate">
                100% browser-safe, fast &amp; welcoming
              </div>
            </div>
          </button>
        </div>

        {/* Centered Glowing Interactive CTA Button */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={onLaunchApp}
            className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-white text-[#1e0e42] font-extrabold text-sm sm:text-base shadow-[0_0_35px_rgba(56,189,248,0.45)] hover:shadow-[0_0_50px_rgba(56,189,248,0.65)] hover:scale-[1.04] active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-indigo-700" />
            <span>Start Searching Safely with velloX</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
