import { type CSSProperties, type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { HERO_CYCLE_STATES, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (selector: string) => void;
  onCopyEmail: () => void;
}

export function Hero({ onNavigate, onCopyEmail }: HeroProps) {
  const [cycleIndex, setCycleIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoScrollWrapRef = useRef<HTMLDivElement | null>(null);
  const videoPlaneRef = useRef<HTMLDivElement | null>(null);
  const floorPlaneRef = useRef<HTMLDivElement | null>(null);
  const headlinePlaneRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isInViewRef = useRef(true);

  const current = HERO_CYCLE_STATES[cycleIndex];

  const handlePillClick = () => {
    setCycleIndex((prev) => (prev + 1) % HERO_CYCLE_STATES.length);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const shouldPlay = () =>
      isInViewRef.current &&
      !document.hidden &&
      (userPaused === null ? !reducedMotion : !userPaused);

    const syncPlayback = () => {
      if (shouldPlay()) {
        video.muted = true;
        const p = video.play();
        if (p !== undefined) {
          p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
      } else {
        video.pause();
        setIsPlaying(false);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? false;
        syncPlayback();
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const onVisibility = () => syncPlayback();
    document.addEventListener('visibilitychange', onVisibility);
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion, userPaused]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (videoScrollWrapRef.current) {
        gsap.fromTo(
          videoScrollWrapRef.current,
          { yPercent: 0, scale: 1 },
          {
            yPercent: 7,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const applyTransforms = (nx: number, ny: number) => {
      if (videoPlaneRef.current) {
        videoPlaneRef.current.style.transform = `translate3d(${(-nx * 14).toFixed(2)}px, ${(-ny * 8).toFixed(2)}px, 0) rotateX(${(ny * 2.2).toFixed(2)}deg) rotateY(${(-nx * 3.0).toFixed(2)}deg) scale(1.02)`;
      }
      if (floorPlaneRef.current) {
        floorPlaneRef.current.style.transform = `perspective(900px) rotateX(68deg) translate3d(${(-nx * 10).toFixed(2)}px, 0, 0)`;
      }
      if (headlinePlaneRef.current) {
        headlinePlaneRef.current.style.transform = `translate3d(${(nx * 5).toFixed(2)}px, ${(ny * 3).toFixed(2)}px, 0)`;
      }
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      applyTransforms(curX, curY);

      if (Math.abs(targetX - curX) > 0.001 || Math.abs(targetY - curY) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        applyTransforms(curX, curY);
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      scheduleTick();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const rotY = (px - 0.5) * 15;
    const rotX = (0.5 - py) * 12;

    card.classList.add('hero-tilt-card-active');
    card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(12px)`;
    card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-opacity', '1');
  };

  const handleCardPointerLeave = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    card.classList.remove('hero-tilt-card-active');
    card.style.transform = '';
    card.style.setProperty('--glare-opacity', '0');
  };

  const toggleVideoPlayback = () => {
    setUserPaused(isPlaying);
  };

  const yajayoFocused = current.highlight === 'yajayo';
  const remotionFocused = current.highlight === 'remotion';
  const logicstageFocused = current.highlight === 'logicstage';
  const yajayoDimmed = current.highlight !== 'all' && !yajayoFocused;
  const remotionDimmed = current.highlight !== 'all' && !remotionFocused;
  const logicstageDimmed = current.highlight !== 'all' && !logicstageFocused;

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="hero-3d-stage relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-24 sm:px-8 lg:px-12"
    >
      {/* Plane 0: Dual-Layer Recessed 3D Video Studio Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/media/hero-studio-poster.webp"
          alt=""
          aria-hidden="true"
          className="hero-ambient-blur absolute inset-0 hidden h-full w-full object-cover lg:block"
        />

        <div ref={videoScrollWrapRef} className="absolute inset-0">
          <div
            ref={videoPlaneRef}
            className="hero-3d-plane hero-video-feather absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-[2%] lg:flex lg:items-center lg:justify-end xl:right-[4%] 2xl:right-[6%]"
            style={{ transform: 'scale(1.02)' }}
          >
            <video
              ref={videoRef}
              src="/media/hero-studio.mp4"
              poster="/media/hero-studio-poster.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="hero-bg-video h-full w-full object-cover object-center lg:h-[96%] lg:w-auto lg:max-w-none lg:object-contain"
            />
          </div>
        </div>

        {/* Sunlit warm-paper readability veil & bottom dissolve into #FAF6EF */}
        <div className="hero-sunlit-veil absolute inset-0" />

        {/* Architectural 3D perspective floor plane */}
        <div
          ref={floorPlaneRef}
          className="hero-perspective-floor absolute inset-x-[-15%] bottom-[-4%] h-[54%]"
        />
      </div>

      {/* Plane 1 & 2: Floating Foreground Editorial Type & Interactive 3D Cards */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center py-6 text-center md:py-8 lg:items-start lg:text-left">
        <div
          ref={headlinePlaneRef}
          className="will-change-transform flex flex-col items-center lg:max-w-[700px] lg:items-start xl:max-w-[760px]"
        >
          <h1 className="font-display max-w-[1040px] text-[clamp(2.45rem,5.2vw,5.05rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[var(--ink-primary)]">
            Software products teams{' '}
            <button
              type="button"
              onClick={handlePillClick}
              aria-label={`Interactive keyword: ${current.word}. Activate to cycle engineering focus.`}
              style={{ transform: `rotate(${current.rotation}deg)` }}
              className="relative z-10 mx-1 inline-flex items-center justify-center rounded-full bg-[var(--accent-cobalt)] px-5 pb-2 pt-1 font-bold text-white shadow-[var(--shadow-pill)] hover:scale-[1.03] hover:bg-[var(--accent-cobalt-hover)] active:scale-[0.98] sm:mx-2 sm:px-7 sm:pb-2.5 sm:pt-1"
            >
              {current.word}
            </button>{' '}
            and trust
          </h1>

          <p className="mt-5 max-w-[540px] text-[17px] leading-[1.55] text-[var(--ink-primary)]/80 sm:text-[20px]">
            {PROFILE.role}. Two shipped systems — Kenyan wealth infrastructure and open-source AI
            video synthesis — plus LogicStage in active build.
          </p>

          <p
            aria-live="polite"
            className={`mt-2.5 text-[14px] font-medium text-[var(--accent-cobalt)] transition-opacity ${
              current.note ? 'min-h-[22px] opacity-100' : 'sr-only'
            }`}
          >
            {current.note}
          </p>
        </div>

        <div
          className="mt-7 grid w-full max-w-[740px] grid-cols-1 gap-4 sm:grid-cols-2 md:mt-8 md:gap-5 xl:max-w-[780px]"
          style={{ perspective: '1100px' } as CSSProperties}
        >
          <button
            type="button"
            onClick={() => onNavigate('#yajayo')}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            className={`hero-tilt-card group flex min-h-[176px] flex-col justify-between rounded-[24px] border border-[var(--border-dark)] bg-[var(--bg-stage)]/92 p-5 text-left text-[var(--ink-on-dark)] shadow-[var(--shadow-studio)] backdrop-blur-md hover:shadow-[var(--shadow-studio-hover)] sm:p-6 ${
              yajayoFocused
                ? 'ring-2 ring-[var(--accent-cobalt)]'
                : yajayoDimmed
                  ? 'opacity-65'
                  : 'opacity-100'
            }`}
          >
            <span className="hero-tilt-glare" aria-hidden="true" />
            <div className="hero-tilt-depth flex w-full items-center justify-between text-[13px] font-medium text-[var(--ink-on-dark-muted)]">
              <span>yajayo.com · Live Web App</span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-on-dark-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>

            <div className="hero-tilt-depth mt-6">
              <div className="font-display text-[26px] font-bold tracking-[-0.03em] text-white sm:text-[29px]">
                Yajayo
              </div>
              <p className="mt-1 text-[14.5px] leading-[1.45] text-[var(--ink-on-dark-muted)]">
                Kenya-first wealth tracking, CBK bond net-yield math, and household projections.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#remotion-stage')}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            className={`hero-tilt-card group flex min-h-[176px] flex-col justify-between rounded-[24px] border border-[var(--border-warm)] bg-[var(--bg-elevated)]/90 p-5 text-left text-[var(--ink-primary)] shadow-[var(--shadow-studio)] backdrop-blur-md hover:shadow-[var(--shadow-studio-hover)] sm:p-6 ${
              remotionFocused
                ? 'ring-2 ring-[var(--accent-cobalt)]'
                : remotionDimmed
                  ? 'opacity-65'
                  : 'opacity-100'
            }`}
          >
            <span className="hero-tilt-glare" aria-hidden="true" />
            <div className="hero-tilt-depth flex w-full items-center justify-between text-[13px] font-medium text-[var(--ink-secondary)]">
              <span>Open Source · MIT · 8 AI Skills</span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cobalt)]"
                aria-hidden="true"
              />
            </div>

            <div className="hero-tilt-depth mt-6">
              <div className="font-display text-[26px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[29px]">
                Remotion Stage
              </div>
              <p className="mt-1 text-[14.5px] leading-[1.45] text-[var(--ink-secondary)]">
                Frame-synced 1080p Remotion animated explainers across code, math, and physics.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#logicstage')}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            className={`hero-tilt-card group flex min-h-[104px] flex-col justify-between gap-3 rounded-[24px] border border-[var(--border-warm-strong)] bg-[var(--bg-warm)]/90 px-5 py-4 text-left text-[var(--ink-primary)] shadow-[var(--shadow-studio)] backdrop-blur-md hover:shadow-[var(--shadow-studio-hover)] sm:col-span-2 sm:flex-row sm:items-center sm:px-6 sm:py-5 ${
              logicstageFocused
                ? 'ring-2 ring-[var(--accent-cobalt)]'
                : logicstageDimmed
                  ? 'opacity-65'
                  : 'opacity-100'
            }`}
          >
            <span className="hero-tilt-glare" aria-hidden="true" />
            <div className="hero-tilt-depth min-w-0">
              <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--ink-secondary)]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-emerald)]" aria-hidden="true" />
                <span>Work in Progress · Phase 01 / 10 · Flutter + Rust + CEF</span>
              </div>
              <div className="mt-1.5 font-display text-[24px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[26px]">
                LogicStage
              </div>
              <p className="mt-1 text-[14.5px] leading-[1.45] text-[var(--ink-secondary)]">
                Offline desktop explainer studio derived from Remotion Stage bottlenecks.
              </p>
            </div>

            <div className="hero-tilt-depth flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[var(--ink-secondary)] group-hover:text-[var(--accent-cobalt)]">
              <span>In progress</span>
              <ArrowUpRight
                className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cobalt)]"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Controls Rail */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 pt-4 text-[14px] text-[var(--ink-primary)]/80">
        <span>Software &amp; AI Systems Engineer</span>

        <button
          type="button"
          onClick={() => onNavigate('#disciplines')}
          className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[var(--ink-primary)] hover:text-[var(--accent-cobalt)]"
        >
          <span>Click a study or scroll smoothly</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={toggleVideoPlayback}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pause background studio video' : 'Play background studio video'}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-warm)]/80 px-3.5 py-2 text-[13px] font-medium text-[var(--ink-primary)] backdrop-blur-sm hover:border-[var(--border-warm-strong)] hover:bg-[var(--bg-elevated)]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink-primary)]/80 hover:text-[var(--ink-primary)] hover:underline"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink-primary)]/80 hover:text-[var(--ink-primary)] hover:underline"
          >
            Email
          </button>
        </div>
      </div>
    </section>
  );
}
