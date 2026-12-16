import { useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { LOGICSTAGE_BUILD_LOG, LOGICSTAGE_EVOLUTION, PROFILE } from '../data/portfolio';

export function LogicStageWipShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeItem = LOGICSTAGE_EVOLUTION[selectedIdx];

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = muted;
      video
        .play()
        .then(() => setVideoPlaying(true))
        .catch(() => {
          video.muted = true;
          setMuted(true);
          video
            .play()
            .then(() => setVideoPlaying(true))
            .catch(() => setVideoPlaying(false));
        });
    } else {
      video.pause();
      setVideoPlaying(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <article
      id="logicstage"
      aria-labelledby="logicstage-heading"
      className="mx-auto w-full max-w-[1260px] scroll-mt-20 px-5 py-14 sm:px-8 md:py-20 lg:px-12"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2
            id="logicstage-heading"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            LogicStage
          </h2>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[14px] font-medium text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-2 text-[var(--ink-primary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" aria-hidden="true" />
              <span>Work in Progress · Phase 01 / 10</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Derived from Remotion Stage bottlenecks</span>
            <span aria-hidden="true">·</span>
            <span>Flutter + Rust + Embedded CEF</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <a
            href={PROFILE.logicstageWaitlistUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent-cobalt)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-[var(--accent-cobalt-hover)]"
          >
            <span>Join Founding Waitlist</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.logicstagePlaylistUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-[14px] font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
          >
            <span>Watch Build Log</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Two-Column Studio Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.28fr_0.72fr]">
        {/* Left Dark Stage Viewport: Bottleneck -> Solution + 40s Official Teaser */}
        <div className="flex flex-col justify-between rounded-[28px] bg-[var(--bg-stage)] p-4 text-[var(--ink-on-dark)] shadow-[var(--shadow-studio)] sm:p-7">
          <div>
            <div
              role="tablist"
              aria-label="How LogicStage resolves Remotion Stage bottlenecks"
              className="flex flex-wrap gap-2"
            >
              {LOGICSTAGE_EVOLUTION.map((item, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIdx(idx)}
                    className={`min-h-[38px] rounded-full px-3.5 text-[13px] font-semibold ${
                      active
                        ? 'bg-[var(--accent-cobalt)] text-white'
                        : 'bg-[var(--bg-stage-panel)] text-[var(--ink-on-dark-muted)] hover:bg-[var(--bg-stage-raised)] hover:text-white'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--border-dark)] bg-[#0f1419] p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                <div>
                  <div className="text-[12px] font-semibold text-[var(--ink-on-dark-muted)]">
                    Remotion Stage bottleneck
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--ink-on-dark)]/90">
                    {activeItem.bottleneck}
                  </p>
                </div>

                <div className="border-t border-[var(--border-dark)] pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <div className="text-[12px] font-semibold text-[var(--glow-peach)]">
                    LogicStage solution
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-white">
                    {activeItem.solution}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--border-dark)] pt-3 font-mono-data text-[12px] text-[var(--glow-peach)]">
                {activeItem.proofCode}
              </div>
            </div>
          </div>

          {/* 16:9 Official 40s Teaser */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-dark)] bg-[#0f1419]">
            <div className="relative">
              <video
                ref={videoRef}
                src="/media/logicstage-teaser.mp4"
                poster="/media/logicstage-poster.webp"
                playsInline
                preload="metadata"
                muted={muted}
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
                onEnded={() => setVideoPlaying(false)}
                className="block aspect-video w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-dark)] bg-[var(--bg-stage-panel)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={videoPlaying ? 'Pause LogicStage teaser video' : 'Play LogicStage teaser video'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent-cobalt)] px-4 text-[13px] font-semibold text-white hover:bg-[var(--accent-cobalt-hover)]"
                >
                  {videoPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{videoPlaying ? 'Pause' : 'Play 40s Teaser'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-pressed={muted}
                  aria-label={muted ? 'Unmute LogicStage teaser video' : 'Mute LogicStage teaser video'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-dark)] bg-[var(--bg-stage)] text-[var(--ink-on-dark-muted)] hover:text-white"
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <span className="text-[12px] font-medium text-[var(--ink-on-dark-muted)]">
                Official 40s Teaser · 16:9 &amp; 9:16 Desktop Studio
              </span>
            </div>
          </div>
        </div>

        {/* Right Warm-Ivory Card: Building LogicStage in 20 Days */}
        <div className="flex flex-col justify-between rounded-[28px] border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-studio)] sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[21px] font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                  Building LogicStage in 20 Days
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[var(--ink-secondary)]">
                  Public YouTube build log · 4 episodes live
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono-data text-[12px] font-medium text-[var(--ink-primary)]">
                Phase 01 / 10
              </span>
            </div>

            <ul className="mt-5 divide-y divide-[var(--border-warm)] border-y border-[var(--border-warm)]">
              {LOGICSTAGE_BUILD_LOG.map((ep) => (
                <li key={ep.day}>
                  <a
                    href={ep.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-[44px] items-center justify-between gap-3 py-3.5 text-left hover:text-[var(--accent-cobalt)]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono-data text-[12px] text-[var(--ink-muted)]">
                        <span>{ep.day}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ep.duration}</span>
                      </div>
                      <div className="mt-1 text-[14px] font-semibold leading-[1.4] text-[var(--ink-primary)] group-hover:text-[var(--accent-cobalt)]">
                        {ep.title}
                      </div>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--ink-secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cobalt)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-2xl bg-[var(--bg-subtle)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-bold text-[var(--ink-primary)]">
                Active Sprint · Sub-Phase 1.2
              </span>
              <span className="font-mono-data text-[12px] text-[var(--ink-secondary)]">
                $49 Founding Launch
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-[1.55] text-[var(--ink-secondary)]">
              Typed Flutter ⇄ Rust FFI bridge, token-gated{' '}
              <code className="font-mono-data text-[12px] text-[var(--ink-primary)]">127.0.0.1</code>{' '}
              Rust stage server, embedded Chrome 149 CEF viewport, and 3-OS Linux/Windows/macOS CI
              matrix complete.
            </p>
            <div className="mt-3">
              <a
                href={PROFILE.logicstageWaitlistUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt-hover)] hover:underline"
              >
                <span>Reserve founding seat on the waitlist</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Dossier */}
      <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[var(--border-warm)] pb-14 md:grid-cols-3 md:gap-10">
        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Origin
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Derived directly from real creator bottlenecks in Remotion Stage — re-running scripts to
            tweak a single word, CLI-only setup friction, and synthetic-only narration when
            recording authentic explainers.
          </p>
        </div>

        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Architecture
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Headless Rust engine (<code className="font-mono-data text-[13px]">logicstage_core</code>),{' '}
            <code className="font-mono-data text-[13px]">flutter_rust_bridge</code> C-FFI,
            token-gated <code className="font-mono-data text-[13px]">127.0.0.1</code> stage server,
            Flutter Desktop UI, and embedded Chrome 149 CEF running 6 deterministic{' '}
            <code className="font-mono-data text-[13px]">@remotion/player</code> engines.
          </p>
        </div>

        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Current Status
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Active 20-day build-in-public sprint documented on YouTube with the founding launch
            waitlist open at{' '}
            <a
              href={PROFILE.logicstageWaitlistUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
            >
              uzowurumauritius-rgb.github.io/logicstage-waitlist
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
