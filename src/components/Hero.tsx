import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_CYCLE_STATES, PROFILE } from '../data/portfolio';

interface HeroProps {
  onNavigate: (selector: string) => void;
  onCopyEmail: () => void;
}

export function Hero({ onNavigate, onCopyEmail }: HeroProps) {
  const [cycleIndex, setCycleIndex] = useState(0);
  const current = HERO_CYCLE_STATES[cycleIndex];

  const handlePillClick = () => {
    setCycleIndex((prev) => (prev + 1) % HERO_CYCLE_STATES.length);
  };

  const yajayoFocused = current.highlight === 'yajayo';
  const remotionFocused = current.highlight === 'remotion';
  const yajayoDimmed = current.highlight === 'remotion';
  const remotionDimmed = current.highlight === 'yajayo';

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="hero-atmosphere relative flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col items-center justify-center py-6 text-center md:py-8">
        <h1 className="font-display max-w-[1040px] text-[clamp(2.55rem,6.3vw,5.65rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[var(--ink-primary)]">
          Engineering products teams{' '}
          <button
            type="button"
            onClick={handlePillClick}
            aria-label={`Interactive keyword: ${current.word}. Activate to cycle engineering focus.`}
            style={{ transform: `rotate(${current.rotation}deg)` }}
            className="mx-1 inline-flex items-center justify-center rounded-full bg-[var(--accent-cobalt)] px-5 pb-2 pt-1 font-bold text-white shadow-[var(--shadow-pill)] hover:bg-[var(--accent-cobalt-hover)] hover:scale-[1.03] active:scale-[0.98] sm:mx-2 sm:px-7 sm:pb-2.5 sm:pt-1"
          >
            {current.word}
          </button>{' '}
          and trust
        </h1>

        <p className="mt-6 max-w-[610px] text-[17px] leading-[1.55] text-[var(--ink-secondary)] sm:text-[20px]">
          {PROFILE.role}. Two deep, real-world systems — Kenyan wealth infrastructure and
          open-source AI video synthesis.
        </p>

        <p
          aria-live="polite"
          className={`mt-3 text-[14px] font-medium text-[var(--accent-cobalt)] transition-opacity ${
            current.note ? 'min-h-[22px] opacity-100' : 'sr-only'
          }`}
        >
          {current.note}
        </p>

        <div className="mt-10 grid w-full max-w-[950px] grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-7">
          <button
            type="button"
            onClick={() => onNavigate('#yajayo')}
            className={`group flex min-h-[212px] flex-col justify-between rounded-[24px] bg-[var(--bg-stage)] p-6 text-left text-[var(--ink-on-dark)] shadow-[var(--shadow-studio)] hover:-translate-y-1 hover:shadow-[var(--shadow-studio-hover)] sm:p-7 ${
              yajayoFocused
                ? 'ring-2 ring-[var(--accent-cobalt)]'
                : yajayoDimmed
                  ? 'opacity-65'
                  : 'opacity-100'
            }`}
          >
            <div className="flex w-full items-center justify-between text-[13px] font-medium text-[var(--ink-on-dark-muted)]">
              <span>yajayo.com · Live Web App</span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-on-dark-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8">
              <div className="font-display text-[28px] font-bold tracking-[-0.03em] text-white sm:text-[31px]">
                Yajayo
              </div>
              <p className="mt-1.5 text-[15px] leading-[1.45] text-[var(--ink-on-dark-muted)]">
                Kenya-first wealth tracking, CBK bond net-yield math, and household projections.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#remotion-stage')}
            className={`group flex min-h-[212px] flex-col justify-between rounded-[24px] border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-6 text-left text-[var(--ink-primary)] shadow-[var(--shadow-studio)] hover:-translate-y-1 hover:shadow-[var(--shadow-studio-hover)] sm:p-7 ${
              remotionFocused
                ? 'ring-2 ring-[var(--accent-cobalt)]'
                : remotionDimmed
                  ? 'opacity-65'
                  : 'opacity-100'
            }`}
          >
            <div className="flex w-full items-center justify-between text-[13px] font-medium text-[var(--ink-secondary)]">
              <span>Open Source · MIT · 8 AI Skills</span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cobalt)]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8">
              <div className="font-display text-[28px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[31px]">
                Remotion Stage
              </div>
              <p className="mt-1.5 text-[15px] leading-[1.45] text-[var(--ink-secondary)]">
                Frame-synced 1080p Remotion animated explainers across code, math, and physics.
              </p>
            </div>
          </button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 pt-4 text-[14px] text-[var(--ink-secondary)]">
        <span>Software &amp; AI Systems Engineer</span>

        <button
          type="button"
          onClick={() => onNavigate('#disciplines')}
          className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[var(--ink-primary)] hover:text-[var(--accent-cobalt)]"
        >
          <span>Click a study or scroll smoothly</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline"
          >
            Email
          </button>
        </div>
      </div>
    </section>
  );
}
