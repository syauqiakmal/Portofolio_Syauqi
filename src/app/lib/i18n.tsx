"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "en" | "id";
/** A text in both languages. Anything can be wrapped: a string, a list of strings, or JSX. */
export type Bi<T = string> = { en: T; id: T };
/** The shape of a value once every { en, id } pair has been replaced by the chosen language. */
export type Localized<T> = T extends { en: infer E; id: unknown }
  ? E
  : T extends readonly (infer A)[]
    ? Localized<A>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

export const bi = <T,>(en: T, id: T): Bi<T> => ({ en, id });

/** Walks plain data and swaps every { en, id } pair for the chosen language. */
export function localize<T>(value: T, lang: Lang): Localized<T> {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as Localized<T>;
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    const keys = Object.keys(o);
    if (keys.length === 2 && "en" in o && "id" in o) return o[lang] as Localized<T>;
    return Object.fromEntries(keys.map((k) => [k, localize(o[k], lang)])) as Localized<T>;
  }
  return value as Localized<T>;
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // always starts in English so the server page and the first client render agree; a saved choice is applied right after
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "id" || saved === "en") setLangState(saved);
    } catch {
      /* storage can be blocked: English stays */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* the choice just will not be remembered */
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** t(english, indonesian) returns the text for the current language. */
export function useLang() {
  const { lang, setLang } = useContext(LanguageContext);
  const t = useMemo(
    () =>
      function pick<T>(en: T, id: T): T {
        return lang === "id" ? id : en;
      },
    [lang]
  );
  return { lang, setLang, t };
}
