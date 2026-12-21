import type { ReactNode } from "react";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-svh bg-ivory text-ink">
      <header className="border-b border-line bg-[#faf9f7]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="/" className="flex items-center gap-2.5">
            <img
              src="/order-merging-icon.jpg"
              alt=""
              className="h-9 w-9 rounded-xl object-cover hairline"
            />
            <span className="whitespace-nowrap text-[15px] font-extrabold tracking-tight text-ink">
              Order Merging
            </span>
          </a>
          <a href="/" className="text-sm font-semibold text-ember hover:text-ink">
            ← Back to home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-bold tracking-[0.18em] text-muted">
          BRIO COMMERCE INC.
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm font-semibold text-muted">{updated}</p>
        <div className="legal-copy mt-10 space-y-10 text-[15px] leading-7 text-muted sm:text-base">
          {children}
        </div>
      </main>

      <footer className="border-t border-line px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Order Merging · Brio Commerce Inc.</p>
          <div className="flex flex-wrap gap-4 font-semibold">
            <a href="/" className="hover:text-ink">
              Home
            </a>
            <a href="/privacy" className="hover:text-ink">
              Privacy
            </a>
            <a href="/terms" className="hover:text-ink">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
