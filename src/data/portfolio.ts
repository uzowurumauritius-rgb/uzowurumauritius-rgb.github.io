export const PROFILE = {
  fullName: 'Chibuzor Moses Uzowuru',
  shortName: 'Chibuzor Uzowuru',
  role: 'Product-Minded Software & AI Systems Engineer',
  email: 'uzowurumauritius@gmail.com',
  githubUrl: 'https://github.com/uzowurumauritius-rgb',
  githubHandle: '@uzowurumauritius-rgb',
  yajayoUrl: 'https://yajayo.com/',
  remotionRepoUrl: 'https://github.com/uzowurumauritius-rgb/remotion-stage',
  logicstageWaitlistUrl: 'https://uzowurumauritius-rgb.github.io/logicstage-waitlist/',
  logicstagePlaylistUrl: 'https://youtube.com/playlist?list=PLYCRpGmAdK6Q&si=_RxhnqDmO38PyUd5',
  year: '2026',
} as const;

export interface HeroCycleState {
  word: string;
  rotation: number;
  highlight: 'all' | 'yajayo' | 'remotion' | 'logicstage';
  note: string;
}

export const HERO_CYCLE_STATES: HeroCycleState[] = [
  {
    word: 'click',
    rotation: -2,
    highlight: 'all',
    note: '',
  },
  {
    word: 'model',
    rotation: 1.5,
    highlight: 'yajayo',
    note: 'Yajayo turns Kenyan Treasury bond yields and household valuations into clear net-worth trajectories.',
  },
  {
    word: 'render',
    rotation: -1.5,
    highlight: 'remotion',
    note: 'Remotion Stage compiles prompts into frame-synced 1080p SVG explainers with neural voiceovers.',
  },
  {
    word: 'build',
    rotation: 1.8,
    highlight: 'logicstage',
    note: 'LogicStage (Work in Progress) brings Flutter, Rust & embedded CEF to offline click-to-polish explainers.',
  },
  {
    word: 'ship',
    rotation: 2,
    highlight: 'all',
    note: 'End-to-end systems from PostgreSQL & FastAPI schemas to Flutter, Rust, and kinetic React interfaces.',
  },
];

export interface DisciplineItem {
  title: string;
  description: string;
  stack: string[];
  proofHeadline: string;
  proofDetail: string;
  proofLabel: string;
  proofAnchor: string;
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    title: 'Full-Stack Product Architecture',
    description:
      'Taking products from relational schema and typed REST APIs to calm, resilient web interfaces without losing intent across the handoff.',
    stack: ['Vue 3', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    proofHeadline: 'Vue 3 SPA → FastAPI → PostgreSQL',
    proofDetail: 'Shipped end-to-end valuation history, multi-user households, and CSV bulk imports in Yajayo.',
    proofLabel: 'See Yajayo architecture',
    proofAnchor: '#yajayo',
  },
  {
    title: 'AI Agent & Media Pipelines',
    description:
      'Designing deterministic AI agent workflows that generate, verify, and render structured visual outputs rather than unpredictable chat walls.',
    stack: ['Remotion', 'Python CLI', 'Neural TTS', 'SVG Motion', 'Agent Skills'],
    proofHeadline: '8 STEM skills · 1080p · 30fps',
    proofDetail: 'Unified single-pane SVG canvas synchronized frame-for-frame with neural voiceover captions.',
    proofLabel: 'Inspect Remotion Stage',
    proofAnchor: '#remotion-stage',
  },
  {
    title: 'Financial & Domain Modeling',
    description:
      'Translating local market mechanics — withholding tax rules, multi-currency conversion, and reinvestment trajectories — into transparent interactive tools.',
    stack: ['KES / Multi-FX', 'CBK WHT Math', 'What-If Projections', 'CSV Imports'],
    proofHeadline: 'IFB Tax-Free vs. FXD 10% WHT',
    proofDetail: 'After-tax yield comparison and semi-annual coupon reinvestment modeling built for Kenyan investors.',
    proofLabel: 'Try the KES bond simulator',
    proofAnchor: '#yajayo',
  },
];

export interface CbkBondOffer {
  code: string;
  isin: string;
  category: 'IFB · Tax-Free' | 'FXD · 10% WHT';
  grossYieldPct: number;
  whtRate: number;
  couponPct: number;
  minBidKes: number;
  note: string;
}

/** Real CBK bond structures observed in Yajayo (sample interactive demonstration values). */
export const CBK_BOND_OFFERS: CbkBondOffer[] = [
  {
    code: 'IFB1/2024/8.5',
    isin: 'KE8000006430',
    category: 'IFB · Tax-Free',
    grossYieldPct: 18.46,
    whtRate: 0,
    couponPct: 18.46,
    minBidKes: 50000,
    note: 'Infrastructure bond — coupon exempt from Kenyan withholding tax (0% WHT).',
  },
  {
    code: 'IFB1-2023-017',
    isin: 'KE8000005549',
    category: 'IFB · Tax-Free',
    grossYieldPct: 17.73,
    whtRate: 0,
    couponPct: 14.4,
    minBidKes: 50000,
    note: 'Long-dated tax-free infrastructure issue with semi-annual coupon payout.',
  },
  {
    code: 'FXD1/2016/020',
    isin: 'KE5000006543',
    category: 'FXD · 10% WHT',
    grossYieldPct: 15.56,
    whtRate: 0.1,
    couponPct: 14.0,
    minBidKes: 50000,
    note: 'Fixed-coupon Treasury bond subject to 10% withholding tax on interest.',
  },
  {
    code: 'FXD1/2022/010',
    isin: 'KE7000009436',
    category: 'FXD · 10% WHT',
    grossYieldPct: 15.26,
    whtRate: 0.1,
    couponPct: 13.49,
    minBidKes: 50000,
    note: '10-year Treasury benchmark showing how WHT shifts real net take-home yield.',
  },
];

export interface StageDiscipline {
  id:
    | 'code'
    | 'math'
    | 'physics'
    | 'software'
    | 'electrical'
    | 'electronic'
    | 'mechanical'
    | 'embedded';
  label: string;
  skillSlug: string;
  headline: string;
  codeOrFormula: string;
  captionWords: string[];
  accentColor: string;
}

export const REMOTION_DISCIPLINES: StageDiscipline[] = [
  {
    id: 'code',
    label: 'Code',
    skillSlug: 'remotion-code-explainer',
    headline: 'Pointer Re-binding on Heap Nodes',
    codeOrFormula: 'const ptr = &node->next; // 0x1A -> 0x4F',
    captionWords: [
      'Watch',
      'how',
      're-binding',
      'a',
      'single',
      'pointer',
      'redirects',
      'traversal',
      'across',
      'heap',
      'memory',
      'in',
      'O(1)',
      'time.',
    ],
    accentColor: '#f5b942',
  },
  {
    id: 'math',
    label: 'Mathematics',
    skillSlug: 'remotion-math-explainer',
    headline: 'Orthogonal Vector Projection',
    codeOrFormula: 'proj_u(v) = ((v · u) / ||u||²) · u',
    captionWords: [
      'Projecting',
      'vector',
      'v',
      'onto',
      'basis',
      'u',
      'isolates',
      'the',
      'exact',
      'component',
      'parallel',
      'to',
      'our',
      'subspace.',
    ],
    accentColor: '#60a5fa',
  },
  {
    id: 'physics',
    label: 'Physics',
    skillSlug: 'remotion-physics-explainer',
    headline: 'Damped Harmonic Oscillator',
    codeOrFormula: 'x(t) = A · e^(-γt) · cos(ωt + φ)',
    captionWords: [
      'As',
      'damping',
      'drains',
      'mechanical',
      'energy,',
      'amplitude',
      'decays',
      'along',
      'an',
      'exponential',
      'envelope',
      'each',
      'cycle.',
    ],
    accentColor: '#ffbc95',
  },
  {
    id: 'software',
    label: 'Software',
    skillSlug: 'remotion-software-explainer',
    headline: 'Event-Driven Queue Backpressure',
    codeOrFormula: 'Ingress -> Partition Buffer -> Worker Pool',
    captionWords: [
      'Bounded',
      'buffers',
      'absorb',
      'bursty',
      'traffic',
      'so',
      'downstream',
      'workers',
      'stay',
      'predictable',
      'under',
      'load.',
    ],
    accentColor: '#34d399',
  },
  {
    id: 'electrical',
    label: 'Electrical',
    skillSlug: 'remotion-electrical-explainer',
    headline: 'Three-Phase Phasor Rotation',
    codeOrFormula: 'V_a = V∠0° · V_b = V∠-120° · V_c = V∠120°',
    captionWords: [
      'Three',
      'balanced',
      'phasors',
      'spaced',
      'one',
      'hundred',
      'twenty',
      'degrees',
      'apart',
      'deliver',
      'continuous',
      'grid',
      'power.',
    ],
    accentColor: '#f99e76',
  },
  {
    id: 'electronic',
    label: 'Electronics',
    skillSlug: 'remotion-electronic-explainer',
    headline: 'RC Low-Pass Cutoff Response',
    codeOrFormula: 'f_c = 1 / (2π · R · C)  |  -3 dB',
    captionWords: [
      'Above',
      'the',
      'cutoff',
      'frequency,',
      'capacitor',
      'reactance',
      'drops',
      'and',
      'shunts',
      'high-frequency',
      'noise',
      'to',
      'ground.',
    ],
    accentColor: '#a78bfa',
  },
  {
    id: 'mechanical',
    label: 'Mechanical',
    skillSlug: 'remotion-mechanical-explainer',
    headline: 'Gear Ratio Torque Multiplication',
    codeOrFormula: 'τ_out / τ_in = N_driven / N_driver = 3 : 1',
    captionWords: [
      'Tripling',
      'the',
      'driven',
      'teeth',
      'cuts',
      'angular',
      'velocity',
      'to',
      'a',
      'third',
      'while',
      'tripling',
      'output',
      'torque.',
    ],
    accentColor: '#fb7185',
  },
  {
    id: 'embedded',
    label: 'Embedded',
    skillSlug: 'remotion-embedded-explainer',
    headline: 'PWM Duty Cycle Register Sweep',
    codeOrFormula: 'TIM1->CCR1 = (duty_pct * ARR) / 100;',
    captionWords: [
      'Updating',
      'the',
      'capture-compare',
      'register',
      'modulates',
      'pulse',
      'width',
      'each',
      'timer',
      'tick',
      'with',
      'zero',
      'CPU',
      'blocking.',
    ],
    accentColor: '#38bdf8',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: 'Ground every abstraction in real local context',
    body: 'Yajayo started from Kenyan household realities — KES pricing, CBK bond withholding tax rules, and multi-currency holdings — rather than cloning a generic US budgeting template.',
  },
  {
    title: 'Own the system end to end',
    body: 'From Postgres schema modeling and FastAPI endpoints to deterministic Remotion render scripts and accessible frontend motion, I close the gap between engineering and product feel.',
  },
  {
    title: 'Make AI deterministic where users expect reliability',
    body: 'Remotion Stage pairs LLM reasoning with strict single-pane SVG stage contracts, timed neural TTS audio, and reproducible CLI builds so outputs compile cleanly every run.',
  },
  {
    title: 'Ship proof you can inspect in seconds',
    body: 'Founders and engineering teams should be able to touch the math, scrub the timeline, and verify the repository — not parse buzzwords.',
  },
] as const;

export interface LogicStageEvolutionItem {
  id: 'edit-loop' | 'voice-sync' | 'runtime' | 'offline';
  tabLabel: string;
  bottleneck: string;
  solution: string;
  proofCode: string;
}

export const LOGICSTAGE_EVOLUTION: LogicStageEvolutionItem[] = [
  {
    id: 'edit-loop',
    tabLabel: 'Click-to-Polish Editing',
    bottleneck:
      'Fixing one word or pause in Remotion Stage meant re-running CLI scripts and re-rendering the entire timeline.',
    solution:
      'Local desktop studio where clicking any word or pause adjusts timing without breaking downstream frames.',
    proofCode: 'word_patch(idx) -> delta_frames -> local_reflow(0 breaks)',
  },
  {
    id: 'voice-sync',
    tabLabel: 'Own Voice + Neural TTS',
    bottleneck:
      'CLI skills leaned on synthetic TTS with manual re-alignment whenever narrating in your own voice.',
    solution:
      'Rust core with local Whisper voice alignment plus native edge-tts WebSocket synthesis for live voiceovers or instant neural audio.',
    proofCode: 'mic.wav -> whisper_align() -> frame_cue_map[30fps]',
  },
  {
    id: 'runtime',
    tabLabel: 'Flutter + Rust + Embedded CEF',
    bottleneck:
      'Node and Remotion CLI setup friction plus Electron’s heavy memory footprint slowed everyday authoring.',
    solution:
      'Flutter Desktop UI talking over flutter_rust_bridge C-FFI to logicstage_core, serving @remotion/player from a token-gated 127.0.0.1 Rust server inside embedded Chrome 149 (CEF).',
    proofCode: 'Flutter ⇄ FRB C-FFI ⇄ 127.0.0.1:0 (Rust) → CEF Player',
  },
  {
    id: 'offline',
    tabLabel: 'Offline Ownership & Pre-Flight',
    bottleneck:
      'Layout collisions went undetected until render time, and external cloud tools locked creators into subscriptions.',
    solution:
      'Local Windows, macOS & Linux studio with Ed25519 machine-bound licensing, zero-server AI connectors (CLI / BYOK / Copy-Paste), and pre-flight zero-overlap checks across 6 engines (16:9 & 9:16).',
    proofCode: 'preflight_collide(stage_json) && ed25519_verify(local)',
  },
];

export interface LogicStageBuildEpisode {
  day: string;
  duration: string;
  title: string;
  url: string;
}

export const LOGICSTAGE_BUILD_LOG: LogicStageBuildEpisode[] = [
  {
    day: 'Day 01',
    duration: '01:47',
    title: 'Can I Build a Professional Editor in 20 Days?',
    url: 'https://www.youtube.com/watch?v=0bAa0aDk-oc',
  },
  {
    day: 'Day 02',
    duration: '01:50',
    title: 'The Truth About Electron vs. Flutter + Rust',
    url: 'https://www.youtube.com/watch?v=cJIXYYi6Eww',
  },
  {
    day: 'Day 03',
    duration: '01:50',
    title: 'Why I Built My Own Rust Stage Server Day 3',
    url: 'https://www.youtube.com/watch?v=bY-KcYVTrh4',
  },
  {
    day: 'Day 04',
    duration: '01:44',
    title: 'I Embedded Chrome 149 in Flutter (Day 4)',
    url: 'https://www.youtube.com/watch?v=Wa6wcVH-Gt4',
  },
];

export const SITE_CREDITS = ['React 19', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis Scroll'] as const;
