import React from "react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/order-merging";
const SHOPIFY_REVIEWS_URL = "https://apps.shopify.com/order-merging#adp-reviews";
const HELP_CENTER_URL =
  "https://help.briocommerce.com/en/collections/18593684-order-merging";
const SUPPORT_EMAIL = "support@ordermerging.com";
const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}`;
const PRIVACY_PATH = "/privacy";
const TERMS_PATH = "/terms";
const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#rules", label: "Rules" },
  { href: "#ai", label: "AI & MCP" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];
const FEATURE_CHIPS = [
  "Zero duplicate revenue",
  "Shopify Flow ready",
  "Order notes & tags",
  "Auto-refund shipping",
  "Unified tracking",
  "Merge history",
];
const CHART_HEIGHTS = [28, 34, 31, 42, 48, 46, 58, 63, 71, 78, 86, 100];

function assetUrl(path) {
  return `/${path.replace(/^\//, "")}`;
}

function Features() {
  return (
    <section id={`features`} className={`px-4 py-16 sm:px-6`}>
      <div className={`mx-auto max-w-6xl`}>
        <p className={`text-xs font-bold tracking-[0.18em] text-muted`}>
          WHY SELLERS CHOOSE ORDER MERGING
        </p>
        <h2
          className={`mt-3 max-w-2xl text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl`}
        >
          Why sellers choose <span className={`text-ember`}>Order Merging.</span>
        </h2>
        <p className={`mt-3 max-w-2xl text-muted`}>
          Every merge feature. One flat price. Merge to the original order or
          create a new consolidated order. Paid orders only, on a schedule or on
          demand.
        </p>
        <div className={`features-bento`}>
          <article
            className={`card-lift features-hero relative overflow-hidden rounded-[28px] bg-obsidian p-6 text-white`}
          >
            <div
              className={`absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(circle_at_bottom_right,rgba(226,106,59,0.55),transparent_62%)]`}
            />
            <p
              className={`relative text-[11px] font-bold tracking-[0.16em] text-white/55`}
            >
              ALL-IN-ONE AUTOMATION
            </p>
            <h3
              className={`relative mt-8 text-3xl font-extrabold leading-tight tracking-[-0.04em]`}
            >
              Every merge feature.
              <span className={`block text-ember`}>One flat price.</span>
            </h3>
          </article>
          <article
            className={`card-lift features-multi rounded-[28px] bg-white p-6 hairline`}
          >
            <div
              className={`flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between`}
            >
              <div>
                <p
                  className={`text-4xl font-extrabold tracking-tight text-ember`}
                >
                  Multi → 1
                </p>
                <p className={`mt-1 text-lg font-bold text-ink`}>
                  one shipment
                </p>
              </div>
              <div
                className={`grid flex-1 gap-2 sm:grid-cols-2 lg:grid-cols-3`}
              >
                {FEATURE_CHIPS.map((e) => (
                  <span
                    key={e}
                    className={`inline-flex items-center gap-2 rounded-full bg-[#faf9f7] px-3 py-2 text-sm font-semibold text-ink hairline`}
                  >
                    <span className={`text-ember`}>◉</span>
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </article>
          <article
            className={`card-lift features-chat rounded-[28px] bg-white p-6 hairline`}
          >
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1ea] text-ember`}
            >
              ✉
            </span>
            <h3 className={`mt-4 text-2xl font-extrabold tracking-tight`}>
              Real people<span className={`block text-ember`}>on chat</span>
            </h3>
            <p className={`mt-2 text-sm text-muted`}>
              24/7 support from the team.
            </p>
          </article>
          <article
            className={`card-lift features-price rounded-[28px] bg-white p-6 hairline`}
          >
            <h3
              className={`text-3xl font-extrabold leading-tight tracking-[-0.04em]`}
            >
              $9/mo flat
              <span className={`block text-ember`}>for all order volumes.</span>
            </h3>
            <p
              className={`mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink`}
            >
              <span className={`text-ember`}>+</span> No volume tiers
            </p>
          </article>
          <article
            className={`card-lift features-setup rounded-[28px] bg-white p-5 hairline`}
          >
            <p className={`text-4xl font-extrabold tracking-tight text-ember`}>
              1 min
            </p>
            <p className={`font-bold text-ink`}>setup</p>
          </article>
          <article
            className={`card-lift features-shopify flex items-center justify-center rounded-[28px] bg-white p-5 hairline`}
          >
            <span
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#12324a] px-4 py-2 text-sm font-bold text-white`}
            >
              <img
                src={assetUrl(`built-for-shopify-diamond.svg`)}
                alt={``}
                className={`h-4 w-4`}
              />
              Built for Shopify
            </span>
          </article>
          <article
            className={`card-lift features-flow rounded-[28px] bg-white p-6 hairline`}
          >
            <h3 className={`text-xl font-extrabold tracking-tight`}>
              Shopify Flow <span className={`text-ember`}>hold template</span>
            </h3>
            <p className={`mt-1 text-sm text-muted`}>
              Hold orders before fulfillment. Ready-to-use templates included.
            </p>
            <div className={`mt-5 flex flex-wrap items-center gap-2`}>
              <span
                className={`rounded-full bg-[#fff1ea] px-3 py-1.5 text-xs font-bold text-ember`}
              >
                Hold 2h
              </span>
              <span className={`text-muted`}>→</span>
              <span
                className={`rounded-full bg-[#fff1ea] px-3 py-1.5 text-xs font-bold text-ember`}
              >
                Merge
              </span>
              <span className={`text-muted`}>→</span>
              <span
                className={`rounded-full bg-obsidian px-3 py-1.5 text-xs font-bold text-white`}
              >
                Release ✓
              </span>
            </div>
          </article>
          <article
            className={`card-lift features-ai rounded-[28px] bg-white p-6 hairline`}
          >
            <h3 className={`text-xl font-extrabold tracking-tight`}>
              Ask your <span className={`text-ember`}>AI</span> about your
              orders
            </h3>
            <div className={`mt-5 flex flex-wrap gap-2`}>
              {[`Claude`, `ChatGPT`, `Sidekick`].map((e) => (
                <span
                  key={e}
                  className={`rounded-full bg-[#faf9f7] px-3 py-1.5 text-sm font-bold hairline`}
                >
                  {e}
                </span>
              ))}
            </div>
          </article>
          <article
            className={`card-lift features-analytics rounded-[28px] bg-white p-6 hairline`}
          >
            <div className={`flex items-start justify-between gap-3`}>
              <h3 className={`text-xl font-extrabold tracking-tight`}>
                Analytics<span className={`block text-ember`}>built in</span>
              </h3>
              <p className={`text-right text-xs text-muted`}>
                Shipping saved (last 30 days)
                <span className={`mt-1 block text-sm font-extrabold text-save`}>
                  Total: $1,482
                </span>
              </p>
            </div>
            <div className={`mt-4 flex h-20 items-end gap-1.5`}>
              {CHART_HEIGHTS.map((e, t) => (
                <span
                  key={t}
                  className={`flex-1 rounded-t-md ${t > 8 ? `bg-ember` : `bg-[#f3c2ae]`}`}
                  style={{
                    height: `${e}%`,
                  }}
                />
              ))}
            </div>
            <div
              className={`mt-2 flex justify-between text-[10px] font-bold text-muted`}
            >
              <span>W1</span>
              <span>W2</span>
              <span>W3</span>
              <span>W4</span>
            </div>
          </article>
          <article
            className={`card-lift features-free relative overflow-hidden rounded-[28px] bg-obsidian p-6 text-white`}
          >
            <div
              className={`absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(226,106,59,0.5),transparent_60%)]`}
            />
            <div className={`relative flex items-center gap-4`}>
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10`}
              >
                <svg
                  width={`22`}
                  height={`22`}
                  viewBox={`0 0 24 24`}
                  fill={`none`}
                  aria-hidden={`true`}
                >
                  <path
                    d={`M7 3.75h10A1.25 1.25 0 0 1 18.25 5v15.1L12 16.4 5.75 20.1V5A1.25 1.25 0 0 1 7 3.75Z`}
                    stroke={`#E26A3B`}
                    strokeWidth={`1.8`}
                    strokeLinejoin={`round`}
                  />
                </svg>
              </span>
              <div>
                <p
                  className={`text-4xl font-extrabold tracking-tight text-ember`}
                >
                  Free forever
                </p>
                <p className={`text-xl font-bold`}>manual merges</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function formatCurrency(e) {
  return new Intl.NumberFormat(`en-US`, {
    style: `currency`,
    currency: `USD`,
    maximumFractionDigits: e >= 100 ? 0 : 2,
  }).format(e);
}
function Calculator() {
  let [e, t] = React.useState(1200),
    [n, r] = React.useState(6),
    [i, a] = React.useState(11),
    o = React.useMemo(() => {
      let t = ((n / 100) * e) / 2,
        r = t * i,
        a = r * 12;
      return {
        labelsAvoided: t,
        monthlySaved: r,
        annualSaved: a,
        netAnnual: a - 108,
        mergesToPay: Math.max(1, Math.ceil(9 / i)),
      };
    }, [e, n, i]);
  return (
    <section id={`calculator`} className={`px-4 py-8 sm:px-6`}>
      <div
        className={`mx-auto max-w-6xl rounded-[32px] bg-white p-6 hairline sm:p-8`}
      >
        <div className={`max-w-2xl`}>
          <p className={`text-xs font-bold tracking-[0.18em] text-muted`}>
            SHIPPING SAVINGS
          </p>
          <h2
            className={`mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl`}
          >
            Calculate your savings
          </h2>
          <p className={`mt-3 text-muted`}>
            Estimate how much extra postage you can avoid when the same buyer
            places more than one order before you ship. This is a planning
            estimate, not a guarantee.
          </p>
        </div>
        <div className={`mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]`}>
          <div className={`space-y-7`}>
            <RangeField
              label={`Monthly orders`}
              value={e}
              min={100}
              max={2e4}
              step={50}
              display={e.toLocaleString()}
              onChange={t}
            />
            <RangeField
              label={`Orders from repeat or same-day buyers`}
              value={n}
              min={1}
              max={15}
              step={0.5}
              display={`${n}%`}
              onChange={r}
            />
            <RangeField
              label={`Average shipping label cost`}
              value={i}
              min={4}
              max={35}
              step={1}
              display={formatCurrency(i)}
              onChange={a}
            />
            <p className={`text-sm text-muted`}>
              Assumes those repeat orders usually arrive in pairs, so each merge
              avoids one extra label.
            </p>
          </div>
          <div className={`rounded-[28px] bg-obsidian p-6 text-white`}>
            <p className={`text-xs font-bold tracking-[0.16em] text-white/55`}>
              LIVE READOUT
            </p>
            <div className={`mt-5 space-y-4`}>
              <ReadoutRow
                label={`Estimated monthly shipping saved`}
                value={formatCurrency(o.monthlySaved)}
              />
              <ReadoutRow
                label={`Annual shipping saved`}
                value={formatCurrency(o.annualSaved)}
              />
              <ReadoutRow
                label={`Net vs. the $9/month Pro plan`}
                value={formatCurrency(o.netAnnual)}
                accent={!0}
              />
            </div>
            <p
              className={`mt-6 rounded-2xl bg-white/8 px-4 py-3 text-sm font-semibold text-[#86efac]`}
            >
              {o.mergesToPay === 1
                ? `Pays for itself in 1 merge`
                : `Pays for itself in ${o.mergesToPay} merges`}
            </p>
            <p className={`mt-3 text-xs text-white/50`}>
              About {Math.round(o.labelsAvoided).toLocaleString()} extra{" "}
              {Math.round(o.labelsAvoided) === 1 ? `label` : `labels`} avoided
              each month at these settings.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              className={`btn-primary mt-6 inline-flex w-full`}
              target={`_blank`}
              rel={`noreferrer`}
            >
              Install Free on Shopify
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function RangeField({
  label: e,
  value: t,
  min: n,
  max: r,
  step: i,
  display: a,
  onChange: o,
}) {
  return (
    <label className={`block`}>
      <span className={`mb-3 flex items-center justify-between gap-3`}>
        <span className={`text-sm font-bold text-ink`}>{e}</span>
        <span
          className={`rounded-full bg-[#fff1ea] px-3 py-1 text-sm font-extrabold text-ember`}
        >
          {a}
        </span>
      </span>
      <input
        className={`range`}
        type={`range`}
        min={n}
        max={r}
        step={i}
        value={t}
        onChange={(e) => o(Number(e.target.value))}
      />
      <span
        className={`mt-2 flex justify-between text-xs font-semibold text-muted`}
      >
        <span>{n.toLocaleString()}</span>
        <span>{r.toLocaleString()}</span>
      </span>
    </label>
  );
}
function ReadoutRow({ label: e, value: t, accent: n = !1 }) {
  return (
    <div
      className={`flex items-end justify-between gap-4 border-b border-white/10 pb-3`}
    >
      <p className={`text-sm text-white/65`}>{e}</p>
      <p
        className={`text-2xl font-extrabold tracking-tight ${n ? `text-ember` : `text-white`}`}
      >
        {t}
      </p>
    </div>
  );
}
function Footer() {
  return (
    <footer className={`px-4 pb-10 sm:px-6`}>
      <div
        className={`mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-obsidian px-6 py-10 text-white sm:px-10`}
      >
        <div
          className={`flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between`}
        >
          <div>
            <p className={`text-sm font-bold tracking-[0.16em] text-white/50`}>
              READY WHEN YOU ARE
            </p>
            <h2
              className={`mt-3 max-w-xl text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl`}
            >
              Stop paying twice to ship to the same buyer.
            </h2>
          </div>
          <a
            href={SHOPIFY_APP_URL}
            className={`btn-primary inline-flex`}
            target={`_blank`}
            rel={`noreferrer`}
          >
            Install Free on Shopify
          </a>
        </div>
      </div>
      <div
        className={`mx-auto mt-8 flex max-w-6xl flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}
      >
        <div className={`flex items-center gap-2`}>
          <img
            src={assetUrl(`order-merging-icon.jpg`)}
            alt={``}
            className={`h-8 w-8 rounded-lg object-cover hairline`}
          />
          <div>
            <p>
              Order Merging by{" "}
              <span className={`font-bold text-ink`}>Brio Commerce Inc.</span>
            </p>
            <p className={`mt-1 text-xs`}>
              © 2026 Order Merging · Brio Commerce Inc.
            </p>
            <p className={`mt-1 max-w-md text-xs`}>
              Available in English, French, Dutch, German, Italian, Spanish, and
              Portuguese (Brazil).
            </p>
          </div>
        </div>
        <div className={`flex flex-wrap gap-4 font-semibold`}>
          <a
            href={SHOPIFY_APP_URL}
            target={`_blank`}
            rel={`noreferrer`}
            className={`hover:text-ink`}
          >
            Shopify App Store
          </a>
          <a
            href={HELP_CENTER_URL}
            target={`_blank`}
            rel={`noreferrer`}
            className={`hover:text-ink`}
          >
            Help center
          </a>
          <a href={PRIVACY_PATH} className={`hover:text-ink`}>
            Privacy
          </a>
          <a href={TERMS_PATH} className={`hover:text-ink`}>
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
function Header() {
  let [e, t] = React.useState(!1),
    [n, r] = React.useState(!1);
  return (
    React.useEffect(() => {
      let e = () => r(window.scrollY > 8);
      return (
        e(),
        window.addEventListener(`scroll`, e, {
          passive: !0,
        }),
        () => window.removeEventListener(`scroll`, e)
      );
    }, []),
    React.useEffect(
      () => (
        (document.body.style.overflow = e ? `hidden` : ``),
        () => {
          document.body.style.overflow = ``;
        }
      ),
      [e],
    ),
    (
      <header
        className={`sticky top-0 z-50 border-b transition-colors ${n ? `border-[#e6e1d8] bg-[#faf9f7]/90 backdrop-blur-md` : `border-transparent bg-[#faf9f7]/80 backdrop-blur-sm`}`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6`}
        >
          <a href={`#top`} className={`flex items-center gap-2.5`}>
            <img
              src={assetUrl(`order-merging-icon.jpg`)}
              alt={``}
              className={`h-9 w-9 rounded-xl object-cover hairline`}
            />
            <span
              className={`whitespace-nowrap text-[15px] font-extrabold tracking-tight text-ink`}
            >
              Order Merging
            </span>
          </a>
          <nav
            className={`hidden items-center gap-6 md:flex`}
            aria-label={`Primary`}
          >
            {NAV_LINKS.map((e) => (
              <a
                key={e.href}
                href={e.href}
                className={`text-sm font-semibold text-muted transition-colors hover:text-ink`}
              >
                {e.label}
              </a>
            ))}
          </nav>
          <div className={`flex items-center gap-2`}>
            <a
              href={SHOPIFY_APP_URL}
              className={`btn-primary hidden !px-4 !py-2.5 text-sm sm:inline-flex`}
              target={`_blank`}
              rel={`noreferrer`}
            >
              Install Free on Shopify
            </a>
            <button
              type={`button`}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e6e1d8] bg-white md:hidden`}
              aria-expanded={e}
              aria-controls={`mobile-nav`}
              aria-label={e ? `Close menu` : `Open menu`}
              onClick={() => t((e) => !e)}
            >
              <span className={`sr-only`}>Menu</span>
              <span className={`flex flex-col gap-1.5`}>
                <span
                  className={`h-0.5 w-4 bg-ink transition ${e ? `translate-y-2 rotate-45` : ``}`}
                />
                <span
                  className={`h-0.5 w-4 bg-ink transition ${e ? `opacity-0` : ``}`}
                />
                <span
                  className={`h-0.5 w-4 bg-ink transition ${e ? `-translate-y-2 -rotate-45` : ``}`}
                />
              </span>
            </button>
          </div>
        </div>
        {e ? (
          <div
            id={`mobile-nav`}
            className={`border-t border-[#e6e1d8] bg-[#faf9f7] px-4 py-4 md:hidden`}
          >
            <nav className={`flex flex-col gap-3`} aria-label={`Mobile`}>
              {NAV_LINKS.map((e) => (
                <a
                  key={e.href}
                  href={e.href}
                  className={`rounded-xl px-2 py-2 text-base font-semibold text-ink`}
                  onClick={() => t(!1)}
                >
                  {e.label}
                </a>
              ))}
              <a
                href={SHOPIFY_APP_URL}
                className={`btn-primary mt-2 inline-flex text-sm`}
                target={`_blank`}
                rel={`noreferrer`}
                onClick={() => t(!1)}
              >
                Install Free on Shopify
              </a>
            </nav>
          </div>
        ) : null}
      </header>
    )
  );
}
function Toggle({ checked: e, onChange: t, label: n }) {
  return (
    <button
      type={`button`}
      role={`switch`}
      aria-checked={e}
      aria-label={n}
      className={`toggle`}
      onClick={() => t(!e)}
    >
      <span />
    </button>
  );
}
var ae = [
  {
    id: `#1019`,
    time: `9:14 AM · 1 item`,
    color: `#f0a07a`,
  },
  {
    id: `#1020`,
    time: `11:02 AM · 2 items`,
    color: `#e38ab0`,
  },
  {
    id: `#1021`,
    time: `4:37 PM · 1 item`,
    color: `#b7a4ea`,
  },
];
function HeroPreview() {
  let [e, t] = React.useState(0),
    [n, r] = React.useState(!0),
    [i, a] = React.useState(0);
  return (
    React.useEffect(() => {
      let e = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
        ? [window.setTimeout(() => t(3), 0)]
        : [
            window.setTimeout(() => t(0), 0),
            window.setTimeout(() => t(1), 500),
            window.setTimeout(() => t(2), 1400),
            window.setTimeout(() => t(3), 2300),
          ];
      return () => e.forEach((e) => window.clearTimeout(e));
    }, [i]),
    (
      <div
        className={`obsidian-grid relative overflow-hidden rounded-[28px] p-5 shadow-[0_30px_80px_rgba(17,17,19,0.28)] sm:p-6`}
      >
        <div className={`mb-5 flex items-center justify-between gap-3`}>
          <p
            className={`flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-white/70`}
          >
            <span className={`live-dot h-2 w-2 rounded-full bg-ember`} />
            LIVE AUTO-MERGE · AVA MARTIN
          </p>
          <button
            type={`button`}
            onClick={() => a((e) => e + 1)}
            className={`rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold text-white/70 transition hover:border-white/25 hover:text-white`}
          >
            Replay
          </button>
        </div>
        <div
          className={`relative grid items-center gap-5 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]`}
        >
          <div className={`space-y-3`}>
            {ae.map((t, n) => (
              <div
                key={t.id}
                className={`flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-3 py-3 transition duration-500 ${e > n ? `translate-x-1 opacity-100` : `opacity-70`}`}
              >
                <div className={`flex items-center gap-3`}>
                  <span
                    className={`h-9 w-9 shrink-0 rounded-xl`}
                    style={{
                      background: t.color,
                    }}
                  />
                  <div>
                    <p className={`text-sm font-bold text-white`}>{t.id}</p>
                    <p className={`text-xs text-white/50`}>{t.time}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full bg-[#1f3d2a] px-2.5 py-1 text-[11px] font-bold text-[#86efac]`}
                >
                  Paid
                </span>
              </div>
            ))}
          </div>
          <div
            className={`relative z-10 overflow-hidden rounded-[22px] bg-white p-5 text-ink shadow-xl transition duration-500 ${e >= 3 ? `float-in opacity-100` : `opacity-40`}`}
          >
            <div className={`mb-3 flex items-center justify-between gap-2`}>
              <p className={`text-xs font-semibold text-muted`}>
                Merged shipment
              </p>
              <span
                className={`whitespace-nowrap rounded-full bg-[#fff1ea] px-2 py-1 text-[11px] font-bold text-ember`}
              >
                AI Verified
              </span>
            </div>
            <p className={`text-lg font-extrabold tracking-tight`}>#1021</p>
            <div className={`mt-1 flex items-end justify-between gap-3`}>
              <p
                className={`whitespace-nowrap text-4xl font-extrabold tracking-tight`}
              >
                3 → 1
              </p>
              <p className={`pb-1 text-right text-xs font-semibold text-muted`}>
                one box, one label
              </p>
            </div>
            <div
              className={`mt-4 flex items-center justify-between gap-3 border-t border-[#efeae3] pt-3 text-sm`}
            >
              <span className={`text-muted`}>Shipping saved</span>
              <span className={`font-extrabold text-save`}>$22.00</span>
            </div>
            <div className={`health-pill mt-3`}>
              <p>Safeguards</p>
              <p>Zero duplicate revenue · Stock synced ✓</p>
            </div>
            <div
              className={`mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#faf9f7] px-3 py-2.5`}
            >
              <span className={`text-sm font-semibold`}>
                Refund extra shipping
              </span>
              <Toggle
                checked={n}
                onChange={r}
                label={`Refund extra shipping`}
              />
            </div>
            <p className={`mt-2 text-xs text-muted`}>
              {n
                ? `Duplicate shipping is refunded to Ava after the merge.`
                : `Shipping stays as charged. You can refund it later.`}
            </p>
            <div className={`mt-3 flex items-center justify-between text-xs`}>
              <span className={`text-muted`}>#1019 · #1020</span>
              <span className={`font-bold text-save`}>Archived ✓</span>
            </div>
          </div>
        </div>
      </div>
    )
  );
}
var se = [
  `Never pay for the basics — free manual merges forever`,
  `$9/mo flat for Autopilot & AI (never priced by volume)`,
  `1-click, Autopilot, or rules — approve before merging`,
  `Preserves order notes, tags & discounts`,
  `Shopify Flow support & ready-to-use templates`,
];
function Hero() {
  return (
    <section id={`top`} className={`site-grid relative overflow-hidden`}>
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-16`}
      >
        <div>
          <div className={`mb-5 flex flex-nowrap items-center gap-2`}>
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#eef7fb] px-2.5 py-1.5 text-[11px] font-bold text-[#0b6a94] sm:px-3 sm:text-xs`}
            >
              <img
                src={assetUrl(`built-for-shopify-diamond.svg`)}
                alt={``}
                className={`h-3.5 w-3.5`}
              />
              Built for Shopify
            </span>
            <span
              className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#fff1ea] px-2.5 py-1.5 text-[11px] font-bold text-ember sm:px-3 sm:text-xs`}
            >
              AI-Powered
            </span>
          </div>
          <h1
            className={`max-w-xl text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink sm:text-6xl`}
          >
            Merge orders
            <span className={`mt-1 block text-ember`}>on Autopilot.</span>
          </h1>
          <p className={`mt-5 max-w-lg text-lg text-muted sm:text-xl`}>
            Stop paying twice to ship to the same buyer.
          </p>
          <p className={`mt-2 max-w-lg text-sm font-semibold text-ink sm:text-[15px]`}>
            Built for repeat-buyer DTC, B2B, and flash-sale Shopify stores —
            nothing auto-merges without your approval.
          </p>
          <div className={`hero-ctas mt-7`}>
            <a
              href={SHOPIFY_APP_URL}
              className={`btn-primary inline-flex whitespace-nowrap`}
              target={`_blank`}
              rel={`noreferrer`}
            >
              Install Free on Shopify
            </a>
            <a
              href={`#calculator`}
              className={`btn-secondary inline-flex whitespace-nowrap`}
            >
              Calculate your savings
            </a>
          </div>
          <ul className={`mt-8 space-y-3`}>
            {se.map((e) => (
              <li
                key={e}
                className={`flex items-start gap-3 text-[15px] font-semibold text-ink`}
              >
                <span
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff1ea] text-[11px] font-extrabold text-ember`}
                >
                  ✓
                </span>
                {e}
              </li>
            ))}
          </ul>
        </div>
        <HeroPreview />
      </div>
    </section>
  );
}
var REVIEWS = [
  {
    store: `Morgan Ranch Beef`,
    country: `United States`,
    date: `Dec 2, 2026`,
    logo: `logos/morgan-ranch-beef.png`,
    logoClass: `review-logo-lg`,
    quote: `Easy to use. When I needed help, support was quick, knowledgable, and friendly. I am able to change settings for my Christmas season and the rest of the year.`,
  },
  {
    store: `Body & Spa Shop`,
    country: `Netherlands`,
    date: `Nov 28, 2026`,
    logo: `logos/body-spa-shop.png`,
    logoClass: `review-logo-md`,
    quote: `just what we were looking for! an easy way to automatically merge orders with the same shipping address.`,
  },
  {
    store: `Flowstate`,
    country: `United States`,
    date: `Jan 30, 2026`,
    logo: `logos/flowstate.png`,
    logoClass: `review-logo-md`,
    quote: `Hats off to this app. It's truly solved my issue of paying double for shipping, and it's all automatic. No more mistakes or manually having to merge things!`,
  },
  {
    store: `Boutique Husky`,
    country: `Canada`,
    date: `Jan 27, 2026`,
    logo: `logos/boutique-husky.png`,
    logoClass: `review-logo-sm`,
    quote: `We run a high-volume B2B operation and this app has been a huge win for us. … Easy to configure, reliable in production.`,
  },
  {
    store: `Supernormal`,
    country: `United Kingdom`,
    date: `Aug 21, 2026`,
    logo: `logos/supernormal.svg`,
    logoClass: `review-logo-xs`,
    quote: `Great app would recommend to others`,
  },
];
function ReviewStars() {
  return (
    <span
      className={`inline-flex items-center gap-1`}
      role={`img`}
      aria-label={`5 out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((e) => (
        <svg
          key={e}
          width={13}
          height={13}
          viewBox={`0 0 20 20`}
          aria-hidden={`true`}
        >
          <path
            fill={`#E26A3B`}
            d={`M10 1.6l2.47 5.2 5.7.72-4.2 3.9 1.08 5.64L10 14.28l-5.05 2.78 1.08-5.64-4.2-3.9 5.7-.72L10 1.6z`}
          />
        </svg>
      ))}
    </span>
  );
}
function Reviews() {
  return (
    <section
      id={`reviews`}
      aria-labelledby={`reviews-heading`}
      className={`border-y border-line bg-white px-4 py-14 sm:px-6`}
    >
      <div className={`mx-auto max-w-6xl`}>
        <h2
          id={`reviews-heading`}
          className={`text-center text-2xl font-extrabold tracking-tight text-ink sm:text-3xl`}
        >
          Trusted by Shopify merchants around the world
        </h2>
        <p className={`mt-3 text-center text-sm font-semibold text-muted`}>
          <a
            href={SHOPIFY_REVIEWS_URL}
            target={`_blank`}
            rel={`noreferrer`}
            className={`text-ember hover:text-ink`}
          >
            4.5 ★ · 12 reviews on the Shopify App Store
          </a>
        </p>
        <div className={`reviews-grid`}>
          {REVIEWS.map((e) => (
            <figure
              key={e.store}
              className={`card-lift review-card flex flex-col rounded-[24px] border border-line bg-ivory p-6`}
            >
              <div className={`flex items-center justify-between gap-3`}>
                <div className={`flex h-9 items-center`}>
                  <img
                    src={assetUrl(e.logo)}
                    alt={`${e.store} logo`}
                    loading={`lazy`}
                    className={`review-logo ${e.logoClass}`}
                  />
                </div>
                <ReviewStars />
              </div>
              <blockquote
                className={`mt-4 flex-1 text-[15px] leading-6 text-ink`}
              >
                “{e.quote}”
              </blockquote>
              <figcaption className={`review-caption`}>
                <p className={`text-sm font-extrabold text-ink`}>{e.store}</p>
                <p className={`whitespace-nowrap text-xs text-muted`}>
                  {e.country} · {e.date}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
function BrandIcon({ id, size = 22 }) {
  if (id === `claude`) {
    return (
      <svg width={size} height={size} viewBox={`0 0 24 24`} aria-hidden={`true`}>
        <path
          fill={`#D97757`}
          d={`M12 2.2 13.4 8l5.3-2.7-2.7 5.3L21.8 12l-5.8 1.4 2.7 5.3-5.3-2.7L12 21.8l-1.4-5.8-5.3 2.7 2.7-5.3L2.2 12l5.8-1.4-2.7-5.3 5.3 2.7L12 2.2Z`}
        />
      </svg>
    );
  }
  if (id === `chatgpt`) {
    return (
      <svg width={size} height={size} viewBox={`0 0 24 24`} aria-hidden={`true`}>
        <path
          fill={`none`}
          stroke={`#10A37F`}
          strokeWidth={`1.7`}
          strokeLinejoin={`round`}
          d={`M12 3.4c1.5 0 2.8.8 3.5 2 .4-.1.8-.2 1.2-.2 2 0 3.6 1.6 3.6 3.6 0 .4-.1.8-.2 1.2 1 .7 1.6 1.8 1.6 3.1 0 2-1.6 3.6-3.6 3.6-.4 0-.8-.1-1.2-.2-.7 1.2-2 2-3.5 2s-2.8-.8-3.5-2c-.4.1-.8.2-1.2.2-2 0-3.6-1.6-3.6-3.6 0-1.3.6-2.4 1.6-3.1-.1-.4-.2-.8-.2-1.2 0-2 1.6-3.6 3.6-3.6.4 0 .8.1 1.2.2.7-1.2 2-2 3.5-2Z`}
        />
        <path
          fill={`none`}
          stroke={`#10A37F`}
          strokeWidth={`1.7`}
          d={`M12 7.2v9.6M8.1 9.4l7.8 4.5M8.1 14.6l7.8-4.5`}
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 24 24`} aria-hidden={`true`}>
      <path
        fill={`#5C6AC4`}
        d={`M12 2.4 13.7 8l5.6-1.7L15.8 12l3.5 5.7-5.6-1.7L12 21.6l-1.7-5.6-5.6 1.7L8.2 12 4.7 6.3l5.6 1.7L12 2.4Z`}
      />
      <circle cx={`12`} cy={`12`} r={`2.1`} fill={`#fff`} />
    </svg>
  );
}
var le = [
    {
      id: `claude`,
      name: `Claude`,
    },
    {
      id: `chatgpt`,
      name: `ChatGPT`,
    },
    {
      id: `sidekick`,
      name: `Sidekick`,
    },
  ],
  ue = [
    {
      id: `merge`,
      prompt: `Merge today's repeat buyers over $100 and refund extra shipping.`,
      done: `Found 4 repeat buyers — ready to refund $52.80 in shipping.`,
      action: `4 merges ready · $52.80 refund`,
      detail: `4 merged orders · #1020–#1027 archived · Tags & notes synced`,
      approvedAction: `4 merges approved · $52.80 refund queued`,
      approvedDetail: `Live merge queued · #1020–#1027 · Tags & notes preserved`,
    },
    {
      id: `find`,
      prompt: `Which paid orders can I merge before 3pm?`,
      done: `Found 3 buyers with matching addresses. Nothing has been changed yet.`,
      action: `3 merges ready · $31.40 refund`,
      detail: `3 merged orders · #1044, #1051, #1058 ready · Tags & notes synced`,
      approvedAction: `3 merges approved · $31.40 refund queued`,
      approvedDetail: `Live merge queued · #1044, #1051, #1058 · Tags & notes preserved`,
    },
    {
      id: `hold`,
      prompt: `Hold VIP orders for 2 hours, then merge matching addresses.`,
      done: `Hold rule is ready. VIP tags stay on the merged order.`,
      action: `Hold + merge rule ready`,
      detail: `Shopify Flow hold · 2 hours · Release after merge`,
      approvedAction: `Hold + merge rule approved`,
      approvedDetail: `Live hold queued · 2 hours · Release after merge`,
    },
  ];
function AiSection() {
  let [e, t] = React.useState(`claude`),
    [n, r] = React.useState(`merge`),
    [i, a] = React.useState(!1),
    o = le.find((t) => t.id === e) ?? le[0],
    s = ue.find((e) => e.id === n) ?? ue[0];
  return (
    <section
      id={`ai`}
      className={`relative overflow-hidden px-4 py-16 sm:px-6`}
    >
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[repeating-linear-gradient(115deg,transparent,transparent_10px,rgba(226,106,59,0.08)_10px,rgba(226,106,59,0.08)_12px)] lg:block`}
      />
      <div className={`relative mx-auto max-w-6xl`}>
        <div className={`mx-auto max-w-3xl text-center`}>
          <h2
            className={`text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl`}
          >
            Ask your AI.{" "}
            <span className={`text-ember`}>It handles the rest.</span>
          </h2>
          <p className={`mt-3 text-muted`}>
            Works with Claude, ChatGPT & Shopify Sidekick. You approve every
            change.
          </p>
        </div>
        <div className={`mt-10 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]`}>
          <div className={`space-y-3`}>
            {le.map((n) => {
              let r = n.id === e;
              return (
                <button
                  key={n.id}
                  type={`button`}
                  onClick={() => {
                    (t(n.id), a(!1));
                  }}
                  className={`card-lift flex w-full items-center justify-between rounded-[24px] bg-white px-5 py-4 text-left hairline ${r ? `border-ember shadow-[0_12px_30px_rgba(226,106,59,0.12)]` : ``}`}
                >
                  <span className={`flex items-center gap-3`}>
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff1ea]`}
                    >
                      <BrandIcon id={n.id} />
                    </span>
                    <span>
                      <span className={`block text-lg font-extrabold`}>
                        {n.name}
                      </span>
                      <span className={`text-sm font-semibold text-save`}>
                        ● Connected to Order Merging
                      </span>
                    </span>
                  </span>
                  <span
                    className={`whitespace-nowrap rounded-full bg-[#fff1ea] px-2.5 py-1 text-[11px] font-extrabold text-ember`}
                  >
                    MCP Beta
                  </span>
                </button>
              );
            })}
          </div>
          <div className={`rounded-[28px] bg-white p-5 hairline sm:p-6`}>
            <div className={`flex items-center justify-between gap-3`}>
              <p className={`flex items-center gap-2 text-lg font-extrabold`}>
                <BrandIcon id={o.id} size={20} />
                {o.name}
              </p>
              <span
                className={`rounded-full bg-[#fff1ea] px-3 py-1 text-xs font-bold text-ember`}
              >
                Order Merging · MCP Beta
              </span>
            </div>
            <div className={`mt-4 flex flex-wrap gap-2`}>
              {ue.map((e) => (
                <button
                  key={e.id}
                  type={`button`}
                  onClick={() => {
                    (r(e.id), a(!1));
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${e.id === n ? `bg-obsidian text-white` : `bg-[#faf9f7] text-ink hairline`}`}
                >
                  {e.id === `merge`
                    ? `Refund shipping`
                    : e.id === `find`
                      ? `Find matches`
                      : `VIP hold`}
                </button>
              ))}
            </div>
            <div
              className={`mt-5 rounded-2xl bg-[#f3f1ed] px-4 py-3 text-sm font-medium text-ink`}
            >
              {s.prompt}
            </div>
            <p className={`mt-4 flex items-start gap-2 text-sm font-semibold`}>
              <BrandIcon id={o.id} size={16} />
              {i ? `Approved. The merge is queued with your rules.` : s.done}
            </p>
            <div
              className={`mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#faf9f7] px-4 py-3 hairline`}
            >
              <div>
                <p className={`font-extrabold`}>
                  {i ? s.approvedAction : s.action}
                </p>
                <p className={`text-xs text-muted`}>
                  {i ? s.approvedDetail : s.detail}
                </p>
              </div>
              {i ? (
                <span className={`ai-approved-pill`}>Approved</span>
              ) : (
                <button
                  type={`button`}
                  className={`btn-primary ai-approve-btn`}
                  onClick={() => a(!0)}
                >
                  Approve
                </button>
              )}
            </div>
            <div
              className={`mt-3 flex flex-wrap gap-3 text-xs font-bold text-save`}
            >
              <span>✓ Zero duplicate revenue</span>
              <span>✓ Unified tracking linked</span>
            </div>
          </div>
        </div>
        <p className={`mt-5 text-center text-sm font-semibold text-muted`}>
          Read-only by default. Approve changes in one click.
        </p>
      </div>
    </section>
  );
}
var fe = [
    `Free forever manual merges`,
    `Refund extra shipping & free shipping threshold`,
    `Transfer order notes, tags & discounts`,
    `Zero duplicate revenue`,
    `Merge history & Shopify Flow ready`,
    `24/7 live chat support`,
  ],
  pe = [
    `Everything in Free`,
    `Unlimited automatic merges (custom rules & windows)`,
    `AI suggestions one-click bulk merge`,
    `AI & MCP integration (Claude, ChatGPT, Sidekick)`,
    `Free setup & custom rule help`,
  ],
  me = [
    {
      feature: `Free plan`,
      ours: `Unlimited manual merges + shipping refunds`,
      others: `Often capped at 5–10 merges/mo`,
    },
    {
      feature: `Auto-merge pricing`,
      ours: `$9/mo flat · Unlimited`,
      others: `Often tiered by volume, about $10–$90/mo`,
    },
    {
      feature: `Per-merge overages`,
      ours: `$0 forever`,
      others: `Often $0.10–$0.50 per extra merge`,
    },
    {
      feature: `AI & MCP (Claude, ChatGPT, Sidekick)`,
      ours: `Included in Pro`,
      others: `Available on some apps`,
    },
  ];
function CheckIcon() {
  return (
    <span
      className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e8f6ee] text-[10px] font-extrabold text-save`}
    >
      ✓
    </span>
  );
}
function Pricing() {
  return (
    <section id={`pricing`} className={`px-4 py-16 sm:px-6`}>
      <div className={`mx-auto max-w-6xl`}>
        <div className={`mx-auto max-w-2xl text-center`}>
          <p className={`text-xs font-bold tracking-[0.18em] text-muted`}>
            PRICING
          </p>
          <h2
            className={`mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl`}
          >
            Simple, honest pricing
          </h2>
          <p className={`mt-3 text-muted`}>
            Start free with manual merges. Upgrade when you want Autopilot. One
            flat plan, no volume tiers.
          </p>
        </div>
        <div
          className={`mt-10 overflow-hidden rounded-[28px] bg-white hairline`}
        >
          <div className={`border-b border-line px-4 py-5 sm:px-6`}>
            <h3 className={`text-xl font-extrabold tracking-tight sm:text-2xl`}>
              Order Merging vs. Tiered Merge Apps
            </h3>
            <p className={`mt-1 text-sm text-muted`}>
              Public Shopify listings for popular order-merge apps. Caps and
              prices vary by app.
            </p>
          </div>
          <div
            className={`grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)_minmax(0,1.15fr)] border-b border-line bg-[#faf9f7] text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted sm:text-xs`}
          >
            <div className={`px-3 py-3 sm:px-5`}>Feature</div>
            <div className={`bg-[#fff6f1] px-3 py-3 text-ember sm:px-5`}>
              Order Merging
            </div>
            <div className={`px-3 py-3 sm:px-5`}>Other Merge Apps</div>
          </div>
          {me.map((e) => (
            <div
              key={e.feature}
              className={`grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)_minmax(0,1.15fr)] border-b border-line last:border-b-0`}
            >
              <div
                className={`px-3 py-3.5 text-[12px] font-bold leading-5 text-ink sm:px-5 sm:text-sm`}
              >
                {e.feature}
              </div>
              <div
                className={`flex gap-1.5 bg-[#fff6f1] px-3 py-3.5 text-[12px] font-semibold leading-5 text-ink sm:gap-2 sm:px-5 sm:text-sm`}
              >
                <CheckIcon />
                <span>{e.ours}</span>
              </div>
              <div
                className={`px-3 py-3.5 text-[12px] font-medium leading-5 text-slate-500 sm:px-5 sm:text-sm`}
              >
                {e.others}
              </div>
            </div>
          ))}
        </div>
        <div className={`mt-6 grid gap-5 lg:grid-cols-2`}>
          <article className={`card-lift rounded-[32px] bg-white p-7 hairline`}>
            <p className={`text-sm font-bold text-muted`}>Manual merges</p>
            <h3 className={`mt-2 text-3xl font-extrabold`}>Free</h3>
            <p className={`mt-1 text-4xl font-extrabold tracking-tight`}>
              $0{" "}
              <span className={`text-base font-semibold text-muted`}>
                / month
              </span>
            </p>
            <ul className={`mt-6 space-y-3`}>
              {fe.map((e) => (
                <li key={e} className={`flex gap-3 text-sm font-semibold`}>
                  <span className={`text-ember`}>✓</span>
                  {e}
                </li>
              ))}
            </ul>
            <a
              href={SHOPIFY_APP_URL}
              className={`btn-dark mt-8 inline-flex w-full`}
              target={`_blank`}
              rel={`noreferrer`}
            >
              Start Free on Shopify
            </a>
          </article>
          <article
            className={`card-lift relative overflow-hidden rounded-[32px] border-2 border-ember bg-white p-7 shadow-[0_20px_50px_rgba(226,106,59,0.12)]`}
          >
            <span
              className={`absolute right-5 top-5 rounded-full bg-[#fff1ea] px-3 py-1 text-xs font-extrabold text-ember`}
            >
              Most popular
            </span>
            <p className={`text-sm font-bold text-ember`}>
              $9/mo flat · No volume tiers
            </p>
            <h3 className={`mt-2 text-3xl font-extrabold`}>Pro</h3>
            <p className={`mt-1 text-4xl font-extrabold tracking-tight`}>
              $9{" "}
              <span className={`text-base font-semibold text-muted`}>
                / month
              </span>
            </p>
            <p
              className={`mt-3 inline-flex items-center gap-2 text-sm font-semibold text-save`}
            >
              <span className={`text-ember`}>✓</span>Pays for itself in 1–2
              merges
            </p>
            <ul className={`mt-6 space-y-3`}>
              {pe.map((e) => (
                <li key={e} className={`flex gap-3 text-sm font-semibold`}>
                  <span className={`text-ember`}>✓</span>
                  {e}
                </li>
              ))}
            </ul>
            <a
              href={SHOPIFY_APP_URL}
              className={`btn-primary mt-8 inline-flex w-full`}
              target={`_blank`}
              rel={`noreferrer`}
            >
              Start with Pro — $9/mo
            </a>
          </article>
        </div>
        <p
          className={`mx-auto mt-6 max-w-3xl text-center text-sm font-semibold text-muted sm:text-base`}
        >
          Free forever manual merges · Cancel Pro in 1 click inside Shopify ·
          Zero duplicate revenue.
        </p>
      </div>
    </section>
  );
}
var _e = [`15 min`, `30 min`, `1 hour`],
  ve = [`2 hours`, `4 hours`, `8 hours`],
  ye = [`5 units`, `10 units`, `20 units`];
function Rules() {
  let [e, t] = React.useState(`15 min`),
    [n, r] = React.useState(`4 hours`),
    [i, a] = React.useState(`10 units`),
    [o, s] = React.useState(2),
    [c, u] = React.useState(5),
    [d, f] = React.useState(!0),
    [p, m] = React.useState(!0),
    [h, g] = React.useState(118),
    [_, y] = React.useState(100),
    [b, ee] = React.useState(!0),
    [te, ne] = React.useState(!0),
    [x, re] = React.useState(!0),
    S = p && h >= _,
    ie = Math.min(100, Math.round((h / Math.max(_, 1)) * 100)),
    ae = React.useMemo(
      () => [
        {
          label: `merged-order`,
          className: `bg-[#fff1ea] text-ember`,
        },
        {
          label: `vip-customer`,
          className: `bg-[#efe9ff] text-[#6d4aff]`,
        },
        {
          label: `priority-ship`,
          className: `bg-[#fff6d8] text-[#9a6b00]`,
        },
        {
          label: `exclude-tag`,
          className: `bg-[#eceae6] text-muted`,
        },
      ],
      [],
    );
  return (
    <section
      id={`rules`}
      className={`site-grid overflow-x-hidden px-4 py-16 sm:px-6`}
    >
      <div className={`mx-auto max-w-6xl min-w-0`}>
        <div className={`mx-auto max-w-3xl text-center`}>
          <h2
            className={`text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl`}
          >
            Fine-tune every <span className={`text-ember`}>merge rule.</span>
          </h2>
          <p className={`mt-3 text-muted`}>
            Protect your discounts, fulfillment timing, and VIP tags
            automatically.
          </p>
        </div>
        <div
          className={`mt-8 max-w-full min-w-0 overflow-x-hidden rounded-[32px] bg-white p-5 hairline sm:p-6`}
        >
          <p className={`text-[11px] font-bold tracking-[0.16em] text-muted`}>
            COLLECTION WINDOWS & LIMITS
          </p>
          <div className={`rules-window mt-4`}>
            <div className={`rules-window-line`}>
              <span>Wait</span>
              <SelectChip options={_e} value={e} onChange={t} />
              <span>before collecting</span>
            </div>
            <span className={`rules-window-arrow text-muted`}>→</span>
            <div className={`rules-window-line`}>
              <span>Stop after</span>
              <SelectChip options={ve} value={n} onChange={r} />
              <span>or</span>
              <SelectChip options={ye} value={i} onChange={a} />
            </div>
          </div>
          <div className={`mt-4 grid gap-4 md:grid-cols-2`}>
            <div
              className={`max-w-full min-w-0 rounded-[22px] bg-[#faf9f7] p-4 hairline`}
            >
              <div className={`rules-limit-row`}>
                <p className={`font-bold`}>Orders allowed per merge</p>
                <div className={`flex shrink-0 gap-2`}>
                  <Stepper
                    label={`Min`}
                    value={o}
                    onChange={s}
                    min={2}
                    max={c}
                  />
                  <Stepper
                    label={`Max`}
                    value={c}
                    onChange={u}
                    min={o}
                    max={8}
                  />
                </div>
              </div>
            </div>
            <div
              className={`rules-delay-row max-w-full min-w-0 rounded-[22px] bg-[#faf9f7] p-4 hairline`}
            >
              <div className={`min-w-0`}>
                <p className={`font-bold`}>Delay cancellation</p>
                <p className={`text-sm text-muted`}>
                  Wait before cancelling so fulfillment & emails stay clean.
                </p>
              </div>
              <div className={`flex shrink-0 items-center gap-2`}>
                {d ? (
                  <span
                    className={`whitespace-nowrap rounded-full bg-[#fff1ea] px-2.5 py-1 text-xs font-bold text-ember`}
                  >
                    30 min delay
                  </span>
                ) : (
                  <span
                    className={`whitespace-nowrap rounded-full bg-[#f3f1ed] px-2.5 py-1 text-xs font-bold text-muted`}
                  >
                    Off
                  </span>
                )}
                <Toggle checked={d} onChange={f} label={`Delay cancellation`} />
              </div>
            </div>
          </div>
        </div>
        <div className={`mt-4 grid gap-4 lg:grid-cols-2`}>
          <div
            className={`max-w-full min-w-0 overflow-x-hidden rounded-[32px] bg-white p-5 hairline sm:p-6`}
          >
            <p className={`text-[11px] font-bold tracking-[0.16em] text-muted`}>
              SHIPPING & DISCOUNTS
            </p>
            <div className={`rules-shipping-head mt-4`}>
              <p className={`text-lg font-extrabold`}>
                Free shipping threshold
              </p>
              <div className={`flex items-center gap-2`}>
                {p ? (
                  S ? (
                    <span
                      className={`rounded-full bg-[#eaf7ee] px-2.5 py-1 text-xs font-bold text-save`}
                    >
                      Free shipping unlocked ✓
                    </span>
                  ) : (
                    <span
                      className={`rounded-full bg-[#f3f1ed] px-2.5 py-1 text-xs font-bold text-muted`}
                    >
                      Below threshold
                    </span>
                  )
                ) : (
                  <span
                    className={`rounded-full bg-[#f3f1ed] px-2.5 py-1 text-xs font-bold text-muted`}
                  >
                    Off
                  </span>
                )}
                <Toggle
                  checked={p}
                  onChange={m}
                  label={`Free shipping threshold`}
                />
              </div>
            </div>
            <div
              className={`mt-4 ${p ? `` : `rules-shipping-off`}`}
            >
            <div className={`threshold-bar`}>
              <div
                className={`threshold-bar-fill`}
                style={{
                  width: `${p ? ie : 0}%`,
                }}
              />
            </div>
            <div
              className={`mt-2 flex justify-between text-xs font-semibold text-muted`}
            >
              <span>Merged total ${h}</span>
              <span>Threshold ${_}</span>
            </div>
            </div>
            <p className={`mt-3 text-sm text-muted`}>
              Auto-refunds shipping when combined orders cross your threshold.
            </p>
            <div className={`mt-6 flex items-center justify-between`}>
              <p className={`text-lg font-extrabold`}>Full discount support</p>
              <Toggle
                checked={b}
                onChange={ee}
                label={`Full discount support`}
              />
            </div>
            <div className={`mt-3 flex flex-wrap gap-2`}>
              {[
                `Discount codes ✓`,
                `Automatic discounts ✓`,
                `Preserved on merge ✓`,
              ].map((e) => (
                <span
                  key={e}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${b ? `bg-[#eaf7ee] text-save` : `bg-[#f3f1ed] text-muted`}`}
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
          <div
            className={`max-w-full min-w-0 overflow-x-hidden rounded-[32px] bg-white p-5 hairline sm:p-6`}
          >
            <p className={`text-[11px] font-bold tracking-[0.16em] text-muted`}>
              ORDER NOTES & TAGS
            </p>
            <div className={`mt-4 flex items-center justify-between`}>
              <p className={`text-lg font-extrabold`}>Transfer order notes</p>
              <Toggle
                checked={te}
                onChange={ne}
                label={`Transfer order notes`}
              />
            </div>
            <div
              className={`mt-3 rounded-2xl bg-[#faf9f7] px-4 py-3 text-sm hairline`}
            >
              {te
                ? `"Please leave by side gate" — combined from #1020 & #1021`
                : `Notes stay on the original orders only.`}
            </div>
            <div className={`mt-6 flex items-center justify-between`}>
              <p className={`text-lg font-extrabold`}>Tag support</p>
              <Toggle checked={x} onChange={re} label={`Tag support`} />
            </div>
            <div className={`mt-3 flex flex-wrap gap-2`}>
              {ae.map((e) => (
                <span
                  key={e.label}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${x ? e.className : `bg-[#f3f1ed] text-muted`}`}
                >
                  {e.label}
                </span>
              ))}
            </div>
            <p className={`mt-3 text-sm text-muted`}>
              Copy original tags, apply new merge tags, or filter by tag.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function SelectChip({ options: e, value: t, onChange: n }) {
  return (
    <button
      type={`button`}
      className={`rounded-lg bg-white px-2.5 py-1 text-sm font-extrabold text-ink shadow-sm hairline`}
      onClick={() => {
        let r = e.indexOf(t);
        n(e[(r + 1) % e.length]);
      }}
    >
      {t}
    </button>
  );
}
function Stepper({ label: e, value: t, onChange: n, min: r, max: i }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-[#fff1ea] px-2 py-1 text-xs font-extrabold text-ember`}
    >
      {e}
      <button
        type={`button`}
        className={`px-1`}
        onClick={() => n(Math.max(r, t - 1))}
        aria-label={`Decrease ${e}`}
      >
        −
      </button>
      {t}
      <button
        type={`button`}
        className={`px-1`}
        onClick={() => n(Math.min(i, t + 1))}
        aria-label={`Increase ${e}`}
      >
        +
      </button>
    </span>
  );
}
var Ce = [
  {
    q: `How does Order Merging avoid duplicate revenue in Shopify Analytics?`,
    a: `When orders merge into the latest order, Shopify keeps one sale instead of counting the same items twice. Older source orders are canceled silently (and optionally archived), so fulfillment stays clean and reports stay accurate.`,
  },
  {
    q: `Are discounts and inventory preserved when orders merge?`,
    a: `Yes. Line items, discount codes, and automatic discounts stay with the merged order. Inventory is reconciled so stock is not deducted twice.`,
  },
  {
    q: `What is the difference between Free and the $9/month Pro plan?`,
    a: `Free includes unlimited manual order merges, refund extra shipping and the free shipping threshold, transfer of order notes, tags and discounts, zero duplicate revenue, merge history, Shopify Flow, and 24/7 live chat. Pro includes everything in Free, plus unlimited automatic merges with custom rules and windows, AI Suggestions with one-click bulk merge, AI and MCP for Claude, ChatGPT, and Sidekick, and free setup and custom rule help. Pro is $9/mo flat with no volume tiers.`,
  },
  {
    q: `How does the Shopify Flow hold template work?`,
    a: `Flow can hold matching orders for a window you choose, such as 2 hours. Order Merging combines eligible orders during that window, then Flow releases the merged order for fulfillment.`,
  },
  {
    q: `How long does setup take?`,
    a: `About a minute. Install the app, choose whether to match by customer or shipping address, and turn on manual merge or Autopilot. You can fine-tune windows, limits, and tags later.`,
  },
  {
    q: `Does Order Merging refund extra shipping?`,
    a: `Yes. Refund extra shipping is included on the Free plan. If a buyer paid shipping twice, the extra shipping can be refunded after the merge. You can also refund shipping automatically when the combined order crosses your free shipping threshold.`,
  },
  {
    q: `Can I merge to the original order or create a new consolidated order?`,
    a: `Yes. You can merge to the original order for accurate sales reporting, or create a new consolidated order. You can also limit merges to paid orders only, and run auto-merge on a schedule or merge manually on demand.`,
  },
  {
    q: `Which languages does Order Merging support?`,
    a: `Available in English, French, Dutch, German, Italian, Spanish, and Portuguese (Brazil).`,
  },
  {
    q: `Where can I find setup guides?`,
    a: `Open the Order Merging Help center at https://help.briocommerce.com/en/collections/18593684-order-merging for articles on manual merges, automatic merging, shipping refunds, and the dashboard.`,
  },
];
function Faq() {
  let [e, t] = React.useState(0);
  return (
    <section id={`faq`} className={`site-grid px-4 py-16 sm:px-6`}>
      <div
        className={`mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]`}
      >
        <div>
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff1ea] text-ember`}
          >
            ✉
          </span>
          <h2
            className={`mt-5 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl`}
          >
            Real people.
            <span className={`block text-ember`}>Fast replies.</span>
          </h2>
          <p className={`mt-4 max-w-md text-muted`}>
            Direct 24/7 live chat with the team who built it.
          </p>
          <div className={`support-card mt-8 rounded-[28px] bg-white p-5 hairline`}>
            <div className={`support-setup-badge`}>
              <span className={`text-ember`}>✉</span> Free setup & rule help
            </div>
            <div
              className={`rounded-[22px] bg-[linear-gradient(135deg,#1a1a1d,#e26a3b)] p-5 text-white`}
            >
              <div className={`flex items-center gap-2`}>
                <img
                  src={assetUrl(`order-merging-icon.jpg`)}
                  alt={``}
                  className={`h-8 w-8 rounded-lg object-cover`}
                />
                <p className={`font-bold`}>Order Merging support</p>
              </div>
              <p className={`mt-6 text-3xl font-extrabold`}>Hi there</p>
              <p className={`text-white/80`}>Ask us anything.</p>
            </div>
            <div className={`mt-4`}>
              <p className={`font-extrabold`}>Start a conversation</p>
              <div className={`mt-3 flex -space-x-2.5`}>
                {[1, 2, 3].map((e) => (
                  <img
                    key={e}
                    src={assetUrl(`avatars/support-${e}.jpg`)}
                    alt={`Support team member ${e}`}
                    className={`w-11 h-11 rounded-full object-cover ring-2 ring-white`}
                  />
                ))}
              </div>
              <p className={`mt-4 text-sm text-muted`}>Our usual reply time</p>
              <p className={`text-lg font-extrabold`}>Under 5 minutes</p>
              <a
                href={SUPPORT_MAILTO}
                className={`mt-3 block text-center text-sm font-semibold text-ember`}
              >
                {SUPPORT_EMAIL}
              </a>
              <button
                type={`button`}
                className={`btn-dark mt-4 inline-flex w-full`}
                onClick={() => {
                  if (typeof window.Intercom === `function`) {
                    window.Intercom(`show`);
                  } else {
                    window.location.href = SUPPORT_MAILTO;
                  }
                }}
              >
                Chat with us
              </button>
            </div>
            <div className={`support-live-bubble`}>
              <p className={`font-extrabold text-ink`}>Live chat</p>
              <p className={`text-xs font-semibold text-save`}>● 24/7 online</p>
              <div className={`support-weekdays`}>
                {[`M`, `T`, `W`, `T`, `F`, `S`, `S`].map((e, t) => (
                  <span key={`${e}-${t}`}>{e}</span>
                ))}
              </div>
            </div>
          </div>
          <p className={`mt-4 text-sm text-muted`}>
            Available in English, French, Dutch, German, Italian, Spanish, and
            Portuguese (Brazil).{" "}
            <a
              href={HELP_CENTER_URL}
              target={`_blank`}
              rel={`noreferrer`}
              className={`font-semibold text-ember`}
            >
              Help center
            </a>
          </p>
        </div>
        <div>
          <h3 className={`text-2xl font-extrabold tracking-tight`}>FAQ</h3>
          <div className={`mt-5 space-y-3`}>
            {Ce.map((n, r) => {
              let i = e === r;
              return (
                <div key={n.q} className={`rounded-[22px] bg-white hairline`}>
                  <button
                    type={`button`}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left`}
                    aria-expanded={i}
                    onClick={() => t(i ? -1 : r)}
                  >
                    <span className={`font-bold`}>{n.q}</span>
                    <span className={`text-xl text-ember`}>
                      {i ? `−` : `+`}
                    </span>
                  </button>
                  {i ? (
                    <p className={`px-5 pb-5 text-sm leading-6 text-muted`}>
                      {n.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          <a
            href={SHOPIFY_APP_URL}
            className={`btn-secondary mt-6 inline-flex`}
            target={`_blank`}
            rel={`noreferrer`}
          >
            View Order Merging on Shopify
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  React.useEffect(() => {
    const hash = window.location.hash;
    if (hash) document.querySelector(hash)?.scrollIntoView();
  }, []);

  return (
    <div className={`min-h-svh bg-ivory text-ink`}>
      <a
        href={`#features`}
        className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2`}
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Reviews />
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
