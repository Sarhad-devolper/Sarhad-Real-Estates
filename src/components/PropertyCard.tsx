"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, Heart, MessageCircle, ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Property } from "@/lib/types";
import { useLang } from "./ThemeProvider";
import { getTranslation } from "@/lib/i18n";
import { formatPrice, generateWhatsAppLink } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/data";

interface Props {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: Props) {
  const { locale } = useLang();
  const t = getTranslation(locale);
  const [imgIdx, setImgIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const [fav, setFav] = useState(false);

  const typeLabels: Record<string, { en: string; fa: string; ps: string }> = {
    house: { en: "House", fa: "خانه", ps: "کور" },
    apartment: { en: "Apartment", fa: "آپارتمان", ps: "اپارتمان" },
    villa: { en: "Villa", fa: "ویلا", ps: "ویلا" },
    commercial: { en: "Commercial", fa: "تجاری", ps: "سوداګریز" },
    office: { en: "Office", fa: "دفتر", ps: "دفتر" },
    land: { en: "Land", fa: "زمین", ps: "ځمکه" },
    luxury: { en: "Luxury", fa: "لوکس", ps: "لوکس" },
  };

  const waMsg = `Hi Sarhad Real Estates, I'm interested in the property: ${property.title.en}. Please send more details.`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group rounded-2xl overflow-hidden bg-white dark:bg-navy-light border border-slate-100 dark:border-slate-800 hover-lift card-glow"
    >
      {/* Image */}
      <div className="relative h-60 overflow-hidden">
        <Link href={`/properties/${property.slug}`}>
          <div className="w-full h-full relative zoom-img">
            <Image
              src={property.images[imgIdx]}
              alt={property.title[locale]}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </Link>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {property.featured && (
            <span className="bg-gold text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
              <Star className="w-3 h-3 fill-white" /> Featured
            </span>
          )}
          <span className="bg-gradient-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg capitalize">
            {typeLabels[property.type]?.[locale] || property.type}
          </span>
        </div>

        {/* Favorite */}
        <button
          onClick={() => setFav(!fav)}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            fav ? "bg-red-500 text-white scale-110" : "bg-white/90 text-slate-600 hover:bg-white hover:scale-110"
          }`}
        >
          <Heart className={`w-4 h-4 ${fav ? "fill-white" : ""}`} />
        </button>

        {/* Image nav */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.preventDefault(); setImgIdx((i) => (i - 1 + property.images.length) % property.images.length); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronLeft className="w-4 h-4 text-navy" />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); setImgIdx((i) => (i + 1) % property.images.length); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            >
              <ChevronRight className="w-4 h-4 text-navy" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {property.images.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === imgIdx ? "w-6 bg-gold" : "w-1.5 bg-white/70"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="text-2xl font-bold font-display text-navy dark:text-white">
              {formatPrice(property.price, locale)}
              {property.listingType === "rent" && <span className="text-sm font-normal text-slate-500">/mo</span>}
            </div>
            <div className="text-xs text-gold font-semibold uppercase tracking-wide">For {property.listingType === "buy" ? "Sale" : "Rent"}</div>
          </div>
        </div>

        <Link href={`/properties/${property.slug}`}>
          <h3 className="text-lg font-bold text-navy dark:text-white mb-1 line-clamp-1 hover:text-gold transition-colors">
            {property.title[locale]}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-4">
          <MapPin className="w-3.5 h-3.5 text-gold" />
          <span className="line-clamp-1">{property.district}, {property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col items-center gap-1 text-slate-600 dark:text-slate-300">
            <Bed className="w-4 h-4 text-gold" />
            <span className="text-xs font-semibold">{property.bedrooms || "-"}</span>
            <span className="text-[10px] uppercase text-slate-400">Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-600 dark:text-slate-300 border-x border-slate-100 dark:border-slate-800">
            <Bath className="w-4 h-4 text-gold" />
            <span className="text-xs font-semibold">{property.bathrooms || "-"}</span>
            <span className="text-[10px] uppercase text-slate-400">Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-600 dark:text-slate-300">
            <Maximize className="w-4 h-4 text-gold" />
            <span className="text-xs font-semibold">{property.area}</span>
            <span className="text-[10px] uppercase text-slate-400">sqm</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <Link
            href={`/properties/${property.slug}`}
            className="flex-1 btn-navy text-white text-center py-2.5 rounded-lg text-sm font-semibold hover:shadow-lg"
          >
            {t.featured.viewDetails}
          </Link>
          <a
            href={generateWhatsAppLink(SITE_CONFIG.whatsapp, waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all hover:scale-110"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
          <button
            onClick={() => setLiked(!liked)}
            className={`w-11 h-11 flex items-center justify-center rounded-lg transition-all hover:scale-110 ${
              liked ? "bg-red-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
            }`}
          >
            <Heart className={`w-5 h-5 ${liked ? "fill-white" : ""}`} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
