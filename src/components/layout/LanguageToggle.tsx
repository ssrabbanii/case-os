"use client";

import { useI18n, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function chooseLocale(next: Locale, setLocale: (l: Locale) => void) {
  try {
    localStorage.setItem("caseos-locale-manual", "1");
  } catch {
    /* ignore */
  }
  setLocale(next);
}

export function LanguageToggle({ collapsed = false }: { collapsed?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  if (collapsed) {
    return (
      <button
        onClick={() => chooseLocale(locale === "en" ? "bn" : "en", setLocale)}
        className="flex w-full items-center justify-center rounded-xl border border-border bg-white py-2 text-xs font-bold text-foreground transition hover:border-accent/40 hover:bg-accent-soft/30"
        title={t("nav.language")}
        type="button"
      >
        {locale === "en" ? "বাং" : "EN"}
      </button>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-1.5">
      <p className="px-2 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-muted-soft">
        {t("nav.language")}
      </p>
      <div className="grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => chooseLocale("en", setLocale)}
          className={cn(
            "rounded-xl px-2 py-2 text-xs font-semibold transition",
            locale === "en"
              ? "bg-primary text-white shadow-sm"
              : "text-muted hover:bg-[#f7f7f9] hover:text-foreground"
          )}
        >
          {t("nav.english")}
        </button>
        <button
          type="button"
          onClick={() => chooseLocale("bn", setLocale)}
          className={cn(
            "rounded-xl px-2 py-2 text-xs font-semibold transition",
            locale === "bn"
              ? "bg-primary text-white shadow-sm"
              : "text-muted hover:bg-[#f7f7f9] hover:text-foreground"
          )}
        >
          {t("nav.bangla")}
        </button>
      </div>
    </div>
  );
}
