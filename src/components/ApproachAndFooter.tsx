import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { ENGINEERING_PRINCIPLES, PROFILE, SITE_CREDITS } from '../data/portfolio';

interface ApproachAndFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ApproachAndFooter({ copied, onCopyEmail }: ApproachAndFooterProps) {
  return (
    <>
      <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto w-full max-w-[1220px] px-5 pt-20 pb-20 sm:px-8 md:pt-28 md:pb-28 lg:px-12"
      >
        <div className="max-w-[820px]">
          <h2
            id="about-heading"
            className="font-display text-[clamp(2.15rem,5vw,4.15rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            Good engineering takes judgment — working with me compounds it.
          </h2>
          <p className="mt-6 max-w-[62ch] text-[18px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[20px]">
            I&apos;m {PROFILE.fullName}, a product-minded software &amp; AI systems engineer. Teams
            bring me in when they want someone who can think through the domain model, write the
            backend and AI pipelines, and obsess over the frontend until it feels effortless.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-[var(--border-warm)] pt-12 md:grid-cols-2">
          {ENGINEERING_PRINCIPLES.map((principle) => (
            <div key={principle.title} className="border-t border-[var(--border-warm)] pt-5 md:border-t-0 md:pt-0">
              <h3 className="font-display text-[21px] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--ink-primary)]">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
                {principle.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] px-6 py-4">
          <span className="text-[14px] font-medium text-[var(--ink-secondary)]">
            Portfolio engineered with:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {SITE_CREDITS.map((credit) => (
              <span
                key={credit}
                className="rounded-full bg-[var(--bg-subtle)] px-3.5 py-1 text-[13px] font-medium text-[var(--ink-primary)]"
              >
                {credit}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="contact"
        aria-labelledby="contact-heading"
        className="footer-atmosphere border-t border-[var(--border-warm)] px-5 pt-24 pb-12 sm:px-8 md:pt-32 lg:px-12"
      >
        <div className="mx-auto max-w-[1220px]">
          <div className="max-w-[820px]">
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.45rem,6vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--ink-primary)]"
            >
              Let&apos;s build something people remember.
            </h2>
            <p className="mt-5 max-w-[56ch] text-[18px] leading-[1.55] text-[var(--ink-secondary)] sm:text-[20px]">
              Available for full-time roles and high-impact contract builds with startup founders
              and product engineering teams.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[var(--accent-cobalt)] px-7 py-3.5 text-[16px] font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-[var(--accent-cobalt-hover)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Start a conversation</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-elevated)] px-6 py-3.5 text-[15px] font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)]"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-[var(--ink-secondary)]" aria-hidden="true" />
                )}
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-warm)]/80 px-5 py-3.5 text-[15px] font-semibold text-[var(--ink-primary)] hover:border-[var(--border-warm-strong)]"
              >
                <span>GitHub {PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-4 border-t border-[var(--border-warm)] pt-8 text-[14px] text-[var(--ink-secondary)] sm:flex-row sm:items-end">
            <div>
              <div className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-none tracking-[-0.035em] text-[var(--ink-primary)]">
                {PROFILE.fullName}
              </div>
              <div className="mt-2">{PROFILE.role}</div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.yajayoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:text-[var(--ink-primary)] hover:underline"
              >
                yajayo.com
              </a>
              <a
                href={PROFILE.remotionRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:text-[var(--ink-primary)] hover:underline"
              >
                remotion-stage
              </a>
              <a
                href={PROFILE.logicstageWaitlistUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:text-[var(--ink-primary)] hover:underline"
              >
                logicstage
              </a>
              <span className="tabular-nums">{PROFILE.year}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
