"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/data";

export default function PropertiesPage() {
  const [sortBy, setSortBy] = useState("newest");
  const [typeFilter, setTypeFilter] = useState("all");
  const [locFilter, setLocFilter] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [listingType, setListingType] = useState<"all" | "buy" | "rent">("all");
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = [...properties];
    if (typeFilter !== "all") list = list.filter((p) => p.type === typeFilter);
    if (locFilter !== "all") list = list.filter((p) => p.district === locFilter);
    if (listingType !== "all") list = list.filter((p) => p.listingType === listingType);
    if (minPrice) list = list.filter((p) => p.price >= +minPrice);
    if (maxPrice) list = list.filter((p) => p.price <= +maxPrice);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.en.toLowerCase().includes(q) ||
          p.district.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      );
    }
    switch (sortBy) {
      case "price-low": list.sort((a, b) => a.price - b.price); break;
      case "price-high": list.sort((a, b) => b.price - a.price); break;
      case "featured": list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
      default: list.sort((a, b) => b.yearBuilt - a.yearBuilt);
    }
    return list;
  }, [sortBy, typeFilter, locFilter, minPrice, maxPrice, listingType, search]);

  const clearFilters = () => {
    setTypeFilter("all"); setLocFilter("all"); setMinPrice(""); setMaxPrice(""); setListingType("all"); setSearch("");
  };

  return (
    <div className="pt-28 pb-20 bg-slate-50 dark:bg-navy-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-4xl font-bold font-display text-navy dark:text-white mb-3">All Properties</h1>
          <p className="text-slate-600 dark:text-slate-400">Discover {properties.length}+ properties across Afghanistan</p>
        </motion.div>

        {/* Controls */}
        <div className="bg-white dark:bg-navy-light rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 mb-8">
          {/* Buy/Rent Toggle */}
          <div className="flex gap-2 mb-4">
            {[
              { v: "all", label: "All" },
              { v: "buy", label: "Buy" },
              { v: "rent", label: "Rent" },
            ].map((o) => (
              <button
                key={o.v}
                onClick={() => setListingType(o.v as any)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  listingType === o.v ? "bg-navy text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >{o.label}</button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by location, title..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-gold focus:border-transparent"
              />
            </div>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-sm">
              <option value="all">All Types</option>
              {["house","apartment","villa","commercial","office","land","luxury"].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-sm">
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="featured">Featured First</option>
            </select>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-sm font-medium">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-3">
              <select value={locFilter} onChange={(e) => setLocFilter(e.target.value)} className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-sm">
                <option value="all">All Locations</option>
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min Price ($)" type="number" className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-sm" />
              <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max Price ($)" type="number" className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-sm" />
              <button onClick={clearFilters} className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-semibold">
                <X className="w-4 h-4" /> Clear All
              </button>
            </motion.div>
          )}
        </div>

        <p className="text-sm text-slate-500 mb-6">{filtered.length} properties found</p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No properties match your criteria.</p>
            <button onClick={clearFilters} className="mt-4 btn-gold text-white px-6 py-3 rounded-xl font-semibold">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

const locations = [
  "Wazir Akbar Khan","Shahr-e Naw","Karte Se","Karte Parwan","Khair Khana","Qala-e-Fathullah","Macroryan"
];
