"use client";

import { useEffect } from "react";

/** The root layout is shared with the CRM, so set <html lang> for localized pages here. */
export function HtmlLang({ locale }: { locale: string }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = locale;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [locale]);
  return null;
}
