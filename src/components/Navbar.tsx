import { useState } from 'react';
import { Check, Copy, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  copied: boolean;
  scrolled: boolean;
  onCopyEmail: () => void;
  onNavigate: (selector: string) => void;
}

export function Navbar({ copied, scrolled, onCopyEmail, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (selector: string) => {
    setMobileOpen(false);
    onNavigate(selector);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-30 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-warm)] bg-[var(--bg-warm)]/88 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1340px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#work');
            }}
            className="text-[15px] font-medium text-[var(--ink-primary)]/85 hover:text-[var(--ink-primary)]"
          >
            Work
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#about');
            }}
            className="text-[15px] font-medium text-[var(--ink-primary)]/85 hover:text-[var(--ink-primary)]"
          >
            About
          </a>
        </nav>

        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNav('#top');
          }}
          className="font-display text-[20px] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[22px]"
        >
          {PROFILE.shortName}
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={copied ? 'Email copied to clipboard' : `Copy ${PROFILE.email} to clipboard`}
            className="hidden min-h-[44px] items-center gap-2.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-warm)]/85 px-4 py-2 text-[14px] font-medium text-[var(--ink-primary)] backdrop-blur-sm hover:border-[var(--border-warm-strong)] hover:bg-[var(--bg-elevated)] sm:inline-flex"
          >
            <span className="truncate max-w-[215px]">{PROFILE.email}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ink-primary)] px-2.5 py-1 text-[12px] font-semibold text-[var(--bg-warm)]">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-warm)] bg-[var(--bg-warm)]/90 text-[var(--ink-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="mx-5 mb-4 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-studio)] md:hidden"
        >
          <div className="flex flex-col gap-3">
            <a
              href="#yajayo"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#yajayo');
              }}
              className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-[16px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <span>Yajayo Case Study</span>
              <span className="text-[13px] font-normal text-[var(--ink-secondary)]">yajayo.com</span>
            </a>
            <a
              href="#remotion-stage"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#remotion-stage');
              }}
              className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-[16px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <span>Remotion Stage Study</span>
              <span className="text-[13px] font-normal text-[var(--ink-secondary)]">Open Source</span>
            </a>
            <a
              href="#logicstage"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#logicstage');
              }}
              className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-[16px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <span>LogicStage (In Progress)</span>
              <span className="text-[13px] font-normal text-[var(--ink-secondary)]">Waitlist</span>
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#about');
              }}
              className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-[16px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              Engineering Approach
            </a>
            <button
              type="button"
              onClick={() => {
                onCopyEmail();
              }}
              className="mt-1 flex min-h-[44px] items-center justify-between rounded-xl bg-[var(--ink-primary)] px-4 py-3 text-[14px] font-medium text-[var(--bg-warm)]"
            >
              <span>{PROFILE.email}</span>
              <span className="font-semibold text-[var(--glow-peach)]">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
