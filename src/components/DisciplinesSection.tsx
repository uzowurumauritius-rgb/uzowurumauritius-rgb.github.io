import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../data/portfolio';

interface DisciplinesSectionProps {
  onNavigate: (selector: string) => void;
}

export function DisciplinesSection({ onNavigate }: DisciplinesSectionProps) {
  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="mx-auto w-full max-w-[1220px] px-5 pt-24 pb-16 sm:px-8 md:pt-32 md:pb-24 lg:px-12"
    >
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
            className="grid grid-cols-1 items-start gap-6 py-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14 lg:py-11"
          >
            <div>
              <h3 className="font-display text-[24px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[29px]">
                {item.title}
              </h3>

              <p className="mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[17px]">
                {item.description}
              </p>

              <p className="mt-4 text-[13px] font-medium text-[var(--ink-muted)]">
                {item.stack.join(' · ')}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-[var(--border-warm)] pt-5 lg:border-t-0 lg:pt-0">
              <div className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)] tabular-nums">
                {item.proofHeadline}
              </div>
              <p className="text-[14px] leading-[1.55] text-[var(--ink-secondary)]">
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
    </section>
  );
}
