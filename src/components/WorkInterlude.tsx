interface WorkInterludeProps {
  onNavigate: (selector: string) => void;
}

export function WorkInterlude({ onNavigate }: WorkInterludeProps) {
  return (
    <section
      id="work"
      aria-label="Selected Case Studies"
      className="work-interlude relative overflow-hidden px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <div className="mx-auto flex max-w-[1260px] flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="work-word-stage font-display flex select-none items-baseline justify-center gap-[0.06em] text-[clamp(5.2rem,20vw,15.5rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-[var(--ink-primary)]"
        >
          <span className="work-char inline-block">W</span>
          <span className="work-char inline-block text-[var(--accent-cobalt)]">o</span>
          <span className="work-char inline-block">r</span>
          <span className="work-char inline-block">k</span>
        </div>

        <p className="mt-6 text-[16px] font-medium text-[var(--ink-secondary)] sm:text-[18px]">
          Two shipped systems and one active build in public — inspect live below.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('#yajayo')}
            className="min-h-[44px] rounded-full bg-[var(--ink-primary)] px-6 py-2.5 text-[14px] font-semibold text-[var(--bg-warm)] hover:bg-[var(--accent-cobalt)]"
          >
            Jump to Yajayo
          </button>
          <button
            type="button"
            onClick={() => onNavigate('#remotion-stage')}
            className="min-h-[44px] rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-elevated)] px-6 py-2.5 text-[14px] font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
          >
            Jump to Remotion Stage
          </button>
          <button
            type="button"
            onClick={() => onNavigate('#logicstage')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-elevated)] px-6 py-2.5 text-[14px] font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" aria-hidden="true" />
            <span>In Progress: LogicStage</span>
          </button>
        </div>
      </div>
    </section>
  );
}
