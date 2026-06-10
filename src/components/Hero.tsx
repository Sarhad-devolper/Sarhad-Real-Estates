"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Home, Building2, Castle, Store, Briefcase, Mountain, Crown, ChevronRight } from "lucide-react";
import { useLang } from "./ThemeProvider";
import { getTranslation } from "@/lib/i18n";

const slides = [
  {
    image: "/images/hero1.jpg",
    titleKey: "slide1Title",
    subKey: "slide1Sub",
  },
  {
    image: "/images/hero3.jpg",
    titleKey: "slide2Title",
    subKey: "slide2Sub",
  },
  {
    image: "/images/hero13.jpg",
    titleKey: "slide3Title",
    subKey: "slide3Sub",
  },
];

export default function Hero() {
  const { locale } = useLang();
  const t = getTranslation(locale);
  const [current, setCurrent] = useState(0);
  const [listingType, setListingType] = useState<"buy" | "rent">("buy");
  const [typeFilter, setTypeFilter] = useState("all");
  const [locFilter, setLocFilter] = useState("all");
  const [budget, setBudget] = useState(500000);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const types = [
    { v: "all", icon: Home, label: t.hero.allTypes },
    { v: "house", icon: Home, label: "House" },
    { v: "apartment", icon: Building2, label: "Apartment" },
    { v: "villa", icon: Castle, label: "Villa" },
    { v: "commercial", icon: Store, label: "Commercial" },
    { v: "office", icon: Briefcase, label: "Office" },
    { v: "land", icon: Mountain, label: "Land" },
    { v: "luxury", icon: Crown, label: "Luxury" },
  ];

  const locations = ["all", "Wazir Akbar Khan", "Shahr-e Naw", "Karte Se", "Karte Parwan", "Khair Khana", "Qala-e-Fathullah", "Macroryan"];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Slides */}
      {slides.map((s, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${s.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/40 via-navy/25 to-navy-dark/50" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold-light text-sm font-medium">
                {locale === "fa" ? "پلتفرم املاک پیشرو افغانستان" : locale === "ps" ? "د افغانستان مخکښ املاک پلیټفارم" : "Afghanistan's Premier Real Estate Platform"}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-display text-white leading-[1.1] mb-6">
              {t.hero[slides[current].titleKey as keyof typeof t.hero]}
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
              {t.hero[slides[current].subKey as keyof typeof t.hero]}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#featured" className="btn-gold text-white px-8 py-4 rounded-xl font-semibold text-base shadow-2xl inline-flex items-center gap-2">
                {t.hero.browseProperties}
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="/contact" className="glass text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-white/20 transition-all border border-white/30 inline-flex items-center gap-2">
                {t.hero.contactAgent}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide indicators */}
        <div className="flex gap-2 mt-10 mb-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === current ? "w-10 bg-gold" : "w-6 bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white/95 backdrop-blur-md rounded-2xl p-2 sm:p-3 shadow-2xl max-w-5xl border border-white/40"
        >
          {/* Toggle */}
          <div className="flex gap-1 p-1 mb-3 bg-slate-100 dark:bg-navy-light/50 rounded-xl w-fit">
            <button
              onClick={() => setListingType("buy")}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                listingType === "buy"
                  ? "bg-gradient-navy text-white shadow-lg"
                  : "text-navy"
              }`}
            >
              {t.hero.buy}
            </button>
            <button
              onClick={() => setListingType("rent")}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                listingType === "rent"
                  ? "bg-gradient-navy text-white shadow-lg"
                  : "text-navy"
              }`}
            >
              {t.hero.rent}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Type */}
            <div className="relative lg:col-span-1">
              <label className="text-[11px] font-semibold text-gold uppercase tracking-wide px-3 pt-2 block">{t.hero.propertyType}</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-white px-3 pb-2 pt-0 text-sm font-medium text-navy border-0 focus:ring-0 cursor-pointer appearance-none rounded-lg"
              >
                {types.map((ty) => (
                  <option key={ty.v} value={ty.v}>{ty.label}</option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div className="relative lg:col-span-1">
              <label className="text-[11px] font-semibold text-gold uppercase tracking-wide px-3 pt-2 block">{t.hero.location}</label>
              <select
                value={locFilter}
                onChange={(e) => setLocFilter(e.target.value)}
                className="w-full bg-white px-3 pb-2 pt-0 text-sm font-medium text-navy border-0 focus:ring-0 cursor-pointer appearance-none rounded-lg"
              >
                {locations.map((l) => (
                  <option key={l} value={l}>{l === "all" ? (locale === "fa" ? "همه شهرها" : locale === "ps" ? "ټول ښارونه" : "All Cities") : l}</option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div className="lg:col-span-2 px-3">
              <label className="text-[11px] font-semibold text-gold uppercase tracking-wide px-3 pt-2 block">{t.hero.budget}</label>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="range"
                  min={50000}
                  max={2000000}
                  step={10000}
                  value={budget}
                  onChange={(e) => setBudget(+e.target.value)}
                  className="flex-1 accent-gold"
                />
                <span className="text-sm font-bold text-navy whitespace-nowrap">
                  ${(budget / 1000).toFixed(0)}k
                </span>
              </div>
            </div>

            <button className="btn-gold text-white rounded-xl font-semibold py-4 flex items-center justify-center gap-2 shadow-lg hover-lift lg:col-span-1">
              <Search className="w-5 h-5" />
              {t.hero.search}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 text-xs"
      >
        ⌄ Scroll
      </motion.div>
    </section>
  );
}
