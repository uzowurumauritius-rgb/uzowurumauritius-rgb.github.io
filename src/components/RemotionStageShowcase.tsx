import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react';
import { PROFILE, REMOTION_DISCIPLINES, type StageDiscipline } from '../data/portfolio';

const TOTAL_FRAMES = 240;
const FPS = 30;

function formatTimecode(frame: number): string {
  const seconds = Math.floor(frame / FPS);
  const rem = frame % FPS;
  return `00:0${seconds}:${String(rem).padStart(2, '0')}`;
}

function StageDiagram({ discipline, progress }: { discipline: StageDiscipline; progress: number }) {
  const accent = discipline.accentColor;

  if (discipline.id === 'code') {
    const travel = 178 + progress * 194;
    return (
      <svg
        viewBox="0 0 560 220"
        role="img"
        aria-label="Animated linked-list pointer traversal diagram"
        className="aspect-[560/220] h-auto w-full"
      >
        <rect x="20" y="50" width="154" height="114" rx="14" fill="#182029" stroke={accent} strokeWidth="2.5" />
        <text x="38" y="86" fill={accent} fontFamily="JetBrains Mono" fontSize="16" fontWeight="600">HEAP 0x1A</text>
        <text x="38" y="118" fill="#e5e7eb" fontFamily="JetBrains Mono" fontSize="15">val: 42</text>
        <text x="38" y="144" fill="#a6b0ba" fontFamily="JetBrains Mono" fontSize="14">next: 0x4F</text>

        <line x1="174" y1="107" x2="386" y2="107" stroke="rgba(250,246,239,0.24)" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={travel} cy="107" r="11" fill={accent} />
        <circle cx={travel} cy="107" r="20" fill={accent} fillOpacity="0.22" />

        <rect x="386" y="50" width="154" height="114" rx="14" fill="#182029" stroke={progress > 0.65 ? accent : 'rgba(250,246,239,0.28)'} strokeWidth="2.5" />
        <text x="404" y="86" fill="#faf6ef" fontFamily="JetBrains Mono" fontSize="16" fontWeight="600">PTR 0x4F</text>
        <text x="404" y="118" fill="#e5e7eb" fontFamily="JetBrains Mono" fontSize="15">val: 96</text>
        <text x="404" y="144" fill={progress > 0.65 ? accent : '#a6b0ba'} fontFamily="JetBrains Mono" fontSize="14">
          {progress > 0.65 ? 'ACTIVE NODE' : 'NEXT TARGET'}
        </text>
      </svg>
    );
  }

  if (discipline.id === 'math') {
    const px = 110 + progress * 290;
    const vx = 380;
    const vy = 44;
    return (
      <svg viewBox="0 0 560 220" role="img" aria-label="Animated orthogonal vector projection" className="aspect-[560/220] h-auto w-full">
        <line x1="72" y1="172" x2="496" y2="172" stroke="rgba(250,246,239,0.26)" strokeWidth="2.5" />
        <line x1="110" y1="172" x2={vx} y2={vy} stroke="#faf6ef" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="110" y1="172" x2={px} y2="172" stroke={accent} strokeWidth="6" strokeLinecap="round" />
        <line x1={vx} y1={vy} x2={vx} y2="172" stroke={accent} strokeWidth="2.5" strokeDasharray="5 5" opacity={0.4 + progress * 0.6} />
        <rect x={vx - 16} y="156" width="16" height="16" fill="none" stroke={accent} strokeWidth="2" opacity={progress} />
        <circle cx={px} cy="172" r="8" fill={accent} />
        <text x="228" y="96" fill="#faf6ef" fontFamily="JetBrains Mono" fontSize="17" fontWeight="600">v</text>
        <text x={Math.max(96, px - 42)} y="204" fill={accent} fontFamily="JetBrains Mono" fontSize="15" fontWeight="600">proj_u(v)</text>
      </svg>
    );
  }

  if (discipline.id === 'physics') {
    const pts: string[] = [];
    const maxX = 480;
    const steps = 64;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = 40 + t * maxX;
      const y = 110 - Math.exp(-2.4 * t) * Math.cos(t * Math.PI * 6) * 74;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    const dotX = 40 + progress * maxX;
    const dotY = 110 - Math.exp(-2.4 * progress) * Math.cos(progress * Math.PI * 6) * 74;
    return (
      <svg viewBox="0 0 560 220" role="img" aria-label="Damped harmonic oscillation wave" className="aspect-[560/220] h-auto w-full">
        <line x1="40" y1="110" x2="520" y2="110" stroke="rgba(250,246,239,0.18)" strokeDasharray="4 4" />
        <path d={pts.join(' ')} fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={dotX} cy={dotY} r="9" fill="#faf6ef" stroke={accent} strokeWidth="3.5" />
      </svg>
    );
  }

  if (discipline.id === 'software') {
    const fillPct = 0.25 + Math.sin(progress * Math.PI) * 0.65;
    const packetX = 152 + progress * 252;
    return (
      <svg viewBox="0 0 560 220" role="img" aria-label="Queue backpressure architecture flow" className="aspect-[560/220] h-auto w-full">
        <rect x="24" y="72" width="124" height="74" rx="12" fill="#182029" stroke="rgba(250,246,239,0.3)" strokeWidth="2.5" />
        <text x="48" y="114" fill="#faf6ef" fontFamily="JetBrains Mono" fontSize="15" fontWeight="600">INGRESS</text>

        <rect x="202" y="58" width="156" height="102" rx="12" fill="#182029" stroke={accent} strokeWidth="2.5" />
        <rect x="216" y="118" width={128 * fillPct} height="24" rx="6" fill={accent} fillOpacity="0.88" />
        <text x="220" y="94" fill={accent} fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">BUFFER {Math.round(fillPct * 100)}%</text>

        <rect x="412" y="72" width="124" height="74" rx="12" fill="#182029" stroke="rgba(250,246,239,0.3)" strokeWidth="2.5" />
        <text x="436" y="114" fill="#faf6ef" fontFamily="JetBrains Mono" fontSize="15" fontWeight="600">WORKERS</text>

        <circle cx={packetX} cy="109" r="8" fill="#faf6ef" stroke={accent} strokeWidth="3.5" />
      </svg>
    );
  }

  if (discipline.id === 'electrical') {
    const baseAngle = progress * Math.PI * 2;
    const angles = [baseAngle, baseAngle - (2 * Math.PI) / 3, baseAngle + (2 * Math.PI) / 3];
    const colors = [accent, '#60a5fa', '#34d399'];
    return (
      <svg viewBox="0 0 560 220" role="img" aria-label="Three-phase rotating phasor diagram" className="aspect-[560/220] h-auto w-full">
        <circle cx="280" cy="110" r="80" fill="none" stroke="rgba(250,246,239,0.2)" strokeWidth="2" strokeDasharray="4 4" />
        {angles.map((a, idx) => {
          const x2 = 280 + Math.cos(a) * 74;
          const y2 = 110 + Math.sin(a) * 74;
          return (
            <g key={idx}>
              <line x1="280" y1="110" x2={x2} y2={y2} stroke={colors[idx]} strokeWidth="4" strokeLinecap="round" />
              <circle cx={x2} cy={y2} r="7" fill={colors[idx]} />
            </g>
          );
        })}
        <circle cx="280" cy="110" r="6" fill="#faf6ef" />
      </svg>
    );
  }

  if (discipline.id === 'electronic') {
    const markerX = 64 + progress * 432;
    const norm = progress;
    const gain = 1 / Math.sqrt(1 + Math.pow(norm / 0.55, 4));
    const markerY = 178 - gain * 124;
    return (
      <svg viewBox="0 0 560 220" role="img" aria-label="RC low-pass filter Bode response curve" className="aspect-[560/220] h-auto w-full">
        <line x1="64" y1="178" x2="496" y2="178" stroke="rgba(250,246,239,0.22)" strokeWidth="2" />
        <line x1="302" y1="36" x2="302" y2="178" stroke={accent} strokeOpacity="0.48" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M 64 54 L 240 54 C 310 54, 345 100, 496 172" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        <circle cx={markerX} cy={markerY} r="8.5" fill="#faf6ef" stroke={accent} strokeWidth="3.5" />
        <text x="314" y="62" fill={accent} fontFamily="JetBrains Mono" fontSize="15" fontWeight="600">f_c (-3 dB)</text>
      </svg>
    );
  }

  if (discipline.id === 'mechanical') {
    const deg1 = progress * 360;
    const deg2 = -deg1 / 3;
    return (
      <svg viewBox="0 0 560 220" role="img" aria-label="3 to 1 gear ratio torque animation" className="aspect-[560/220] h-auto w-full">
        <g transform={`translate(195 106) rotate(${deg1})`}>
          <circle r="38" fill="#182029" stroke={accent} strokeWidth="4.5" strokeDasharray="10 6" />
          <line x1="-30" y1="0" x2="30" y2="0" stroke={accent} strokeWidth="3" />
        </g>
        <g transform={`translate(322 106) rotate(${deg2})`}>
          <circle r="74" fill="#182029" stroke="#faf6ef" strokeWidth="4.5" strokeDasharray="14 8" />
          <line x1="-62" y1="0" x2="62" y2="0" stroke="rgba(250,246,239,0.55)" strokeWidth="3" />
          <line x1="0" y1="-62" x2="0" y2="62" stroke="rgba(250,246,239,0.55)" strokeWidth="3" />
        </g>
        <text x="158" y="182" fill={accent} fontFamily="JetBrains Mono" fontSize="15" fontWeight="600">3ω · 1τ</text>
        <text x="288" y="206" fill="#faf6ef" fontFamily="JetBrains Mono" fontSize="15" fontWeight="600">1ω · 3τ</text>
      </svg>
    );
  }

  const duty = Math.round(15 + progress * 70);
  const periodW = 140;
  const highW = (periodW * duty) / 100;
  const cycles = [60, 200, 340];
  const path = cycles
    .map(
      (start) =>
        `M ${start} 156 L ${start} 72 L ${(start + highW).toFixed(1)} 72 L ${(start + highW).toFixed(1)} 156 L ${start + periodW} 156`
    )
    .join(' ');
  return (
    <svg viewBox="0 0 560 220" role="img" aria-label={`PWM signal at ${duty}% duty cycle`} className="aspect-[560/220] h-auto w-full">
      <line x1="48" y1="156" x2="500" y2="156" stroke="rgba(250,246,239,0.2)" strokeWidth="2" />
      <path d={path} fill="none" stroke={accent} strokeWidth="4" strokeLinejoin="miter" />
      <text x="60" y="48" fill={accent} fontFamily="JetBrains Mono" fontSize="16" fontWeight="600">
        PWM DUTY: {duty}% · TIM1_CH1
      </text>
    </svg>
  );
}

export function RemotionStageShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [frame, setFrame] = useState(72);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const discipline = REMOTION_DISCIPLINES[selectedIdx];
  const progress = frame / TOTAL_FRAMES;
  const activeWordIndex = Math.min(
    discipline.captionWords.length - 1,
    Math.floor(progress * discipline.captionWords.length)
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !isPlaying) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const elapsed = now - lastTs;
      if (elapsed >= 1000 / FPS) {
        lastTs = now;
        setFrame((prev) => (prev + 1) % (TOTAL_FRAMES + 1));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setVideoPlaying(true);
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <article
      id="remotion-stage"
      aria-labelledby="remotion-heading"
      className="mx-auto w-full max-w-[1260px] px-5 py-14 sm:px-8 md:py-20 lg:px-12"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2
            id="remotion-heading"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            Remotion Stage
          </h2>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[14px] font-medium text-[var(--ink-secondary)]">
            <span>MIT Open Source</span>
            <span aria-hidden="true">·</span>
            <span>8 AI Agent Skills</span>
            <span aria-hidden="true">·</span>
            <span>Remotion + Neural TTS + SVG Stage</span>
          </div>
        </div>

        <a
          href={PROFILE.remotionRepoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-[14px] font-semibold text-[var(--bg-warm)] hover:bg-[var(--accent-cobalt)] md:self-auto"
        >
          <span>Inspect on GitHub</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Main Stage + Real Launch Clip */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        {/* Interactive Single-Pane Stage Scrubber */}
        <div className="flex flex-col justify-between rounded-[28px] bg-[var(--bg-stage)] p-4 text-[var(--ink-on-dark)] shadow-[var(--shadow-studio)] sm:p-7">
          <div>
            {/* 8 Discipline Switcher */}
            <div
              role="tablist"
              aria-label="Remotion Stage STEM disciplines"
              className="flex flex-wrap gap-2"
            >
              {REMOTION_DISCIPLINES.map((item, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedIdx(idx);
                      setFrame(64);
                    }}
                    className={`min-h-[38px] rounded-full px-3.5 text-[13px] font-semibold ${
                      active
                        ? 'bg-[var(--accent-cobalt)] text-white'
                        : 'bg-[var(--bg-stage-panel)] text-[var(--ink-on-dark-muted)] hover:bg-[var(--bg-stage-raised)] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Spotlight Header + Canvas */}
            <div className="mt-5 rounded-2xl border border-[var(--border-dark)] bg-[#0f1419] p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-dark)] pb-3">
                <div>
                  <div className="font-display text-[18px] font-bold text-white sm:text-[19px]">
                    {discipline.headline}
                  </div>
                  <div className="mt-1 font-mono-data text-[12px] text-[var(--glow-peach)]">
                    {discipline.codeOrFormula}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-white/8 px-2.5 py-1 font-mono-data text-[11px] text-[var(--ink-on-dark-muted)]">
                    {discipline.skillSlug}
                  </span>
                  <span className="rounded-md bg-white/8 px-2.5 py-1 font-mono-data text-[11px] text-white">
                    {formatTimecode(frame)}
                  </span>
                </div>
              </div>

              <div className="my-3">
                <StageDiagram discipline={discipline} progress={progress} />
              </div>

              {/* Synced Karaoke Caption Bar (WCAG AA contrast >= 7.6:1 on unspoken words) */}
              <div
                aria-label="Synchronized voiceover caption preview"
                className="rounded-xl bg-[var(--bg-stage-panel)] px-3.5 py-3 text-center leading-[1.75] sm:px-4"
              >
                {discipline.captionWords.map((word, wIdx) => {
                  const isCurrent = wIdx === activeWordIndex;
                  const isSpoken = wIdx < activeWordIndex;
                  return (
                    <span
                      key={`${discipline.id}-${wIdx}`}
                      className={`mx-0.5 inline-block rounded px-1.5 py-0.5 text-[14px] font-semibold transition-colors sm:mx-1 ${
                        isCurrent
                          ? 'bg-[#f5b942] text-[#14191e]'
                          : isSpoken
                            ? 'text-white'
                            : 'text-[#a6b0ba]'
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Timeline Controls */}
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-dark)] pt-5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause stage playback' : 'Play stage animation'}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent-cobalt)] px-5 text-[14px] font-semibold text-white hover:bg-[var(--accent-cobalt-hover)]"
            >
              {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFrame(0);
              }}
              aria-label="Reset timeline to frame 0"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-dark)] bg-[var(--bg-stage-panel)] text-[var(--ink-on-dark-muted)] hover:text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex min-w-[180px] flex-1 flex-col gap-1.5">
              <div className="flex justify-between text-[12px] text-[var(--ink-on-dark-muted)]">
                <label htmlFor="remotion-frame-scrubber">Scrub single-pane stage timeline</label>
                <span className="font-mono-data">
                  Frame {String(frame).padStart(3, '0')} / {TOTAL_FRAMES}
                </span>
              </div>
              <input
                id="remotion-frame-scrubber"
                type="range"
                min={0}
                max={TOTAL_FRAMES}
                value={frame}
                onChange={(e) => {
                  setIsPlaying(false);
                  setFrame(Number(e.target.value));
                }}
                className="studio-slider w-full"
              />
            </div>
          </div>
        </div>

        {/* Real 9:16 Launch Video Frame (Uncropped native aspect) */}
        <div className="flex flex-col items-center justify-between rounded-[28px] border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-studio)] sm:p-6">
          <div className="w-full text-left">
            <div className="font-display text-[20px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              Code → Video in 1 Prompt
            </div>
            <div className="mt-1 text-[13px] font-medium text-[var(--ink-secondary)]">
              Launch recording · 1080p render output
            </div>
          </div>

          <div className="relative my-5 w-full max-w-[265px] overflow-hidden rounded-[22px] bg-[#0f1419] shadow-[0_18px_40px_rgba(24,22,20,0.16)]">
            <video
              ref={videoRef}
              src="/media/remotion-preview.mp4"
              poster="/media/remotion-poster.webp"
              autoPlay
              loop
              muted
              playsInline
              className="block aspect-[9/16] w-full object-cover"
            />
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={videoPlaying ? 'Pause Remotion Stage video' : 'Play Remotion Stage video'}
              className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-stage)]/85 text-white backdrop-blur-sm hover:bg-[var(--accent-cobalt)]"
            >
              {videoPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>

          <p className="w-full text-[13px] leading-[1.5] text-[var(--ink-secondary)]">
            MIT-licensed repository with one-command{' '}
            <code className="font-mono-data text-[12px] text-[var(--ink-primary)]">install.sh</code>{' '}
            setup across all 8 STEM &amp; code explainer skills.
          </p>
        </div>
      </div>

      {/* Editorial Dossier */}
      <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[var(--border-warm)] pb-14 md:grid-cols-3 md:gap-10">
        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Challenge
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Explaining pointers, linear algebra, circuits, or distributed queues in clean animated
            video normally demands hours of manual timeline keyframing across Premiere or After
            Effects — and raw LLM video tools drift off-script or hallucinate labels.
          </p>
        </div>

        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Architecture
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Eight specialized AI agent skills sharing a unified{' '}
            <code className="font-mono-data text-[13px]">SinglePaneStage.tsx</code> SVG canvas,{' '}
            <code className="font-mono-data text-[13px]">VoiceoverCaptionBar.tsx</code> karaoke sync,
            Python neural TTS CLI alignment, and deterministic 1080p MP4 rendering via{' '}
            <code className="font-mono-data text-[13px]">render_full_mp4.mjs</code>.
          </p>
        </div>

        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Role
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Creator &amp; open-source maintainer — designed the single-pane visual grammar, authored
            all eight domain skills, built the automated audio-to-frame sync tooling, and published
            under MIT at{' '}
            <a
              href={PROFILE.remotionRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
            >
              github.com/uzowurumauritius-rgb/remotion-stage
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
