import { useEffect, useMemo, useState } from 'react';

const SHOPIFY_APP_URL = 'https://apps.shopify.com/order-merging';
const SUPPORT_MAILTO = 'mailto:support@briocommerce.com';
const PRIVACY_URL = 'https://ordermerging.com/privacy';
const TERMS_URL = 'https://ordermerging.com/terms';

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#rules', label: 'Rules' },
  { href: '#ai', label: 'AI & MCP' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="toggle"
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

const HERO_ORDERS = [
  { id: '#1019', time: '9:14 AM · 1 item', color: '#f0a07a' },
  { id: '#1020', time: '11:02 AM · 2 items', color: '#e38ab0' },
  { id: '#1021', time: '4:37 PM · 1 item', color: '#b7a4ea' },
];

function HeroPreview() {
  const [step, setStep] = useState(0);
  const [refundShipping, setRefundShipping] = useState(true);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = reduced
      ? [window.setTimeout(() => setStep(3), 0)]
      : [
          window.setTimeout(() => setStep(0), 0),
          window.setTimeout(() => setStep(1), 500),
          window.setTimeout(() => setStep(2), 1400),
          window.setTimeout(() => setStep(3), 2300),
        ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [replay]);

  return (
    <div className="obsidian-grid relative overflow-hidden rounded-[28px] p-5 shadow-[0_30px_80px_rgba(17,17,19,0.28)] sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-white/70">
          <span className="live-dot h-2 w-2 rounded-full bg-ember" />
          LIVE AUTO-MERGE · AVA MARTIN
        </p>
        <button
          type="button"
          onClick={() => setReplay((value) => value + 1)}
          className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold text-white/70 transition hover:border-white/25 hover:text-white"
        >
          Replay
        </button>
      </div>
      <div className="relative grid items-center gap-5 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="space-y-3">
          {HERO_ORDERS.map((order, index) => (
            <div
              key={order.id}
              className={`flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-3 py-3 transition duration-500 ${
                step > index ? 'translate-x-1 opacity-100' : 'opacity-70'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 shrink-0 rounded-xl" style={{ background: order.color }} />
                <div>
                  <p className="text-sm font-bold text-white">{order.id}</p>
                  <p className="text-xs text-white/50">{order.time}</p>
                </div>
              </div>
              <span className="rounded-full bg-[#1f3d2a] px-2.5 py-1 text-[11px] font-bold text-[#86efac]">Paid</span>
            </div>
          ))}
        </div>
        <div
          className={`relative z-10 overflow-hidden rounded-[22px] bg-white p-5 text-ink shadow-xl transition duration-500 ${
            step >= 3 ? 'float-in opacity-100' : 'opacity-40'
          }`}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-muted">Merged shipment</p>
            <span className="whitespace-nowrap rounded-full bg-[#fff1ea] px-2 py-1 text-[11px] font-bold text-ember">
              AI Verified
            </span>
          </div>
          <p className="text-lg font-extrabold tracking-tight">#1021</p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <p className="whitespace-nowrap text-4xl font-extrabold tracking-tight">3 → 1</p>
            <p className="pb-1 text-right text-xs font-semibold text-muted">one box, one label</p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#efeae3] pt-3 text-sm">
            <span className="text-muted">Shipping saved</span>
            <span className="font-extrabold text-save">$22.00</span>
          </div>
          <div className="mt-3 rounded-2xl bg-[#f7fbf8] px-3 py-3">
            <p className="whitespace-nowrap text-[12px] font-bold leading-6 text-save sm:text-[13px]">
              Health check: Revenue · Stock · Label ✓
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#faf9f7] px-3 py-2.5">
            <span className="text-sm font-semibold">Refund extra shipping</span>
            <Toggle checked={refundShipping} onChange={setRefundShipping} label="Refund extra shipping" />
          </div>
          <p className="mt-2 text-xs text-muted">
            {refundShipping
              ? 'Duplicate shipping is refunded to Ava after the merge.'
              : 'Shipping stays as charged. You can refund it later.'}
          </p>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-muted">#1019 · #1020</span>
            <span className="font-bold text-save">Archived ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const HERO_POINTS = [
  'Free manual merges',
  'One flat plan for automated & AI merges (never priced by volume)',
  '1-click, Autopilot, or rules',
  'Order notes, tags & Shopify Flow',
  'Zero duplicate revenue',
];

function Hero() {
  return (
    <section id="top" className="site-grid relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
        <div>
          <div className="mb-5 flex flex-nowrap items-center gap-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#eef7fb] px-2.5 py-1.5 text-[11px] font-bold text-[#0b6a94] sm:px-3 sm:text-xs">
              <img src={asset('built-for-shopify-diamond.svg')} alt="" className="h-3.5 w-3.5" />
              Built for Shopify
            </span>
            <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#fff1ea] px-2.5 py-1.5 text-[11px] font-bold text-ember sm:px-3 sm:text-xs">
              AI-Powered
            </span>
          </div>
          <h1 className="max-w-xl text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink sm:text-6xl">
            Merge orders
            <span className="mt-1 block text-ember">on Autopilot.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted sm:text-xl">Stop paying twice to ship to the same buyer.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={SHOPIFY_APP_URL} className="btn-primary inline-flex" target="_blank" rel="noreferrer">
              Install Free on Shopify
            </a>
            <a href="#calculator" className="btn-secondary inline-flex">
              Calculate your savings
            </a>
          </div>
          <ul className="mt-8 space-y-3">
            {HERO_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] font-semibold text-ink">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff1ea] text-[11px] font-extrabold text-ember">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <HeroPreview />
      </div>
    </section>
  );
}

const FEATURE_CHIPS = [
  'Zero duplicate revenue',
  'Shopify Flow ready',
  'Order notes & tags',
  'Auto-refund shipping',
  'Unified tracking',
  'Merge history',
];
const CHART_BARS = [28, 34, 31, 42, 48, 46, 58, 63, 71, 78, 86, 100];

function Features() {
  return (
    <section id="features" className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.18em] text-muted">WHY SELLERS CHOOSE ORDER MERGING</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
          Less shipping cost. Zero manual work.
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Same buyer, same address, one shipment. Order Merging keeps the rest of the order intact.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <article className="card-lift relative overflow-hidden rounded-[28px] bg-obsidian p-6 text-white md:col-span-4 md:row-span-2">
            <div className="absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(circle_at_bottom_right,rgba(226,106,59,0.55),transparent_62%)]" />
            <p className="relative text-[11px] font-bold tracking-[0.16em] text-white/55">BUILT FOR REAL MARGINS</p>
            <h3 className="relative mt-8 text-3xl font-extrabold leading-tight tracking-[-0.04em]">
              $9/mo flat.
              <span className="block text-ember">Unlimited merges.</span>
            </h3>
            <div className="relative mt-16 flex items-center gap-2">
              <img src={asset('order-merging-icon.jpg')} alt="" className="h-8 w-8 rounded-lg object-cover" />
              <span className="font-bold">Order Merging</span>
            </div>
          </article>
          <article className="card-lift rounded-[28px] bg-white p-6 hairline md:col-span-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-4xl font-extrabold tracking-tight text-ember">Multi → 1</p>
                <p className="mt-1 text-lg font-bold text-ink">one shipment</p>
              </div>
              <div className="grid flex-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURE_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full bg-[#faf9f7] px-3 py-2 text-sm font-semibold text-ink hairline"
                  >
                    <span className="text-ember">◉</span>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </article>
          <article className="card-lift rounded-[28px] bg-white p-6 hairline md:col-span-4">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1ea] text-ember">✉</span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
              Real people
              <span className="block text-ember">on chat</span>
            </h3>
            <p className="mt-2 text-sm text-muted">Fast support from the team.</p>
          </article>
          <article className="card-lift rounded-[28px] bg-white p-6 hairline md:col-span-4">
            <h3 className="text-3xl font-extrabold leading-tight tracking-[-0.04em]">
              One flat plan
              <span className="block text-ember">for all order volumes.</span>
            </h3>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink">
              <span className="text-ember">+</span> No volume tiers
            </p>
          </article>
          <div className="grid gap-4 md:col-span-4">
            <article className="card-lift rounded-[28px] bg-white p-5 hairline">
              <p className="text-4xl font-extrabold tracking-tight text-ember">1 min</p>
              <p className="font-bold text-ink">setup</p>
            </article>
            <article className="card-lift flex items-center justify-center rounded-[28px] bg-white p-5 hairline">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#12324a] px-4 py-2 text-sm font-bold text-white">
                <img src={asset('built-for-shopify-diamond.svg')} alt="" className="h-4 w-4" />
                Built for Shopify
              </span>
            </article>
          </div>
          <article className="card-lift rounded-[28px] bg-white p-6 hairline md:col-span-4">
            <h3 className="text-xl font-extrabold tracking-tight">
              Shopify Flow <span className="text-ember">hold template</span>
            </h3>
            <p className="mt-1 text-sm text-muted">Hold orders before fulfillment</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#fff1ea] px-3 py-1.5 text-xs font-bold text-ember">Hold 2h</span>
              <span className="text-muted">→</span>
              <span className="rounded-full bg-[#fff1ea] px-3 py-1.5 text-xs font-bold text-ember">Merge</span>
              <span className="text-muted">→</span>
              <span className="rounded-full bg-obsidian px-3 py-1.5 text-xs font-bold text-white">Release ✓</span>
            </div>
          </article>
          <article className="card-lift rounded-[28px] bg-white p-6 hairline md:col-span-4">
            <h3 className="text-xl font-extrabold tracking-tight">
              Ask your <span className="text-ember">AI</span> about your orders
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Claude', 'ChatGPT', 'Sidekick'].map((name) => (
                <span key={name} className="rounded-full bg-[#faf9f7] px-3 py-1.5 text-sm font-bold hairline">
                  {name}
                </span>
              ))}
            </div>
          </article>
          <article className="card-lift rounded-[28px] bg-white p-6 hairline md:col-span-8">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-extrabold tracking-tight">
                Analytics
                <span className="block text-ember">built in</span>
              </h3>
              <p className="text-right text-xs text-muted">
                Shipping saved last 30 days
                <span className="mt-1 block text-sm font-extrabold text-save">$1,482</span>
              </p>
            </div>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-muted">Example dashboard</p>
            <div className="mt-4 flex h-20 items-end gap-1.5">
              {CHART_BARS.map((height, index) => (
                <span
                  key={index}
                  className={`flex-1 rounded-t-md ${index > 8 ? 'bg-ember' : 'bg-[#f3c2ae]'}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-bold text-muted">
              <span>W1</span>
              <span>W2</span>
              <span>W3</span>
              <span>W4</span>
            </div>
          </article>
          <article className="card-lift relative overflow-hidden rounded-[28px] bg-obsidian p-6 text-white md:col-span-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(226,106,59,0.5),transparent_60%)]" />
            <div className="relative">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">▣</span>
              <p className="mt-6 text-5xl font-extrabold tracking-tight text-ember">Free</p>
              <p className="text-xl font-bold">manual merges</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function formatUsd(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value >= 100 ? 0 : 2,
  }).format(value);
}

function RangeField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-ink">{label}</span>
        <span className="rounded-full bg-[#fff1ea] px-3 py-1 text-sm font-extrabold text-ember">{display}</span>
      </span>
      <input
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span className="mt-2 flex justify-between text-xs font-semibold text-muted">
        <span>{min.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </span>
    </label>
  );
}

function Readout({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-3">
      <p className="text-sm text-white/65">{label}</p>
      <p className={`text-2xl font-extrabold tracking-tight ${accent ? 'text-ember' : 'text-white'}`}>{value}</p>
    </div>
  );
}

function Calculator() {
  const [monthlyOrders, setMonthlyOrders] = useState(1200);
  const [repeatRate, setRepeatRate] = useState(6);
  const [labelCost, setLabelCost] = useState(11);
  const totals = useMemo(() => {
    const labelsAvoided = (repeatRate / 100) * monthlyOrders / 2;
    const monthlySaved = labelsAvoided * labelCost;
    const annualSaved = monthlySaved * 12;
    return {
      labelsAvoided,
      monthlySaved,
      annualSaved,
      netAnnual: annualSaved - 108,
      mergesToPay: Math.max(1, Math.ceil(9 / labelCost)),
    };
  }, [monthlyOrders, repeatRate, labelCost]);

  return (
    <section id="calculator" className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-white p-6 hairline sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-muted">SHIPPING SAVINGS</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">Calculate your savings</h2>
          <p className="mt-3 text-muted">
            Estimate how much extra postage you can avoid when the same buyer places more than one order before you ship.
            This is a planning estimate, not a guarantee.
          </p>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-7">
            <RangeField
              label="Monthly orders"
              value={monthlyOrders}
              min={100}
              max={20000}
              step={50}
              display={monthlyOrders.toLocaleString()}
              onChange={setMonthlyOrders}
            />
            <RangeField
              label="Orders from repeat or same-day buyers"
              value={repeatRate}
              min={1}
              max={15}
              step={0.5}
              display={`${repeatRate}%`}
              onChange={setRepeatRate}
            />
            <RangeField
              label="Average shipping label cost"
              value={labelCost}
              min={4}
              max={35}
              step={1}
              display={formatUsd(labelCost)}
              onChange={setLabelCost}
            />
            <p className="text-sm text-muted">
              Assumes those repeat orders usually arrive in pairs, so each merge avoids one extra label.
            </p>
          </div>
          <div className="rounded-[28px] bg-obsidian p-6 text-white">
            <p className="text-xs font-bold tracking-[0.16em] text-white/55">LIVE READOUT</p>
            <div className="mt-5 space-y-4">
              <Readout label="Estimated monthly shipping saved" value={formatUsd(totals.monthlySaved)} />
              <Readout label="Annual shipping saved" value={formatUsd(totals.annualSaved)} />
              <Readout label="Net vs. the $9/month Pro plan" value={formatUsd(totals.netAnnual)} accent />
            </div>
            <p className="mt-6 rounded-2xl bg-white/8 px-4 py-3 text-sm font-semibold text-[#86efac]">
              {totals.mergesToPay === 1
                ? 'Pays for itself after 1 merged order.'
                : `Pays for itself after ${totals.mergesToPay} merged orders.`}
            </p>
            <p className="mt-3 text-xs text-white/50">
              About {Math.round(totals.labelsAvoided).toLocaleString()} extra labels avoided each month at these settings.
            </p>
            <a href={SHOPIFY_APP_URL} className="btn-primary mt-6 inline-flex w-full" target="_blank" rel="noreferrer">
              Install Free on Shopify
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? 'border-[#e6e1d8] bg-[#faf9f7]/90 backdrop-blur-md' : 'border-transparent bg-[#faf9f7]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={asset('order-merging-icon.jpg')} alt="" className="h-9 w-9 rounded-xl object-cover hairline" />
          <span className="whitespace-nowrap text-[15px] font-extrabold tracking-tight text-ink">Order Merging</span>
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={SHOPIFY_APP_URL}
            className="btn-primary hidden !px-4 !py-2.5 text-sm sm:inline-flex"
            target="_blank"
            rel="noreferrer"
          >
            Install Free on Shopify
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e6e1d8] bg-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-4 bg-ink transition ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-4 bg-ink transition ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-4 bg-ink transition ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-[#e6e1d8] bg-[#faf9f7] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-2 py-2 text-base font-semibold text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={SHOPIFY_APP_URL}
              className="btn-primary mt-2 inline-flex text-sm"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Install Free on Shopify
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

const WAIT_OPTIONS = ['15 min', '30 min', '1 hour'];
const STOP_OPTIONS = ['2 hours', '4 hours', '8 hours'];
const UNIT_OPTIONS = ['5 units', '10 units', '20 units'];

function OptionPills({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <span className="inline-flex flex-wrap gap-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-lg px-2.5 py-1 text-sm font-extrabold ${
            option === value ? 'bg-white text-ink shadow-sm hairline' : 'text-muted hover:text-ink'
          }`}
        >
          {option}
        </button>
      ))}
    </span>
  );
}

function Stepper({
  label,
  value,
  onChange,
  min,
  max,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#fff1ea] px-2 py-1 text-xs font-extrabold text-ember">
      {label}
      <button type="button" className="px-1" onClick={() => onChange(Math.max(min, value - 1))} aria-label={`Decrease ${label}`}>
        −
      </button>
      {value}
      <button type="button" className="px-1" onClick={() => onChange(Math.min(max, value + 1))} aria-label={`Increase ${label}`}>
        +
      </button>
    </span>
  );
}

function Rules() {
  const [wait, setWait] = useState('15 min');
  const [stopAfter, setStopAfter] = useState('4 hours');
  const [units, setUnits] = useState('10 units');
  const [minOrders, setMinOrders] = useState(2);
  const [maxOrders, setMaxOrders] = useState(5);
  const [delayCancel, setDelayCancel] = useState(true);
  const [thresholdOn, setThresholdOn] = useState(true);
  const [mergedTotal, setMergedTotal] = useState(118);
  const [threshold, setThreshold] = useState(100);
  const [discountsOn, setDiscountsOn] = useState(true);
  const [notesOn, setNotesOn] = useState(true);
  const [tagsOn, setTagsOn] = useState(true);
  const unlocked = thresholdOn && mergedTotal >= threshold;
  const progress = Math.min(100, Math.round((mergedTotal / Math.max(threshold, 1)) * 100));
  const tags = useMemo(
    () => [
      { label: 'merged-order', className: 'bg-[#fff1ea] text-ember' },
      { label: 'vip-customer', className: 'bg-[#efe9ff] text-[#6d4aff]' },
      { label: 'priority-ship', className: 'bg-[#fff6d8] text-[#9a6b00]' },
      { label: 'exclude-tag', className: 'bg-[#eceae6] text-muted' },
    ],
    [],
  );

  return (
    <section id="rules" className="site-grid px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Fine-tune every <span className="text-ember">merge rule.</span>
          </h2>
          <p className="mt-3 text-muted">Protect your discounts, fulfillment timing, and VIP tags automatically.</p>
        </div>
        <div className="mt-8 rounded-[32px] bg-white p-5 hairline sm:p-6">
          <p className="text-[11px] font-bold tracking-[0.16em] text-muted">COLLECTION WINDOWS & LIMITS</p>
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-[22px] bg-[#faf9f7] p-4 text-sm font-semibold hairline">
            <span>Wait</span>
            <OptionPills options={WAIT_OPTIONS} value={wait} onChange={setWait} />
            <span>before collecting</span>
            <span className="text-muted">→</span>
            <span>Stop after</span>
            <OptionPills options={STOP_OPTIONS} value={stopAfter} onChange={setStopAfter} />
            <span>or</span>
            <OptionPills options={UNIT_OPTIONS} value={units} onChange={setUnits} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-[22px] bg-[#faf9f7] p-4 hairline">
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold">Orders allowed per merge</p>
                <div className="flex gap-2">
                  <Stepper label="Min" value={minOrders} onChange={setMinOrders} min={2} max={maxOrders} />
                  <Stepper label="Max" value={maxOrders} onChange={setMaxOrders} min={minOrders} max={8} />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-[22px] bg-[#faf9f7] p-4 hairline">
              <div>
                <p className="font-bold">Delay cancellation</p>
                <p className="text-sm text-muted">
                  Wait before canceling source orders so fulfillment and emails stay clean.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap rounded-full bg-[#fff1ea] px-2.5 py-1 text-xs font-bold text-ember">
                  30 min delay
                </span>
                <Toggle checked={delayCancel} onChange={setDelayCancel} label="Delay cancellation" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[32px] bg-white p-5 hairline sm:p-6">
            <p className="text-[11px] font-bold tracking-[0.16em] text-muted">SHIPPING & DISCOUNTS</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-lg font-extrabold">Free shipping threshold</p>
              <div className="flex items-center gap-2">
                {unlocked ? (
                  <span className="rounded-full bg-[#eaf7ee] px-2.5 py-1 text-xs font-bold text-save">
                    Free shipping unlocked ✓
                  </span>
                ) : (
                  <span className="rounded-full bg-[#f3f1ed] px-2.5 py-1 text-xs font-bold text-muted">Below threshold</span>
                )}
                <Toggle checked={thresholdOn} onChange={setThresholdOn} label="Free shipping threshold" />
              </div>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#ece7df]">
              <div
                className={`h-full rounded-full ${unlocked ? 'bg-save' : 'bg-ember'}`}
                style={{ width: `${thresholdOn ? progress : 0}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs font-semibold text-muted">
              <span>Merged total ${mergedTotal}</span>
              <span>Threshold ${threshold}</span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold">
                Merged total
                <input
                  className="range mt-2"
                  type="range"
                  min={20}
                  max={180}
                  value={mergedTotal}
                  onChange={(event) => setMergedTotal(Number(event.target.value))}
                />
              </label>
              <label className="block text-sm font-bold">
                Threshold
                <input
                  className="range mt-2"
                  type="range"
                  min={50}
                  max={150}
                  value={threshold}
                  onChange={(event) => setThreshold(Number(event.target.value))}
                />
              </label>
            </div>
            <p className="mt-3 text-sm text-muted">Auto-refunds shipping when combined orders cross your threshold.</p>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-lg font-extrabold">Full discount support</p>
              <Toggle checked={discountsOn} onChange={setDiscountsOn} label="Full discount support" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Discount codes ✓', 'Automatic discounts ✓', 'Preserved on merge ✓'].map((label) => (
                <span
                  key={label}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                    discountsOn ? 'bg-[#eaf7ee] text-save' : 'bg-[#f3f1ed] text-muted'
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] bg-white p-5 hairline sm:p-6">
            <p className="text-[11px] font-bold tracking-[0.16em] text-muted">ORDER NOTES & TAGS</p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-lg font-extrabold">Transfer order notes</p>
              <Toggle checked={notesOn} onChange={setNotesOn} label="Transfer order notes" />
            </div>
            <div className="mt-3 rounded-2xl bg-[#faf9f7] px-4 py-3 text-sm hairline">
              {notesOn ? '"Please leave by side gate" — combined from #1020 & #1021' : 'Notes stay on the original orders only.'}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-lg font-extrabold">Tag support</p>
              <Toggle checked={tagsOn} onChange={setTagsOn} label="Tag support" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${tagsOn ? tag.className : 'bg-[#f3f1ed] text-muted'}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted">Copy original tags, apply new merge tags, or filter by tag.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const AI_APPS = [
  { id: 'claude', name: 'Claude', mark: '✳' },
  { id: 'chatgpt', name: 'ChatGPT', mark: '◎' },
  { id: 'sidekick', name: 'Sidekick', mark: '✦' },
] as const;

const AI_PROMPTS = [
  {
    id: 'merge',
    prompt: "Merge today's repeat buyers over $100 and refund extra shipping.",
    done: 'Ready: 4 repeat buyers found — $52.80 in shipping to refund.',
    action: 'Approve 4 merges · $52.80 refund',
    detail: 'Read-only preview · #1020–#1027 ready · Tags & notes preserved',
  },
  {
    id: 'find',
    prompt: 'Which paid orders can I merge before 3pm?',
    done: 'Found 3 buyers with matching addresses. Nothing has been changed yet.',
    action: 'Approve 3 merges · $31.40 refund',
    detail: 'Read-only preview · #1044, #1051, #1058 ready to merge',
  },
  {
    id: 'hold',
    prompt: 'Hold VIP orders for 2 hours, then merge matching addresses.',
    done: 'Hold rule is ready. VIP tags stay on the merged order.',
    action: 'Approve hold + merge rule',
    detail: 'Shopify Flow hold · 2 hours · Release after merge',
  },
];

function AiSection() {
  const [appId, setAppId] = useState<(typeof AI_APPS)[number]['id']>('claude');
  const [promptId, setPromptId] = useState('merge');
  const [approved, setApproved] = useState(false);
  const app = AI_APPS.find((item) => item.id === appId) ?? AI_APPS[0];
  const prompt = AI_PROMPTS.find((item) => item.id === promptId) ?? AI_PROMPTS[0];

  return (
    <section id="ai" className="relative overflow-hidden px-4 py-16 sm:px-6">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[repeating-linear-gradient(115deg,transparent,transparent_10px,rgba(226,106,59,0.08)_10px,rgba(226,106,59,0.08)_12px)] lg:block" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Ask your AI. <span className="text-ember">It handles the rest.</span>
          </h2>
          <p className="mt-3 text-muted">Works with Claude, ChatGPT & Shopify Sidekick.</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-3">
            {AI_APPS.map((item) => {
              const selected = item.id === appId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setAppId(item.id);
                    setApproved(false);
                  }}
                  className={`card-lift flex w-full items-center justify-between rounded-[24px] bg-white px-5 py-4 text-left hairline ${
                    selected ? 'border-ember shadow-[0_12px_30px_rgba(226,106,59,0.12)]' : ''
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff1ea] text-xl text-ember">
                      {item.mark}
                    </span>
                    <span>
                      <span className="block text-lg font-extrabold">{item.name}</span>
                      <span className="text-sm font-semibold text-save">● Connected to Order Merging</span>
                    </span>
                  </span>
                  <span className="rounded-full bg-[#fff1ea] px-2.5 py-1 text-[11px] font-extrabold text-ember">MCP</span>
                </button>
              );
            })}
          </div>
          <div className="rounded-[28px] bg-white p-5 hairline sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-lg font-extrabold">
                <span className="text-ember">{app.mark}</span>
                {app.name}
              </p>
              <span className="rounded-full bg-[#fff1ea] px-3 py-1 text-xs font-bold text-ember">Order Merging · MCP</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {AI_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPromptId(item.id);
                    setApproved(false);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                    item.id === promptId ? 'bg-obsidian text-white' : 'bg-[#faf9f7] text-ink hairline'
                  }`}
                >
                  {item.id === 'merge' ? 'Refund shipping' : item.id === 'find' ? 'Find matches' : 'VIP hold'}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-[#f3f1ed] px-4 py-3 text-sm font-medium text-ink">{prompt.prompt}</div>
            <p className="mt-4 flex items-start gap-2 text-sm font-semibold">
              <span className="text-ember">{app.mark}</span>
              {approved ? 'Approved. The merge is queued with your rules.' : prompt.done}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#faf9f7] px-4 py-3 hairline">
              <div>
                <p className="font-extrabold">{prompt.action}</p>
                <p className="text-xs text-muted">{prompt.detail}</p>
              </div>
              <Toggle checked={approved} onChange={setApproved} label="Approve suggested changes" />
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold text-save">
              <span>✓ Zero duplicate revenue</span>
              <span>✓ Unified tracking linked</span>
            </div>
          </div>
        </div>
        <p className="mt-5 text-center text-sm font-semibold text-muted">Read-only by default. Approve changes in one click.</p>
      </div>
    </section>
  );
}

const FREE_FEATURES = [
  'Unlimited manual order merges',
  'Refund extra shipping & free shipping threshold',
  'Transfer order notes, tags & discounts',
  'Zero duplicate revenue',
  'Merge history & Shopify Flow ready',
  '24/7 live chat support',
];
const PRO_FEATURES = [
  'Everything in Free',
  'Unlimited automatic merges (custom rules & windows)',
  'AI suggestions one-click bulk merge',
  'AI & MCP integration (Claude, ChatGPT, Sidekick)',
  'Free setup & custom rule help',
];
const COMPARISON = [
  { feature: 'Free plan', ours: 'Unlimited manual merges + shipping refunds', others: 'Often capped at 5–10 merges/mo' },
  { feature: 'Auto-merge pricing', ours: '$9/mo flat · Unlimited', others: 'Often tiered by volume, about $10–$90/mo' },
  { feature: 'Per-merge overages', ours: '$0 forever', others: 'Often $0.10–$0.50 per extra merge' },
  { feature: 'AI & MCP (Claude, ChatGPT, Sidekick)', ours: 'Included in Pro', others: 'Available on some apps' },
];

function Check() {
  return (
    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e8f6ee] text-[10px] font-extrabold text-save">
      ✓
    </span>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-muted">PRICING</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">Simple, honest pricing</h2>
          <p className="mt-3 text-muted">
            Start free with manual merges. Upgrade when you want Autopilot. One flat plan, no volume tiers.
          </p>
        </div>
        <div className="mt-10 overflow-hidden rounded-[28px] bg-white hairline">
          <div className="border-b border-line px-4 py-5 sm:px-6">
            <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">Order Merging vs. Tiered Merge Apps</h3>
            <p className="mt-1 text-sm text-muted">
              Public Shopify listings for popular order-merge apps. Caps and prices vary by app.
            </p>
          </div>
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)_minmax(0,1.15fr)] border-b border-line bg-[#faf9f7] text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted sm:text-xs">
            <div className="px-3 py-3 sm:px-5">Feature</div>
            <div className="bg-[#fff6f1] px-3 py-3 text-ember sm:px-5">Order Merging</div>
            <div className="px-3 py-3 sm:px-5">Other Merge Apps</div>
          </div>
          {COMPARISON.map((row) => (
            <div
              key={row.feature}
              className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)_minmax(0,1.15fr)] border-b border-line last:border-b-0"
            >
              <div className="px-3 py-3.5 text-[12px] font-bold leading-5 text-ink sm:px-5 sm:text-sm">{row.feature}</div>
              <div className="flex gap-1.5 bg-[#fff6f1] px-3 py-3.5 text-[12px] font-semibold leading-5 text-ink sm:gap-2 sm:px-5 sm:text-sm">
                <Check />
                <span>{row.ours}</span>
              </div>
              <div className="px-3 py-3.5 text-[12px] font-medium leading-5 text-slate-500 sm:px-5 sm:text-sm">{row.others}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="card-lift rounded-[32px] bg-white p-7 hairline">
            <p className="text-sm font-bold text-muted">Manual merges</p>
            <h3 className="mt-2 text-3xl font-extrabold">Free</h3>
            <p className="mt-1 text-4xl font-extrabold tracking-tight">
              $0 <span className="text-base font-semibold text-muted">/ month</span>
            </p>
            <ul className="mt-6 space-y-3">
              {FREE_FEATURES.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm font-semibold">
                  <span className="text-ember">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href={SHOPIFY_APP_URL} className="btn-dark mt-8 inline-flex w-full" target="_blank" rel="noreferrer">
              Start Free on Shopify
            </a>
          </article>
          <article className="card-lift relative overflow-hidden rounded-[32px] border-2 border-ember bg-white p-7 shadow-[0_20px_50px_rgba(226,106,59,0.12)]">
            <span className="absolute right-5 top-5 rounded-full bg-[#fff1ea] px-3 py-1 text-xs font-extrabold text-ember">
              Most popular
            </span>
            <p className="text-sm font-bold text-ember">$9/mo flat · No volume tiers</p>
            <h3 className="mt-2 text-3xl font-extrabold">Pro</h3>
            <p className="mt-1 text-4xl font-extrabold tracking-tight">
              $9 <span className="text-base font-semibold text-muted">/ month</span>
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#eaf7ee] px-3 py-1.5 text-sm font-bold text-save">
              <span>✓</span>
              Pays for itself in 1–2 merges
            </p>
            <ul className="mt-6 space-y-3">
              {PRO_FEATURES.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm font-semibold">
                  <span className="text-ember">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href={SHOPIFY_APP_URL} className="btn-primary mt-8 inline-flex w-full" target="_blank" rel="noreferrer">
              Start with Pro — $9/mo
            </a>
          </article>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm font-semibold text-muted sm:text-base">
          Free manual merges forever · Cancel Pro in 1 click inside Shopify · Zero duplicate revenue.
        </p>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'How does Order Merging avoid duplicate revenue in Shopify Analytics?',
    a: 'Orders merge into the latest order, so Shopify keeps one sale instead of counting the same items twice. Older source orders are canceled silently (and optionally archived), so fulfillment stays clean and reports stay accurate.',
  },
  {
    q: 'Are discounts and inventory preserved when orders merge?',
    a: 'Yes. Line items, discount codes, and automatic discounts stay with the merged order. Inventory is reconciled so stock is not deducted twice.',
  },
  {
    q: 'What is the difference between Free and the $9/month Pro plan?',
    a: 'Free includes unlimited manual order merges, refund extra shipping and the free shipping threshold, transfer of order notes, tags and discounts, zero duplicate revenue, merge history, Shopify Flow, and 24/7 live chat. Pro includes everything in Free, plus unlimited automatic merges with custom rules and windows, AI Suggestions with one-click bulk merge, AI and MCP for Claude, ChatGPT, and Sidekick, and free setup and custom rule help. Pro is $9/mo flat with no volume tiers.',
  },
  {
    q: 'How does the Shopify Flow hold template work?',
    a: 'Flow can hold matching orders for a window you choose, such as 2 hours. Order Merging combines eligible orders during that window, then Flow releases the merged order for fulfillment.',
  },
  {
    q: 'How long does setup take?',
    a: 'About a minute. Install the app, choose whether to match by customer or shipping address, and turn on manual merge or Autopilot. You can fine-tune windows, limits, and tags later.',
  },
  {
    q: 'Does Order Merging refund extra shipping?',
    a: 'Yes. Refund extra shipping is included on the Free plan. If a buyer paid shipping twice, the extra shipping can be refunded after the merge. You can also refund shipping automatically when the combined order crosses your free shipping threshold.',
  },
];

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="site-grid px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff1ea] text-ember">✉</span>
          <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Real people.
            <span className="block text-ember">Fast replies.</span>
          </h2>
          <p className="mt-4 max-w-md text-muted">24/7 live chat with the team who built it.</p>
          <div className="mt-8 rounded-[28px] bg-white p-5 hairline">
            <div className="rounded-[22px] bg-[linear-gradient(135deg,#1a1a1d,#e26a3b)] p-5 text-white">
              <div className="flex items-center gap-2">
                <img src={asset('order-merging-icon.jpg')} alt="" className="h-8 w-8 rounded-lg object-cover" />
                <p className="font-bold">Order Merging support</p>
              </div>
              <p className="mt-6 text-3xl font-extrabold">Hi there</p>
              <p className="text-white/80">Ask us anything.</p>
            </div>
            <div className="mt-4">
              <p className="font-extrabold">Start a conversation</p>
              <div className="mt-3 flex -space-x-2.5">
                {[1, 2, 3].map((id) => (
                  <img
                    key={id}
                    src={asset(`avatars/support-${id}.jpg`)}
                    alt={`Support team member ${id}`}
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">Our usual reply time</p>
              <p className="text-lg font-extrabold">Under 5 minutes</p>
              <a href={SUPPORT_MAILTO} className="btn-dark mt-4 inline-flex w-full">
                Chat with us
              </a>
            </div>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold hairline">
            <span className="text-ember">●</span> Free setup & rule help
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight">FAQ</h3>
          <div className="mt-5 space-y-3">
            {FAQS.map((item, index) => {
              const expanded = open === index;
              return (
                <div key={item.q} className="rounded-[22px] bg-white hairline">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    <span className="font-bold">{item.q}</span>
                    <span className="text-xl text-ember">{expanded ? '−' : '+'}</span>
                  </button>
                  {expanded ? <p className="px-5 pb-5 text-sm leading-6 text-muted">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
          <a href={SHOPIFY_APP_URL} className="btn-secondary mt-6 inline-flex" target="_blank" rel="noreferrer">
            View Order Merging on Shopify
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-obsidian px-6 py-10 text-white sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-white/50">READY WHEN YOU ARE</p>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
              Stop paying twice to ship to the same buyer.
            </h2>
          </div>
          <a href={SHOPIFY_APP_URL} className="btn-primary inline-flex" target="_blank" rel="noreferrer">
            Install Free on Shopify
          </a>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <img src={asset('order-merging-icon.jpg')} alt="" className="h-8 w-8 rounded-lg object-cover hairline" />
          <p>
            Order Merging by <span className="font-bold text-ink">Brio Commerce Inc.</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-semibold">
          <a href={SHOPIFY_APP_URL} target="_blank" rel="noreferrer" className="hover:text-ink">
            Shopify App Store
          </a>
          <a href={PRIVACY_URL} target="_blank" rel="noreferrer" className="hover:text-ink">
            Privacy
          </a>
          <a href={TERMS_URL} target="_blank" rel="noreferrer" className="hover:text-ink">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) document.querySelector(hash)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-svh bg-ivory text-ink">
      <a
        href="#features"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Features />
        <Calculator />
        <Rules />
        <AiSection />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
