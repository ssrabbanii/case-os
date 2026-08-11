"use client";

import { useCallback, useMemo } from "react";
import { useAppStore } from "@/lib/app-store";
import { bn, en, type Dict, type Locale } from "./dictionaries";

const dictionaries: Record<Locale, Dict> = { en, bn };

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const dict = dictionaries[locale] ?? en;
  let text = dict[key] ?? en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
  }
  return text;
}

export function useI18n() {
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) =>
      translate(locale, key, vars),
    [locale]
  );

  return useMemo(
    () => ({
      locale,
      setLocale,
      t,
      isBn: locale === "bn",
    }),
    [locale, setLocale, t]
  );
}

export type { Locale };
