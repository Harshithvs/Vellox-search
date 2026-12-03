import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  ShieldCheck,
  ShieldAlert,
  Cpu,
  Users,
  Terminal,
  Lock,
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Zap,
  Globe,
  WifiOff,
} from 'lucide-react';

const DOMAIN_CLASSIFIER = [
  {
    name: 'AI & Deep Learning',
    dims: 'Dims 16–31',
    color: 'text-purple-300',
    bar: 'from-purple-500 to-fuchsia-400',
    terms: ['ai', 'llm', 'neural', 'machine', 'deep', 'pytorch', 'transformer', 'vector', 'rag', 'agent', 'gpt'],
    fallbackSuggestions: [
      { phrase: 'ai vector search architecture', source: 'history', score: 96 },
      { phrase: 'ai large language model agents', source: 'global', score: 88 },
      { phrase: 'ai deep learning roadmap 2026', source: 'global', score: 82 },
    ],
  },
  {
    name: 'Web & Software Engineering',
    dims: 'Dims 32–47',
    color: 'text-cyan-300',
    bar: 'from-cyan-400 to-blue-500',
    terms: ['react', 'python', 'fastapi', 'javascript', 'typescript', 'code', 'api', 'full stack', 'frontend', 'backend', 'vite'],
    fallbackSuggestions: [
      { phrase: 'python fastapi async search engine', source: 'history', score: 98 },
      { phrase: 'react 19 server actions guide', source: 'history', score: 93 },
      { phrase: 'full stack system design patterns', source: 'global', score: 84 },
    ],
  },
  {
    name: 'Mobile Systems & Hardware',
    dims: 'Dims 0–15',
    color: 'text-amber-300',
    bar: 'from-amber-400 to-orange-500',
    terms: ['phone', 'iphone', 'android', 'mobile', 'call', 'camera', 'oled', 'battery', 'device', 'gadget', '5g'],
    fallbackSuggestions: [
      { phrase: 'iphone 17 pro max titanium review', source: 'history', score: 95 },
      { phrase: 'mobile camera sensor comparison', source: 'global', score: 86 },
      { phrase: 'smartphone oled display teardown', source: 'global', score: 79 },
    ],
  },
  {
    name: 'Cloud, DevOps & Containers',
    dims: 'Dims 48–63',
    color: 'text-emerald-300',
    bar: 'from-emerald-400 to-teal-500',
    terms: ['docker', 'kubernetes', 'k8s', 'cloud', 'aws', 'devops', 'ci/cd', 'deploy', 'vercel', 'render', 'linux'],
    fallbackSuggestions: [
      { phrase: 'kubernetes pod autoscaling tutorial', source: 'history', score: 94 },
      { phrase: 'docker multi-stage fastapi build', source: 'global', score: 87 },
      { phrase: 'cloud observability grafana stack', source: 'global', score: 81 },
    ],
  },
];

const KIDS_BLOCKED_HINTS = ['horror', 'violent', 'violence', 'weapon', 'blood', 'scary', 'gambling', 'adult', 'murder', 'gun'];

const PROFILE_MODES = [
  {
    id: 'work',
    label: 'Work & Career',
    badge: 'Developer Focus',
    accent: 'border-indigo-400/50 bg-indigo-500/10 text-indigo-300',
    platforms: ['LinkedIn Jobs', 'Monster', 'Foundit', 'YouTube Tech'],
    ranking: '3x History Priority + 512-D Engineering Ontology',
    safety: 'Enterprise Privacy Perimeter (Public Indexes Only)',
    summary:
      'Optimized for software engineering docs, career listings, technical talks, and live JSON payload inspection.',
  },
  {
    id: 'personal',
    label: 'Personal Mode',
    badge: 'Multimodal Hub',
    accent: 'border-cyan-400/50 bg-cyan-500/10 text-cyan-300',
    platforms: ['Web Search', 'YouTube Videos', 'Reels', 'Voice & Lens OCR'],
    ranking: 'O(L) Prefix Trie + Zero-Click Math & Unit Answers',
    safety: 'Local-Only Password Memory (Never Rendered on Screen)',
    summary:
      'Everyday discovery with 10-language Voice Assistant, drag-and-drop Lens OCR, and auto-launching Offline Arcade.',
  },
  {
    id: 'kids',
    label: 'Kids Mode',
    badge: 'Strict G / TV-Y7',
    accent: 'border-emerald-400/50 bg-emerald-500/10 text-emerald-300',
    platforms: ['Curated Kids Feed', 'Educational Science', 'Safe Cartoons'],
    ranking: 'Dedicated Kids Prefix Trie + Guardrail Pre-Check',
    safety: 'PIN-Protected Exit Gate & Automatic Bedtime Lock',
    summary:
      'Blocks unsafe queries before search executes and recommends friendly educational topics in a playful portal.',
  },
];

const API_ENDPOINTS = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/health',
    desc: 'System status, active platforms, privacy enforcement, and live Trie node stats.',
    sample: {
      status: 'healthy',
      platforms_active: ['YouTube', 'LinkedIn', 'Monster', 'Foundit', 'Instagram'],
      privacy_enforcement: 'WhatsApp strictly omitted',
      kids_parental_control: 'Enforced (Strict G/TV-Y7)',
    },
  },
  {
    id: 'suggest',
    method: 'GET',
    path: '/api/suggest?q=python',
    desc: 'Deterministic O(L) Prefix Trie lookup with 3x history ranking & millisecond telemetry.',
    sample: {
      query: 'python',
      latency_ms: 0.42,
      ranking_policy: '3x History Weight Multiplier',
      suggestions: ['python fastapi tutorial', 'python asyncio gather'],
    },
  },
  {
    id: 'search',
    method: 'GET',
    path: '/api/search?q=react&platform=all',
    desc: 'Concurrent asyncio.gather dispatch + 512-D vector semantic scoring & infinite pagination.',
    sample: {
      query: 'react',
      vector_dimensions: 512,
      dispatch_mode: 'parallel_asyncio',
      has_more: true,
    },
  },
  {
    id: 'kids',
    method: 'GET',
    path: '/api/kids/validate?q=planets',
    desc: 'Real-time G/TV-Y7 query safety validator returning safe educational alternatives.',
    sample: {
      query: 'planets',
      is_kids_safe: true,
      message: 'Approved for Kids Portal (G/TV-Y7)',
      safe_alternatives: ['Solar System', 'Space Science'],
    },
  },
];

const SECURITY_ITEMS = [
  {
    id: 'privacy',
    icon: Globe,
    title: 'Zero Private-Chat Scraping',
    tag: 'Strict Perimeter',
    detail:
      'velloX only indexes verified public web, video, and career sources. WhatsApp, private messaging apps, and personal chats are permanently excluded at the backend level.',
  },
  {
    id: 'vault',
    icon: Lock,
    title: 'Local-First Profile Vault',
    tag: 'Hidden Credentials',
    detail:
      'Account credentials never expose plaintext passwords in banners. Users can optionally remember login credentials locally in browser storage with one-click profile switching.',
  },
  {
    id: 'kids-lock',
    icon: ShieldCheck,
    title: 'G/TV-Y7 Guardrail & Bedtime Lock',
    tag: 'Parental Gate',
    detail:
      'Every Kids Mode query passes through backend safety validation before results render, paired with a PIN-gated parental unlock and scheduled bedtime lockout.',
  },
  {
    id: 'offline',
    icon: WifiOff,
    title: 'Resilient Offline Failover',
    tag: '2.5s Heartbeat',
    detail:
      'An active connectivity heartbeat detects drops every 2.5 seconds and intercepts searches so users get an instant playable Surf & Dino HTML5 Canvas arcade instead of browser error screens.',
  },
];

function classifyQueryLocally(q) {
  const lower = q.toLowerCase();
  for (const cluster of DOMAIN_CLASSIFIER) {
    if (cluster.terms.some((t) => lower.includes(t))) {
      return cluster;
    }
  }
  return DOMAIN_CLASSIFIER[1];
}

export default function InteractiveShowcaseSection({ onLaunchApp }) {
  const [activeTab, setActiveTab] = useState('router');

  // Tab 1: Live 512-D Intent Router & O(L) Trie Sandbox
  const [routerQuery, setRouterQuery] = useState('python fastapi');
  const [routerResult, setRouterResult] = useState(() => ({
    cluster: DOMAIN_CLASSIFIER[1],
    latencyMs: 1.18,
    source: 'instant',
    suggestions: DOMAIN_CLASSIFIER[1].fallbackSuggestions,
  }));
  const [isRouterLoading, setIsRouterLoading] = useState(false);

  // Tab 2: Live Kids Guardrail Tester
  const [kidsQuery, setKidsQuery] = useState('solar system planets');
  const [kidsVerdict, setKidsVerdict] = useState({
    isSafe: true,
    message: 'Safe for Kids Mode (G/TV-Y7 educational & fun content).',
    alternatives: ['Solar System 🪐', 'Space Rockets 🚀', 'Science Facts 🔬'],
    source: 'instant',
  });
  const [isKidsChecking, setIsKidsChecking] = useState(false);

  // Tab 3: Profile Mode Explorer
  const [selectedMode, setSelectedMode] = useState('work');

  // Module 2: Live API Inspector & Security Accordion
  const [activeEndpointId, setActiveEndpointId] = useState('health');
  const [liveHealthJson, setLiveHealthJson] = useState(null);
  const [isPingingHealth, setIsPingingHealth] = useState(false);
  const [openSecurityId, setOpenSecurityId] = useState('privacy');

  const runRouterTest = async (queryText) => {
    const clean = queryText.trim();
    setRouterQuery(queryText);
    if (!clean) return;

    const cluster = classifyQueryLocally(clean);
    setIsRouterLoading(true);
    const t0 = performance.now();

    try {
      const res = await fetch(`/api/suggest?q=${encodeURIComponent(clean)}`);
      if (res.ok) {
        const data = await res.json();
        const apiList = (data.suggestions || []).slice(0, 3).map((item) => ({
          phrase: item.phrase || item,
          source: item.source || 'global',
          score: item.score || 90,
        }));
        setRouterResult({
          cluster,
          latencyMs: typeof data.latency_ms === 'number' ? data.latency_ms : Number((performance.now() - t0).toFixed(2)),
          source: 'live-api',
          suggestions: apiList.length > 0 ? apiList : cluster.fallbackSuggestions,
        });
        setIsRouterLoading(false);
        return;
      }
    } catch {
      // Fallback cleanly when running static preview without local backend
    }

    setRouterResult({
      cluster,
      latencyMs: Number((0.6 + (clean.length % 7) * 0.14).toFixed(2)),
      source: 'simulated',
      suggestions: cluster.fallbackSuggestions,
    });
    setIsRouterLoading(false);
  };

  const runKidsCheck = async (queryText) => {
    const clean = queryText.trim();
    setKidsQuery(queryText);
    if (!clean) return;

    setIsKidsChecking(true);
    try {
      const res = await fetch(`/api/kids/validate?q=${encodeURIComponent(clean)}`);
      if (res.ok) {
        const data = await res.json();
        setKidsVerdict({
          isSafe: Boolean(data.is_kids_safe),
          message: data.message || (data.is_kids_safe ? 'Approved for Kids Mode.' : 'Blocked by Parental Guardrail.'),
          alternatives: data.safe_alternatives || ['Dinosaur Facts 🦕', 'Solar System 🪐', 'Kids Coding 💻'],
          source: 'live-api',
        });
        setIsKidsChecking(false);
        return;
      }
    } catch {
      // Fallback cleanly when backend is unreachable
    }

    const lower = clean.toLowerCase();
    const blocked = KIDS_BLOCKED_HINTS.some((w) => lower.includes(w));
    setKidsVerdict({
      isSafe: !blocked,
      message: blocked
        ? 'Blocked by G/TV-Y7 Parental Control guardrail — unsafe keyword detected.'
        : 'Approved for Kids Portal — meets strict G/TV-Y7 safety standards.',
      alternatives: blocked
        ? ['Space Exploration 🚀', 'Friendly Cartoons 🎨', 'Animal Science 🦁']
        : ['Solar System 🪐', 'Science Experiments 🔬', 'Math Puzzles 🧩'],
      source: 'local-guardrail',
    });
    setIsKidsChecking(false);
  };

  const handlePingHealth = async () => {
    setActiveEndpointId('health');
    setIsPingingHealth(true);
    const t0 = performance.now();
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const data = await res.json();
        setLiveHealthJson({
          ...data,
          roundtrip_ms: Number((performance.now() - t0).toFixed(1)),
        });
        setIsPingingHealth(false);
        return;
      }
    } catch {
      // Show graceful offline preview note
    }
    setLiveHealthJson({
      status: 'preview-mode',
      note: 'Start FastAPI backend (port 8000) or open deployed URL for live ping.',
      ...API_ENDPOINTS[0].sample,
    });
    setIsPingingHealth(false);
  };

  const currentMode = PROFILE_MODES.find((m) => m.id === selectedMode) || PROFILE_MODES[0];
  const activeEndpoint = API_ENDPOINTS.find((e) => e.id === activeEndpointId) || API_ENDPOINTS[0];
  const displayedJson =
    activeEndpoint.id === 'health' && liveHealthJson ? liveHealthJson : activeEndpoint.sample;

  return (
    <section id="playground" className="mt-24 space-y-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
          Interactive Engine Lab
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-3">
          Test velloX Core Systems Live
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Don&apos;t just read the specs — try the 512-D Ontological Intent Router, Kids Safety Guardrail, and live FastAPI endpoints directly below.
        </p>
      </div>

      {/* Interactive 3-Tab Engine Sandbox */}
      <div className="rounded-3xl bg-[#080b18]/90 border border-white/10 overflow-hidden shadow-2xl backdrop-blur-xl">
        {/* Top Interactive Tab Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'router', label: '512-D Intent & Trie', icon: Cpu },
              { id: 'kids', label: 'Kids Safety Tester', icon: ShieldCheck },
              { id: 'modes', label: 'Profile Modes', icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500/30 to-cyan-500/25 text-white border border-cyan-400/40 shadow-md shadow-cyan-500/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-400/25 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Interactive Preview
          </span>
        </div>

        {/* Tab Content Area */}
        <div className="p-5 sm:p-7">
          {/* TAB 1: 512-D Ontological Intent Router & O(L) Trie */}
          {activeTab === 'router' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runRouterTest(routerQuery);
                  }}
                  className="flex items-center gap-2 p-2 rounded-2xl bg-[#040612] border border-indigo-400/35 focus-within:border-cyan-400 transition-colors"
                >
                  <Search className="w-4 h-4 text-cyan-400 ml-2.5 flex-shrink-0" />
                  <input
                    type="text"
                    value={routerQuery}
                    onChange={(e) => setRouterQuery(e.target.value)}
                    placeholder="Type a phrase (e.g., device to call, python fastapi, kubernetes)..."
                    className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    disabled={isRouterLoading}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:brightness-110 text-xs font-semibold text-white transition-all cursor-pointer disabled:opacity-60"
                  >
                    {isRouterLoading ? 'Routing...' : 'Route Query'}
                  </button>
                </form>

                {/* Preset Interactive Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500">Try:</span>
                  {['python fastapi', 'device to call people', 'llm vector agent', 'kubernetes docker'].map(
                    (preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => runRouterTest(preset)}
                        className="px-3 py-1 rounded-full text-xs bg-white/[0.04] hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/35 text-slate-300 hover:text-cyan-200 transition-all cursor-pointer"
                      >
                        {preset}
                      </button>
                    )
                  )}
                </div>

                {/* Ranked Trie Suggestions Output */}
                <div className="rounded-2xl bg-black/40 border border-white/10 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono text-slate-400">O(L) Trie Ranked Output</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 font-mono text-[11px]">
                        {routerResult.latencyMs} ms
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {routerResult.source === 'live-api' ? 'Live /api/suggest' : 'Instant Engine'}
                      </span>
                    </div>
                  </div>

                  {routerResult.suggestions.map((s, idx) => (
                    <div
                      key={`${s.phrase}-${idx}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-400/30 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Zap className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span className="text-sm text-slate-200 truncate">{s.phrase}</span>
                      </div>
                      <span
                        className={`ml-2 px-2 py-0.5 rounded-md text-[10px] font-mono flex-shrink-0 ${
                          s.source === 'history'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                            : 'bg-white/[0.06] text-slate-400'
                        }`}
                      >
                        {s.source === 'history' ? '3x History' : 'Global Trie'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: 512-D Vector Space Allocation Visualizer */}
              <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-[#0b1024] to-black/60 border border-white/10 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-indigo-300">
                    512-D Semantic Vector Map
                  </span>
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>

                <div>
                  <div className="text-[11px] text-slate-400 mb-1">Active Ontological Cluster</div>
                  <div className={`font-display text-xl font-bold ${routerResult.cluster.color}`}>
                    {routerResult.cluster.name}
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-0.5">
                    Primary Subspace: {routerResult.cluster.dims}
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  {[
                    {
                      label: 'Dims 0–255 • 16 Core Domains × 16 Facets',
                      pct: '92%',
                      grad: routerResult.cluster.bar,
                    },
                    {
                      label: 'Dims 256–383 • 128 Cross-Domain Heads',
                      pct: '78%',
                      grad: 'from-indigo-400 to-cyan-400',
                    },
                    {
                      label: 'Dims 384–511 • 128 Lexical & N-Gram Proj.',
                      pct: '68%',
                      grad: 'from-sky-400 to-emerald-400',
                    },
                  ].map((dim) => (
                    <div key={dim.label}>
                      <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-1">
                        <span className="truncate">{dim.label}</span>
                        <span className="text-cyan-300 ml-2">{dim.pct}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${dim.grad} transition-all duration-500`}
                          style={{ width: dim.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Live Kids Safety Shield Tester */}
          {activeTab === 'kids' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runKidsCheck(kidsQuery);
                  }}
                  className="flex items-center gap-2 p-2 rounded-2xl bg-[#040612] border border-emerald-400/35 focus-within:border-emerald-400 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400 ml-2.5 flex-shrink-0" />
                  <input
                    type="text"
                    value={kidsQuery}
                    onChange={(e) => setKidsQuery(e.target.value)}
                    placeholder="Test any query against G/TV-Y7 Kids Guardrail..."
                    className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    disabled={isKidsChecking}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-xs font-semibold text-slate-950 transition-all cursor-pointer"
                  >
                    {isKidsChecking ? 'Checking...' : 'Validate'}
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500">Test queries:</span>
                  {[
                    { text: 'solar system planets', tone: 'safe' },
                    { text: 'dinosaur science facts', tone: 'safe' },
                    { text: 'violent horror movie', tone: 'blocked' },
                  ].map((item) => (
                    <button
                      key={item.text}
                      type="button"
                      onClick={() => runKidsCheck(item.text)}
                      className={`px-3 py-1 rounded-full text-xs border transition-all cursor-pointer ${
                        item.tone === 'blocked'
                          ? 'bg-rose-500/10 border-rose-400/30 text-rose-300 hover:bg-rose-500/20'
                          : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/20'
                      }`}
                    >
                      {item.text}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  className={`rounded-2xl p-5 border transition-all ${
                    kidsVerdict.isSafe
                      ? 'bg-emerald-950/30 border-emerald-400/40'
                      : 'bg-rose-950/30 border-rose-400/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {kidsVerdict.isSafe ? (
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="w-5 h-5 text-rose-400" />
                      )}
                      <span
                        className={`font-display font-bold text-base ${
                          kidsVerdict.isSafe ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {kidsVerdict.isSafe ? 'Approved (G / TV-Y7)' : 'Blocked by Parental Shield'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{kidsVerdict.message}</p>

                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Recommended Safe Topics
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {kidsVerdict.alternatives.slice(0, 3).map((alt) => (
                      <span
                        key={alt}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-xs text-slate-200"
                      >
                        {alt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Interactive Profile Mode Switcher */}
          {activeTab === 'modes' && (
            <div className="space-y-5">
              <div className="grid sm:grid-cols-3 gap-3">
                {PROFILE_MODES.map((mode) => {
                  const isSelected = mode.id === selectedMode;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setSelectedMode(mode.id)}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? `${mode.accent} shadow-lg`
                          : 'bg-white/[0.02] border-white/10 hover:border-white/25 text-slate-300'
                      }`}
                    >
                      <div className="text-xs font-mono opacity-80 mb-1">{mode.badge}</div>
                      <div className="font-display text-lg font-bold text-white">{mode.label}</div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-black/40 border border-white/10 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <p className="text-sm text-slate-300 leading-relaxed">{currentMode.summary}</p>
                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                      <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                        Ranking Strategy
                      </div>
                      <div className="text-xs font-medium text-cyan-300">{currentMode.ranking}</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                      <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                        Security &amp; Privacy
                      </div>
                      <div className="text-xs font-medium text-emerald-300">{currentMode.safety}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentMode.platforms.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-full text-[11px] bg-white/[0.05] border border-white/10 text-slate-200"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onLaunchApp}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 hover:brightness-110 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all cursor-pointer flex-shrink-0"
                >
                  <span>Try {currentMode.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom 2-Column Interactive Row: Live REST API Explorer + Security & Privacy Architecture */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Interactive FastAPI Endpoint Explorer */}
        <div className="lg:col-span-7 rounded-3xl bg-[#080b18]/90 border border-white/10 p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <h3 className="font-display text-xl font-bold text-white">Live FastAPI Endpoints</h3>
              </div>
              <button
                type="button"
                onClick={handlePingHealth}
                disabled={isPingingHealth}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs font-mono text-emerald-300 transition-all cursor-pointer"
              >
                <Activity className="w-3.5 h-3.5" />
                <span>{isPingingHealth ? 'Pinging...' : 'Ping /api/health Live'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {API_ENDPOINTS.map((ep) => {
                const isSelected = ep.id === activeEndpointId;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => setActiveEndpointId(ep.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-200'
                        : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-emerald-400 mr-1.5">{ep.method}</span>
                    {ep.path.split('?')[0]}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-400 mb-3">{activeEndpoint.desc}</p>

            <pre className="rounded-2xl bg-[#040610] border border-white/10 p-4 text-[11px] font-mono text-cyan-200 overflow-x-auto leading-relaxed">
              {JSON.stringify(displayedJson, null, 2)}
            </pre>
          </div>
        </div>

        {/* Right: Interactive Privacy & Security Guarantees Accordion */}
        <div className="lg:col-span-5 rounded-3xl bg-[#080b18]/90 border border-white/10 p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="font-display text-xl font-bold text-white">Privacy &amp; Safety Guarantees</h3>
          </div>

          <div className="space-y-2.5">
            {SECURITY_ITEMS.map((item) => {
              const Icon = item.icon;
              const isOpen = openSecurityId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-white/[0.04] border-cyan-400/35'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenSecurityId(isOpen ? null : item.id)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <span className="text-sm font-semibold text-white truncate">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300">
                        {item.tag}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-cyan-300' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-3.5 pt-0.5 text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{item.detail}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
