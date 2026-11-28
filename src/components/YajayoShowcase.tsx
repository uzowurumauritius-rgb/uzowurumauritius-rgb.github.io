import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { CBK_BOND_OFFERS, PROFILE } from '../data/portfolio';

function formatKes(amount: number): string {
  return `KES ${Math.round(amount).toLocaleString('en-KE')}`;
}

export function YajayoShowcase() {
  const [selectedBondIndex, setSelectedBondIndex] = useState(0);
  const [principalKes, setPrincipalKes] = useState(1200000);
  const [horizonYears, setHorizonYears] = useState(5);
  const [reinvestCoupons, setReinvestCoupons] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const bond = CBK_BOND_OFFERS[selectedBondIndex];

  const model = useMemo(() => {
    const netYieldPct = bond.grossYieldPct * (1 - bond.whtRate);
    const netRate = netYieldPct / 100;
    const annualIncome = principalKes * netRate;

    const points: { year: number; compounded: number; simple: number }[] = [];
    for (let y = 0; y <= horizonYears; y += 1) {
      const compounded = principalKes * Math.pow(1 + netRate / 2, 2 * y);
      const simple = principalKes * (1 + netRate * y);
      points.push({ year: y, compounded, simple });
    }

    const finalPoint = points[points.length - 1];
    const displayedEnd = reinvestCoupons ? finalPoint.compounded : finalPoint.simple;
    const reinvestmentDelta = finalPoint.compounded - finalPoint.simple;

    return {
      netYieldPct,
      annualIncome,
      displayedEnd,
      reinvestmentDelta,
      points,
      maxVal: Math.max(...points.map((p) => p.compounded)),
    };
  }, [bond, principalKes, horizonYears, reinvestCoupons]);

  const chartPaths = useMemo(() => {
    const w = 540;
    const h = 210;
    const padX = 24;
    const padY = 24;
    const usableW = w - padX * 2;
    const usableH = h - padY * 2;
    const minVal = principalKes * 0.92;
    const range = Math.max(1, model.maxVal - minVal);

    const toCoord = (idx: number, val: number) => {
      const x = padX + (idx / Math.max(1, model.points.length - 1)) * usableW;
      const y = h - padY - ((val - minVal) / range) * usableH;
      return { x, y };
    };

    const compCoords = model.points.map((p, i) => toCoord(i, p.compounded));
    const simpleCoords = model.points.map((p, i) => toCoord(i, p.simple));

    const toPath = (coords: { x: number; y: number }[]) =>
      coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');

    const areaPath = `${toPath(compCoords)} L ${compCoords[compCoords.length - 1].x.toFixed(1)} ${(h - padY).toFixed(1)} L ${compCoords[0].x.toFixed(1)} ${(h - padY).toFixed(1)} Z`;

    return {
      w,
      h,
      compPath: toPath(compCoords),
      simplePath: toPath(simpleCoords),
      areaPath,
      lastComp: compCoords[compCoords.length - 1],
      lastSimple: simpleCoords[simpleCoords.length - 1],
    };
  }, [model, principalKes]);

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
      id="yajayo"
      aria-labelledby="yajayo-heading"
      className="mx-auto w-full max-w-[1260px] px-5 py-14 sm:px-8 md:py-20 lg:px-12"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2
            id="yajayo-heading"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            Yajayo
          </h2>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[14px] font-medium text-[var(--ink-secondary)]">
            <span>yajayo.com</span>
            <span aria-hidden="true">·</span>
            <span>Vue 3 · FastAPI · PostgreSQL</span>
            <span aria-hidden="true">·</span>
            <span>Kenya-First Wealth Platform</span>
          </div>
        </div>

        <a
          href={PROFILE.yajayoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-[var(--accent-cobalt)] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[var(--accent-cobalt-hover)] md:self-auto"
        >
          <span>Visit yajayo.com</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive KES Simulator */}
      <div className="mt-8 overflow-hidden rounded-[28px] bg-[var(--bg-stage)] text-[var(--ink-on-dark)] shadow-[var(--shadow-studio)]">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Controls */}
          <div className="flex flex-col justify-between border-b border-[var(--border-dark)] p-5 sm:p-8 lg:border-b-0 lg:border-r">
            <div>
              <fieldset>
                <legend className="text-[14px] font-semibold text-white">
                  Kenyan Treasury Bond Offer (CBK)
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CBK_BOND_OFFERS.map((offer, idx) => {
                    const active = idx === selectedBondIndex;
                    return (
                      <button
                        key={offer.code}
                        type="button"
                        onClick={() => setSelectedBondIndex(idx)}
                        aria-pressed={active}
                        className={`rounded-2xl border p-3.5 text-left ${
                          active
                            ? 'border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)]/18 text-white'
                            : 'border-[var(--border-dark)] bg-[var(--bg-stage-panel)] text-[var(--ink-on-dark-muted)] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-mono-data whitespace-nowrap text-[12.5px] font-semibold text-white">
                            {offer.code}
                          </span>
                          <span
                            className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${
                              offer.whtRate === 0
                                ? 'bg-[#19a974]/20 text-[#6ee7b7]'
                                : 'bg-[#f5b942]/20 text-[#fde68a]'
                            }`}
                          >
                            {offer.category}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-baseline justify-between font-mono-data text-[12px]">
                          <span>Gross {offer.grossYieldPct.toFixed(2)}%</span>
                          <span className="text-[var(--glow-peach)]">
                            Net {(offer.grossYieldPct * (1 - offer.whtRate)).toFixed(2)}%
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <p className="mt-3.5 text-[13px] leading-[1.5] text-[var(--ink-on-dark-muted)]">
                {bond.note}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-[13px]">
                    <label htmlFor="yajayo-principal" className="font-medium text-[var(--ink-on-dark-muted)]">
                      Allocation Principal
                    </label>
                    <span className="font-mono-data font-semibold text-white">
                      {formatKes(principalKes)}
                    </span>
                  </div>
                  <input
                    id="yajayo-principal"
                    type="range"
                    min={250000}
                    max={5000000}
                    step={50000}
                    value={principalKes}
                    onChange={(e) => setPrincipalKes(Number(e.target.value))}
                    className="studio-slider mt-2.5 w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono-data text-[11px] text-[var(--ink-on-dark-muted)]">
                    <span>KES 250,000</span>
                    <span>KES 5,000,000</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[13px]">
                    <label htmlFor="yajayo-horizon" className="font-medium text-[var(--ink-on-dark-muted)]">
                      What-If Projection Horizon
                    </label>
                    <span className="font-mono-data font-semibold text-white">
                      {horizonYears} {horizonYears === 1 ? 'Year' : 'Years'}
                    </span>
                  </div>
                  <input
                    id="yajayo-horizon"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={horizonYears}
                    onChange={(e) => setHorizonYears(Number(e.target.value))}
                    className="studio-slider mt-2.5 w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono-data text-[11px] text-[var(--ink-on-dark-muted)]">
                    <span>1 yr</span>
                    <span>5 yrs</span>
                    <span>10 yrs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-stage-panel)] px-4 py-3.5">
              <div>
                <div className="text-[14px] font-semibold text-white">
                  Reinvest semi-annual coupons
                </div>
                <div className="text-[12px] text-[var(--ink-on-dark-muted)]">
                  Compare compounding vs. simple coupon payout
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={reinvestCoupons}
                onClick={() => setReinvestCoupons((prev) => !prev)}
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full p-1 ${
                  reinvestCoupons ? 'bg-[var(--accent-cobalt)]' : 'bg-white/20'
                }`}
              >
                <span className="sr-only">Toggle coupon reinvestment</span>
                <span
                  className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    reinvestCoupons ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Trajectory Output */}
          <div className="flex flex-col justify-between p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-stage-panel)] p-4">
                <div className="text-[12px] text-[var(--ink-on-dark-muted)]">
                  Projected Value (Year {horizonYears})
                </div>
                <div className="font-display mt-1 text-[28px] font-bold tracking-[-0.03em] text-white tabular-nums">
                  {formatKes(model.displayedEnd)}
                </div>
                <div className="mt-1 text-[12px] text-[var(--glow-peach)]">
                  {reinvestCoupons ? 'With coupon reinvestment' : 'Simple payout (no reinvestment)'}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-stage-panel)] p-4">
                <div className="text-[12px] text-[var(--ink-on-dark-muted)]">
                  12-Month Projected Net Income
                </div>
                <div className="font-display mt-1 text-[28px] font-bold tracking-[-0.03em] text-[#6ee7b7] tabular-nums">
                  {formatKes(model.annualIncome)}
                </div>
                <div className="mt-1 font-mono-data text-[12px] text-[var(--ink-on-dark-muted)]">
                  After-tax net yield: {model.netYieldPct.toFixed(2)}% / yr
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-stage-panel)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="font-medium text-white">Net-Worth Trajectory Comparison</span>
                <div className="flex items-center gap-4 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--glow-peach)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--glow-peach)]" aria-hidden="true" />
                    Reinvested
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#93c5fd]">
                    <span className="h-2 w-2 rounded-full bg-[#60a5fa]" aria-hidden="true" />
                    Simple Payout
                  </span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${chartPaths.w} ${chartPaths.h}`}
                role="img"
                aria-label={`Projected portfolio curve over ${horizonYears} years reaching ${formatKes(model.displayedEnd)}`}
                className="mt-4 aspect-[540/210] h-auto w-full"
              >
                <defs>
                  <linearGradient id="yajayoArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffbc95" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ffbc95" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[40, 100, 160].map((yLine) => (
                  <line
                    key={yLine}
                    x1="24"
                    y1={yLine}
                    x2={chartPaths.w - 24}
                    y2={yLine}
                    stroke="rgba(250,246,239,0.08)"
                    strokeDasharray="4 4"
                  />
                ))}

                <path d={chartPaths.areaPath} fill="url(#yajayoArea)" />
                <path
                  d={chartPaths.simplePath}
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth={reinvestCoupons ? '2.25' : '3.5'}
                  strokeDasharray={reinvestCoupons ? '6 5' : undefined}
                  strokeLinecap="round"
                />
                <path
                  d={chartPaths.compPath}
                  fill="none"
                  stroke="#ffbc95"
                  strokeWidth={reinvestCoupons ? '3.5' : '2'}
                  strokeOpacity={reinvestCoupons ? 1 : 0.4}
                  strokeLinecap="round"
                />

                <circle
                  cx={reinvestCoupons ? chartPaths.lastComp.x : chartPaths.lastSimple.x}
                  cy={reinvestCoupons ? chartPaths.lastComp.y : chartPaths.lastSimple.y}
                  r="6.5"
                  fill="#faf6ef"
                  stroke="#2e54fe"
                  strokeWidth="3"
                />
              </svg>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-dark)] pt-3 font-mono-data text-[12px]">
                <span className="text-[var(--ink-on-dark-muted)]">
                  ISIN {bond.isin} · Min CBK Bid {formatKes(bond.minBidKes)}
                </span>
                <span className="text-[var(--glow-peach)]">
                  Compounding delta: +{formatKes(model.reinvestmentDelta)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[12px] text-[var(--ink-on-dark-muted)]">
              Interactive demo using sample KES portfolio figures and Kenyan CBK withholding tax rules.
            </p>
          </div>
        </div>
      </div>

      {/* Live Shipped Product Captures (Visible proof sheet) */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <figure className="overflow-hidden rounded-[24px] border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-4 shadow-[var(--shadow-studio)] sm:p-5">
          <div className="relative overflow-hidden rounded-2xl bg-[#0f1419]">
            <video
              ref={videoRef}
              src="/media/yajayo-preview.mp4"
              poster="/media/yajayo-poster.webp"
              autoPlay
              loop
              muted
              playsInline
              className="block h-auto w-full"
            />
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={videoPlaying ? 'Pause Yajayo app recording' : 'Play Yajayo app recording'}
              className="absolute bottom-3 right-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--bg-stage)]/90 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur-sm hover:bg-[var(--accent-cobalt)]"
            >
              {videoPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{videoPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>
          <figcaption className="mt-3.5 text-[13px] leading-[1.5] text-[var(--ink-secondary)]">
            Live recording of <strong className="font-semibold text-[var(--ink-primary)]">yajayo.com</strong> showing multi-asset net-worth progression and portfolio allocation in KES.
          </figcaption>
        </figure>

        <figure className="overflow-hidden rounded-[24px] border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-4 shadow-[var(--shadow-studio)] sm:p-5">
          <div className="overflow-hidden rounded-2xl bg-[#0f1419]">
            <img
              src="/media/yajayo-bonds.webp"
              alt="Live Yajayo CBK Treasury bond offers and asset valuations table with IFB Tax-Free and FXD 10% WHT tags"
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-3.5 text-[13px] leading-[1.5] text-[var(--ink-secondary)]">
            Live Central Bank of Kenya Treasury bond listings inside Yajayo with tax-free IFB and 10% WHT FXD yield comparison.
          </figcaption>
        </figure>
      </div>

      {/* Editorial Dossier */}
      <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[var(--border-warm)] pb-14 md:grid-cols-3 md:gap-10">
        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Challenge
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Kenyan individual investors and households track Treasury bonds, money-market funds,
            listed securities, bank balances, and property across scattered spreadsheets — with no
            clean way to see consolidated net worth over time in KES or compare after-tax CBK yields.
          </p>
        </div>

        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Architecture
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Built with Vue 3, FastAPI, and PostgreSQL strictly as a tracking, planning, and analysis
            platform. Includes valuation history, multi-currency conversion, WHT-aware CBK bond
            comparison, 12-month projected income, what-if reinvestment simulations, household
            invites, and CSV bulk imports.
          </p>
        </div>

        <div>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Role
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            Sole full-stack product engineer — architected the relational valuation data model,
            financial calculation engine, Vue SPA dashboards, automated tests, and production
            deployment at{' '}
            <a
              href={PROFILE.yajayoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
            >
              yajayo.com
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
