import React, { useState, useRef, useEffect } from 'react';
import Lenis from 'lenis';
import {
  Zap,
  ShieldCheck,
  Mic,
  ArrowRight,
  Cpu,
  Layers,
  Globe,
  Lock,
  Gamepad2,
  Play,
  Terminal,
  PieChart,
  AudioLines,
  Wifi,
  ExternalLink,
  Code2,
} from 'lucide-react';
import WhatsNewSection from './WhatsNewSection';
import ReimagineSection from './ReimagineSection';

export default function LandingPage({ onLaunchApp }) {
  const videoRef = useRef(null);
  const [showVelloxIntro, setShowVelloxIntro] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [brandMagnet, setBrandMagnet] = useState({ x: 0, y: 0, rot: 0 });
  const [brandPopKey, setBrandPopKey] = useState(0);

  // Butter-smooth weighted inertia scrolling (Lenis) scoped strictly to LandingPage
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smoothly glide internal anchor links (#features, #architecture, #stack)
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, {
          offset: -72,
          duration: 1.35,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Seamless loop:
  // 1) 0s - 3.6s: Custom glowing velloX symbol & name card (replaces YouMotion + crown)
  // 2) 3.6s+: Real video from 4.05s to 16.15s (before youmotion.com outro), then back to velloX card
  useEffect(() => {
    if (!showVelloxIntro) {
      const vid = videoRef.current;
      if (vid) {
        vid.currentTime = 4.05;
        vid.play().catch(() => {});
      }
      return;
    }

    const timer = setTimeout(() => {
      setShowVelloxIntro(false);
    }, 3600);
    return () => clearTimeout(timer);
  }, [showVelloxIntro]);

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || showVelloxIntro) return;
    if (vid.currentTime >= 16.15) {
      vid.pause();
      setShowVelloxIntro(true);
    }
  };

  const handlePhoneMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePhoneMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handleBrandMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setBrandMagnet({
      x: dx * 8,
      y: dy * 5,
      rot: dx * 3.5,
    });
  };

  const handleBrandMouseLeave = () => {
    setBrandMagnet({ x: 0, y: 0, rot: 0 });
  };

  const handleBrandClick = () => {
    setBrandPopKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const VELLOX_LETTERS = [
    { ch: 'v', color: '#38bdf8', glow: 'rgba(56,189,248,0.65)', delay: '0s' },
    { ch: 'e', color: '#fb7185', glow: 'rgba(251,113,133,0.65)', delay: '0.12s' },
    { ch: 'l', color: '#facc15', glow: 'rgba(250,204,21,0.65)', delay: '0.24s' },
    { ch: 'l', color: '#818cf8', glow: 'rgba(129,140,248,0.65)', delay: '0.36s' },
    { ch: 'o', color: '#34d399', glow: 'rgba(52,211,153,0.65)', delay: '0.48s' },
    { ch: 'X', color: '#fb923c', glow: 'rgba(251,146,60,0.75)', delay: '0.6s', big: true },
  ];

  return (
    <div className="min-h-screen bg-[#040612] text-slate-100 relative overflow-x-clip selection:bg-indigo-500 selection:text-white">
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

      {/* Top Glass Navbar: Spinning Holographic Emblem on Left, Centered Gen-Z Kinetic velloX Wordmark */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040612]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 grid grid-cols-3 items-center">
          {/* Left: Spinning Neon Holographic vX Emblem (Same Design & Animations) */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={handleBrandClick}
              className="group relative inline-flex items-center justify-center p-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/45 shadow-[0_0_28px_rgba(99,102,241,0.2)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all duration-300 cursor-pointer select-none"
              title="velloX"
            >
              <div className="relative flex-shrink-0">
                <div
                  className="genz-halo-spin absolute -inset-1 rounded-full opacity-85 group-hover:opacity-100 blur-[2px]"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #38bdf8, #a855f7, #fb7185, #facc15, #34d399, #38bdf8)',
                  }}
                />
                <img
                  src="/vellox-logo.png"
                  alt="velloX"
                  className="relative w-11 h-11 rounded-full object-cover ring-2 ring-[#040612] group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </button>
          </div>

          {/* Center: Gen-Z Kinetic Interactive velloX Wordmark */}
          <div className="flex justify-center">
            <button
              type="button"
              key={brandPopKey}
              onClick={handleBrandClick}
              onMouseMove={handleBrandMouseMove}
              onMouseLeave={handleBrandMouseLeave}
              style={{
                transform: `translate3d(${brandMagnet.x}px, ${brandMagnet.y}px, 0) rotate(${brandMagnet.rot}deg)`,
                transition:
                  brandMagnet.x === 0 && brandMagnet.y === 0
                    ? 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : 'transform 0.08s ease-out',
              }}
              className={`group relative inline-flex items-center px-6 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/45 shadow-[0_0_30px_rgba(99,102,241,0.18)] hover:shadow-[0_0_45px_rgba(34,211,238,0.35)] cursor-pointer select-none ${
                brandPopKey > 0 ? 'genz-click-pop' : ''
              }`}
              title="velloX"
            >
              {/* Per-Letter Bouncing Neon Gen-Z Wordmark */}
              <span className="font-display font-black text-3xl sm:text-4xl tracking-tight leading-none flex items-baseline">
                {VELLOX_LETTERS.map((item, idx) => (
                  <span
                    key={`${item.ch}-${idx}`}
                    className={`genz-letter ${item.big ? 'text-[1.12em] ml-[1px]' : ''}`}
                    style={{
                      color: item.color,
                      animationDelay: item.delay,
                      textShadow: `0 0 18px ${item.glow}`,
                    }}
                  >
                    {item.ch}
                  </span>
                ))}
              </span>
            </button>
          </div>

          {/* Right Navigation Links */}
          <nav className="hidden md:flex items-center justify-end gap-7 text-sm text-slate-300">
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
        </div>
      </header>

      {/* Hero Section: SaaS Opener Looped */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Kinetic SaaS Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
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
              <a
                href="#features"
                title="512-D Ontological Intent Router"
                className="hidden md:flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#090b16]/95 border border-amber-400/70 text-[13px] font-semibold text-white whitespace-nowrap shadow-lg shadow-amber-500/25 transition-all duration-300 absolute -left-28 top-24 z-30 backdrop-blur-xl hover:scale-105 saas-pill-bob-1"
              >
                <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>512-D Intent Router</span>
              </a>

              {/* Floating Edge Pill 2: Upper-Right (Purple Glow) */}
              <a
                href="#architecture"
                className="hidden md:flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#090b16]/95 border border-purple-400/70 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-purple-500/25 transition-all duration-300 absolute -right-24 top-40 z-30 backdrop-blur-xl hover:scale-105 saas-pill-bob-2"
              >
                <PieChart className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span>Federated</span>
              </a>

              {/* Floating Edge Pill 3: Lower-Left (Cyan Glow) */}
              <a
                href="#features"
                className="hidden md:flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#090b16]/95 border border-cyan-400/70 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-cyan-500/25 transition-all duration-300 absolute -left-28 bottom-40 z-30 backdrop-blur-xl hover:scale-105 saas-pill-bob-3"
              >
                <AudioLines className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Voice &amp; Lens</span>
              </a>

              {/* Floating Edge Pill 4: Bottom-Right (Pink Glow) */}
              <a
                href="#features"
                className="hidden md:flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#090b16]/95 border border-pink-400/70 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-pink-500/25 transition-all duration-300 absolute -right-24 bottom-24 z-30 backdrop-blur-xl hover:scale-105 saas-pill-bob-4"
              >
                <ShieldCheck className="w-4 h-4 text-pink-400 flex-shrink-0" />
                <span>Kids Shield</span>
              </a>

              {/* iPhone 17 Pro Max Left Side Hardware Buttons (Action + Volume) */}
              <div className="hidden sm:block absolute -left-[3px] top-28 w-[3px] h-8 rounded-l-sm bg-gradient-to-b from-stone-400 to-stone-600" />
              <div className="hidden sm:block absolute -left-[3px] top-44 w-[3px] h-14 rounded-l-sm bg-gradient-to-b from-stone-400 to-stone-600" />
              <div className="hidden sm:block absolute -left-[3px] top-64 w-[3px] h-14 rounded-l-sm bg-gradient-to-b from-stone-400 to-stone-600" />

              {/* iPhone 17 Pro Max Right Side Power Button */}
              <div className="hidden sm:block absolute -right-[3px] top-48 w-[3px] h-20 rounded-r-sm bg-gradient-to-b from-stone-400 to-stone-600" />

              {/* Brushed Titanium Outer Chassis with Interactive 3D Tilt */}
              <div
                onMouseMove={handlePhoneMouseMove}
                onMouseLeave={handlePhoneMouseLeave}
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.5s ease-out' : 'transform 0.1s ease-out',
                }}
                className="relative rounded-[3.4rem] p-[6px] bg-gradient-to-br from-[#8c857b] via-[#3a3733] to-[#6e685f] shadow-[0_35px_85px_rgba(0,0,0,0.92),0_0_65px_rgba(245,158,11,0.16)]"
              >
                {/* Full-Bleed Edge-to-Edge OLED Screen */}
                <div className="relative rounded-[3.1rem] bg-black ring-1 ring-black min-h-[640px] flex flex-col justify-between overflow-hidden group">
                  {/* Full-Screen Stretched Animation Video (4.05s -> 16.15s, YouMotion frames completely skipped) */}
                  <video
                    ref={videoRef}
                    src="/saas-loop.mp4"
                    muted
                    playsInline
                    preload="auto"
                    onTimeUpdate={handleVideoTimeUpdate}
                    className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-500 ${
                      showVelloxIntro ? 'opacity-0' : 'opacity-100'
                    }`}
                  />

                  {/* Custom velloX Cyber PCB Opener Card (Matches CyberDashboardBackground colors & circuit animation) */}
                  {showVelloxIntro && (
                    <div className="absolute inset-0 z-0 bg-[#050816] flex items-end justify-center px-5 pb-20 overflow-hidden">
                      {/* Ambient Cyber Cyan/Indigo Glow */}
                      <div className="pointer-events-none absolute top-16 -right-10 w-60 h-60 rounded-full bg-cyan-500/15 blur-3xl" />

                      {/* Glowing Deep Midnight Cyber Card Rising Smoothly */}
                      <div className="saas-vellox-card-rise relative w-full h-[380px] rounded-tl-[2.2rem] rounded-tr-2xl rounded-b-3xl overflow-hidden border-t-2 border-l-2 border-cyan-400/75 shadow-[0_0_65px_rgba(34,211,238,0.28),0_0_120px_rgba(99,102,241,0.22)]">
                        {/* Exact Midnight Cyber Navy -> Indigo -> Deep Slate Gradient */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(circle at 15% 18%, rgba(34, 211, 238, 0.24) 0%, rgba(59, 130, 246, 0.16) 26%, rgba(15, 23, 42, 0.94) 65%, #050816 100%)',
                          }}
                        />

                        {/* Animated Cyber PCB Circuit Traces & Pulsing Nodes */}
                        <svg
                          className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
                          viewBox="0 0 360 380"
                          fill="none"
                        >
                          <path
                            d="M 0 95 L 70 95 L 105 130 L 260 130"
                            stroke="rgba(56, 189, 248, 0.35)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M 360 175 L 250 175 L 215 210 L 85 210"
                            stroke="rgba(99, 102, 241, 0.35)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M 40 380 L 40 285 L 90 245 L 290 245"
                            stroke="rgba(56, 189, 248, 0.25)"
                            strokeWidth="1"
                          />
                          <circle cx="260" cy="130" r="3.5" fill="#38bdf8" className="animate-pulse" />
                          <circle cx="85" cy="210" r="3.5" fill="#818cf8" className="animate-pulse" />
                          <circle cx="290" cy="245" r="3" fill="#22d3ee" className="animate-ping" />
                          <circle cx="105" cy="130" r="2" fill="#38bdf8" opacity="0.6" />
                        </svg>

                        {/* velloX Symbol + velloX Name */}
                        <div className="relative z-10 p-7 flex items-center gap-3.5">
                          <img
                            src="/vellox-logo.png"
                            alt="velloX"
                            className="w-11 h-11 rounded-xl object-cover shadow-[0_0_24px_rgba(34,211,238,0.45)] ring-1 ring-cyan-400/50"
                          />
                          <span className="font-display text-3xl font-black tracking-tight text-white drop-shadow-[0_2px_12px_rgba(34,211,238,0.35)]">
                            velloX
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Interactive Specular Glass Reflection Following Cursor */}
                  <div
                    className="pointer-events-none absolute inset-0 z-10 opacity-40 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.14), transparent 55%)`,
                    }}
                  />

                  {/* Top & Bottom Gradient Scrims for Razor-Sharp Overlay Readability */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/85 via-black/40 to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/95 via-black/60 to-transparent z-10" />

                  {/* Top Overlay: iOS Status Bar + Dynamic Island + App Bar */}
                  <div className="relative z-20 px-4 pt-3.5">
                    <div className="flex items-center justify-between px-2 mb-4">
                      <span className="text-xs font-semibold tracking-tight text-white/95 drop-shadow">
                        9:41
                      </span>

                      {/* Dynamic Island Pill */}
                      <div className="w-[106px] h-[25px] rounded-full bg-black border border-white/15 flex items-center justify-end px-2.5 shadow-inner">
                        <span className="w-3 h-3 rounded-full bg-[#0f172a] ring-1 ring-indigo-400/40 flex items-center justify-center">
                          <span className="w-1 h-1 rounded-full bg-indigo-400/80" />
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-white/95 drop-shadow">
                        <Wifi className="w-3.5 h-3.5" />
                        {/* Authentic iOS Battery Icon (~85% white fill, no number) */}
                        <div className="flex items-center gap-[1.5px]" aria-label="Battery">
                          <div className="w-[21px] h-[11px] rounded-[3px] border border-white/55 p-[1.5px] flex items-center">
                            <div className="h-full w-[85%] rounded-[1.5px] bg-white" />
                          </div>
                          <div className="w-[1.5px] h-[4px] rounded-r-full bg-white/55" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Expanded Full-Width Open velloX Button + iOS Home Indicator */}
                  <div className="relative z-20 px-4 pb-3.5 mt-auto">
                    <div className="rounded-2xl bg-black/60 border border-white/15 backdrop-blur-xl p-2 shadow-2xl">
                      <button
                        type="button"
                        onClick={onLaunchApp}
                        className="w-full h-10 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 hover:brightness-110 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
                      >
                        <span>Open velloX</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* iOS Home Indicator */}
                    <div className="mt-3 flex justify-center">
                      <div className="w-32 h-1 rounded-full bg-white/45" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What's New in velloX Carousel Section */}
        <WhatsNewSection onLaunchApp={onLaunchApp} />

        {/* Interactive Reimagine AI Showcase Section */}
        <ReimagineSection onLaunchApp={onLaunchApp} />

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
            <div className="mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-300">
                System Pipeline
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                End-to-End Request Architecture
              </h2>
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

        {/* Developer Links & Creator Credit */}
        <section className="mt-14">
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 px-6 sm:px-8 py-6 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-5">
            {/* Creator Credit */}
            <div className="flex items-center gap-3.5 text-center md:text-left">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500/25 to-cyan-500/25 border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                <Code2 className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">
                  Built by <span className="text-cyan-300">Harshith</span>
                </div>
                <div className="text-xs text-slate-400">
                  Full-Stack Search Engine &amp; Content Intelligence Architecture
                </div>
              </div>
            </div>

            {/* Developer Links: GitHub + Interactive FastAPI /docs */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://github.com/Harshithvs/Vellox-search"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/35 text-xs sm:text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4 fill-current text-slate-200" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub Repository</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
              </a>

              <a
                href={
                  typeof window !== 'undefined' && window.location.port === '5173'
                    ? 'http://127.0.0.1:8000/docs'
                    : '/docs'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/35 hover:border-cyan-300/60 text-xs sm:text-sm font-semibold text-cyan-200 transition-all hover:-translate-y-0.5"
              >
                <Terminal className="w-4 h-4 text-cyan-300" />
                <span>FastAPI /docs</span>
                <span className="px-1.5 py-0.5 rounded-md bg-cyan-400/15 text-[10px] font-mono text-cyan-300">
                  Swagger
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-300/75 group-hover:text-cyan-200 transition-colors" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
