import React from "react";
import { translations, type Locale } from "./locales";

export const LOCALES: { code: Locale; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "nl", label: "Nederlands", short: "NL" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "it", label: "Italiano", short: "IT" },
  { code: "es", label: "Español", short: "ES" },
  { code: "pt-BR", label: "Português (BR)", short: "PT" },
];

const STORAGE_KEY = "om-lang";

export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const raw = value.trim();
  const lower = raw.toLowerCase();
  if (lower === "pt" || lower === "pt-br" || lower === "pt_br") return "pt-BR";
  const match = LOCALES.find((item) => item.code.toLowerCase() === lower);
  return match ? match.code : null;
}

export function detectLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const params = new URLSearchParams(window.location.search);
  const fromQuery = normalizeLocale(params.get("lang"));
  if (fromQuery) return fromQuery;
  try {
    const stored = normalizeLocale(window.localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
  } catch {
    /* ignore */
  }
  return "en";
}

function applyLocale(locale: Locale) {
  document.documentElement.lang = locale;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
  const url = new URL(window.location.href);
  if (locale === "en") url.searchParams.delete("lang");
  else url.searchParams.set("lang", locale);
  window.history.replaceState({}, "", url);
}

type I18nValue = {
  lang: Locale;
  setLang: (locale: Locale) => void;
  t: (typeof translations)["en"];
};

const I18nContext = React.createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Locale>(() => detectLocale());

  React.useEffect(() => {
    applyLocale(lang);
  }, [lang]);

  const setLang = React.useCallback((locale: Locale) => {
    setLangState(locale);
  }, []);

  const value = React.useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang] ?? translations.en,
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = React.useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const current = LOCALES.find((item) => item.code === lang) ?? LOCALES[0];

  React.useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang-switch" ref={rootRef}>
      <button
        type="button"
        className="lang-switch-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.langSwitcher}
        onClick={() => setOpen((value) => !value)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.4 5.8 12 3Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
        <span>{current.short}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open ? (
        <ul className="lang-switch-menu" role="listbox" aria-label={t.langSwitcher}>
          {LOCALES.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                role="option"
                aria-selected={item.code === lang}
                className={item.code === lang ? "is-active" : ""}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
              >
                <span>{item.label}</span>
                <span>{item.short}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
