"use client";

import type { Locale } from "@/types/locale";
import { useEffect } from "react";

export function LocaleHtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === "it"
      ? "it-CH"
      : "de-CH";
  }, [locale]);

  return null;
}
