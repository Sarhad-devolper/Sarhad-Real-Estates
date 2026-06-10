"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
interface ThemeContext {
  theme: Theme;
  toggle: () => void;
}
const Ctx = createContext<ThemeContext>({ theme: "light", toggle: () => {} });

export function useTheme() {
  return useContext(Ctx);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Theme) || "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  return (
    <Ctx.Provider value={{ theme, toggle }}>
      <div style={{ visibility: mounted ? "visible" : "hidden" }}>{children}</div>
    </Ctx.Provider>
  );
}

// ============ i18n Context ============
import type { Locale } from "@/lib/types";
interface LangContext {
  locale: Locale;
  setLocale: (l: Locale) => void;
}
const LangCtx = createContext<LangContext>({ locale: "en", setLocale: () => {} });
export function useLang() {
  return useContext(LangCtx);
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = (localStorage.getItem("locale") as Locale) || "en";
    setLocaleState(saved);
    document.documentElement.lang = saved;
    document.documentElement.dir = saved === "fa" || saved === "ps" ? "rtl" : "ltr";
    setMounted(true);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("locale", l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "fa" || l === "ps" ? "rtl" : "ltr";
  };

  return (
    <LangCtx.Provider value={{ locale, setLocale }}>
      <div style={{ visibility: mounted ? "visible" : "hidden" }}>{children}</div>
    </LangCtx.Provider>
  );
}
