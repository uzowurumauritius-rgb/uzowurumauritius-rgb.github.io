import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DisciplinesSection } from './components/DisciplinesSection';
import { WorkInterlude } from './components/WorkInterlude';
import { YajayoShowcase } from './components/YajayoShowcase';
import { RemotionStageShowcase } from './components/RemotionStageShowcase';
import { LogicStageWipShowcase } from './components/LogicStageWipShowcase';
import { ApproachAndFooter } from './components/ApproachAndFooter';
import { PROFILE } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(PROFILE.email);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  const handleNavigate = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -20, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateProgress = () => {
      setScrolled(window.scrollY > 48);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    if (reduced) {
      return () => {
        window.removeEventListener('scroll', updateProgress);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>('.work-char');
      if (chars.length === 4) {
        gsap.fromTo(
          chars,
          { y: 26, letterSpacing: '0.18em' },
          {
            y: 0,
            letterSpacing: '-0.055em',
            stagger: 0.06,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.work-interlude',
              start: 'top 85%',
              end: 'center 45%',
              scrub: 0.7,
            },
          }
        );
      }
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[var(--bg-warm)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent-cobalt)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Scroll reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[3px] bg-[var(--accent-cobalt)]"
        style={{ width: `${(scrollProgress * 100).toFixed(2)}%` }}
      />

      {/* Signature warm perimeter glow */}
      <div className="studio-vignette" aria-hidden="true" />

      {/* Screen-reader clipboard status */}
      <div className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${PROFILE.email} to clipboard.` : ''}
      </div>

      <Navbar copied={copied} scrolled={scrolled} onCopyEmail={handleCopyEmail} onNavigate={handleNavigate} />

      <main id="main-content">
        <Hero onNavigate={handleNavigate} onCopyEmail={handleCopyEmail} />
        <DisciplinesSection onNavigate={handleNavigate} />
        <WorkInterlude onNavigate={handleNavigate} />
        <YajayoShowcase />
        <RemotionStageShowcase />
        <LogicStageWipShowcase />
      </main>

      <ApproachAndFooter copied={copied} onCopyEmail={handleCopyEmail} />
    </div>
  );
}
