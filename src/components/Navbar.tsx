"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Home, Building2, Users, Info, Phone, Menu, X, Globe, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "./ThemeProvider";
import { getTranslation, LOCALES } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function Navbar() {
  const { locale, setLocale } = useLang();
  const t = getTranslation(locale);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const langLabels: Record<Locale, string> = { en: "EN", fa: "دری", ps: "پښتو" };
  const langNames: Record<Locale, string> = { en: "English", fa: "Dari", ps: "Pashto" };

  const links = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/properties", label: t.nav.properties, icon: Building2 },
    { href: "/#agents", label: t.nav.agents, icon: Users },
    { href: "/about", label: t.nav.about, icon: Info },
    { href: "/contact", label: t.nav.contact, icon: Phone },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 dark:bg-navy/95 backdrop-blur-xl shadow-lg border-b border-slate-200/50 dark:border-slate-700/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-2xl transition-all ${
                scrolled
                  ? "bg-gradient-navy text-white"
                  : "bg-white/20 backdrop-blur text-white"
              } group-hover:scale-110`}>
                🏡
              </div>
              <div>
                <div className={`font-bold text-lg font-display leading-none ${
                  scrolled ? "text-navy dark:text-white" : "text-white"
                }`}>
                  Sarhad
                </div>
                <div className={`text-[10px] tracking-widest uppercase font-medium ${
                  scrolled ? "text-gold" : "text-gold-light"
                }`}>
                  Real Estates
                </div>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-gold/10 hover:text-gold ${
                    scrolled
                      ? "text-slate-700 dark:text-slate-200"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Language */}
              <div className="relative">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    scrolled
                      ? "hover:bg-white/10 text-white"
                      : "hover:bg-white/10 text-white"
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  {langLabels[locale]}
                  <ChevronDown className="w-3 h-3" />
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                     className={`absolute right-0 mt-2 w-40 rounded-xl shadow-2xl overflow-hidden border ${
                      scrolled
                        ? "bg-navy border-white/20"
                        : "bg-white border-slate-200"
                    }`}
                    >
                      {LOCALES.map((l) => (
                        <button
                          key={l}
                          onClick={() => { setLocale(l); setLangOpen(false); }}
                          className={`w-full px-4 py-2.5 text-sm text-left hover:bg-gold/10 flex items-center justify-between ${
                            locale === l
                              ? "text-gold font-semibold bg-gold/5"
                              : scrolled ? "text-white" : "text-black"
                          }`}
                        >
                          {langNames[l]}
                          {locale === l && <span className="text-gold">✓</span>}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                className="hidden sm:inline-flex btn-gold text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-lg"
              >
                {t.nav.listProperty}
              </Link>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2 rounded-lg ${
                  scrolled
                    ? "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 right-0 z-40 lg:hidden bg-white dark:bg-navy border-b border-slate-200 dark:border-slate-700 shadow-2xl"
          >
            <div className="p-4 space-y-1">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-gold/10 hover:text-gold transition-all"
                  >
                    <Icon className="w-5 h-5" />
                    {l.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block btn-gold text-white text-center px-5 py-3 rounded-lg font-semibold mt-3"
              >
                {t.nav.listProperty}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
