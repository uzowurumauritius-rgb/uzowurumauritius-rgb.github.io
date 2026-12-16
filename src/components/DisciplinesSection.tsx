import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { DISCIPLINES } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface DisciplinesSectionProps {
  onNavigate: (selector: string) => void;
}

export function DisciplinesSection({ onNavigate }: DisciplinesSectionProps) {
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
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isInViewRef = useRef(false);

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
      { threshold: 0.08 }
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
          { yPercent: -6, scale: 1 },
          {
            yPercent: 6,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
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
        videoPlaneRef.current.style.transform = `translate3d(${(-nx * 14).toFixed(2)}px, ${(-ny * 10).toFixed(2)}px, 0) rotateX(${(ny * 2.2).toFixed(2)}deg) rotateY(${(-nx * 2.8).toFixed(2)}deg) scale(1.02)`;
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

  const toggleVideoPlayback = () => {
    setUserPaused(isPlaying);
  };

  return (
    <section
      ref={sectionRef}
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="disciplines-3d-stage relative w-full overflow-hidden"
    >
      {/* Plane 0: Dual-Layer Recessed 3D Video Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/media/disciplines-poster.webp"
          alt=""
          aria-hidden="true"
          className="disciplines-ambient-blur absolute inset-0 hidden h-full w-full object-cover lg:block"
        />

        <div ref={videoScrollWrapRef} className="absolute inset-0">
          <div
            ref={videoPlaneRef}
            className="hero-3d-plane disciplines-video-feather absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-[1%] lg:flex lg:items-center lg:justify-end xl:right-[3%] 2xl:right-[6%]"
            style={{ transform: 'scale(1.02)' }}
          >
            <video
              ref={videoRef}
              src="/media/disciplines-studio.mp4"
              poster="/media/disciplines-poster.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover object-center lg:h-[92%] lg:w-auto lg:max-w-none lg:object-contain"
            />
          </div>
        </div>

        {/* Directional warm-paper veil & seamless top/bottom dissolves */}
        <div className="disciplines-sunlit-veil absolute inset-0" />
      </div>

      {/* Foreground Editorial Content (kept out of preserve-3d for crisp hit-testing) */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-24 pb-16 sm:px-8 md:pt-32 md:pb-24 lg:px-12">
        <div className="lg:max-w-[740px] xl:max-w-[800px]">
          <div className="max-w-[780px]">
            <h2
              id="disciplines-heading"
              className="font-display text-[clamp(2rem,4.4vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--ink-primary)]"
            >
              Where product taste meets systems that hold up in production.
            </h2>
          </div>

          <ul className="mt-14 divide-y divide-[var(--border-warm)] border-y border-[var(--border-warm)]">
            {DISCIPLINES.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-1 items-start gap-6 py-9 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-10 lg:py-11"
              >
                <div>
                  <h3 className="font-display text-[24px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[29px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--ink-primary)]/80 sm:text-[17px]">
                    {item.description}
                  </p>

                  <p className="mt-4 text-[13px] font-medium text-[var(--ink-muted)]">
                    {item.stack.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-[var(--border-warm)] pt-5 md:border-t-0 md:pt-0">
                  <div className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)] tabular-nums">
                    {item.proofHeadline}
                  </div>
                  <p className="text-[14px] leading-[1.55] text-[var(--ink-primary)]/80">
                    {item.proofDetail}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.proofAnchor)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt-hover)]"
                    >
                      <span>{item.proofLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={toggleVideoPlayback}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? 'Pause background studio video' : 'Play background studio video'}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-warm)]/85 px-3.5 py-2 text-[13px] font-medium text-[var(--ink-primary)] backdrop-blur-sm hover:border-[var(--border-warm-strong)] hover:bg-[var(--bg-elevated)]"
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
          </div>
        </div>
      </div>
    </section>
  );
}
