"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bed, Bath, Maximize, Calendar, MapPin, Check, Share2,
  Heart, Phone, MessageCircle, ChevronLeft, ChevronRight,
  Star, Send, Home as HomeIcon,
} from "lucide-react";
import { properties, agents, SITE_CONFIG } from "@/lib/data";
import { useLang } from "@/components/ThemeProvider";
import { getTranslation } from "@/lib/i18n";
import { formatPrice, generateWhatsAppLink } from "@/lib/utils";

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { locale } = useLang();
  const t = getTranslation(locale);
  const [imgIdx, setImgIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const property = properties.find((p) => p.slug === slug);
  const agent = property ? agents.find((a) => a.id === property.agentId) : null;

  if (!property) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-navy dark:text-white mb-4">Property not found</h1>
          <Link href="/properties" className="btn-gold text-white px-6 py-3 rounded-xl font-semibold">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const waMsg = `Hi Sarhad Real Estates, I'm interested in "${property.title.en}". Please send more information.`;
  const agentWaMsg = `Hi ${agent?.name}, I'm interested in "${property.title.en}" — please share more details.`;

  const typeLabels: Record<string, { en: string; fa: string; ps: string }> = {
    house: { en: "House", fa: "خانه", ps: "کور" },
    apartment: { en: "Apartment", fa: "آپارتمان", ps: "اپارتمان" },
    villa: { en: "Villa", fa: "ویلا", ps: "ویلا" },
    commercial: { en: "Commercial", fa: "تجاری", ps: "سوداګریز" },
    office: { en: "Office", fa: "دفتر", ps: "دفتر" },
    land: { en: "Land", fa: "زمین", ps: "ځمکه" },
    luxury: { en: "Luxury", fa: "لوکس", ps: "لوکس" },
  };

  const nearbyPlaces = ["School", "Hospital", "Shopping Mall", "Mosque", "Park", "Restaurant", "Bank", "Airport"];

  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-navy-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-gold">Properties</Link>
          <span>/</span>
          <span className="text-navy dark:text-white font-medium truncate">{property.title.en}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <div className="bg-white dark:bg-navy-light rounded-2xl overflow-hidden shadow-xl mb-6">
              <div className="relative h-[400px] sm:h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imgIdx}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={property.images[imgIdx]}
                      alt={property.title[locale]}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {property.featured && (
                  <div className="absolute top-4 left-4 bg-gold text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                    <Star className="w-4 h-4 fill-white" /> Featured
                  </div>
                )}

                {property.images.length > 1 && (
                  <>
                    <button onClick={() => setImgIdx((i) => (i - 1 + property.images.length) % property.images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg">
                      <ChevronLeft className="w-5 h-5 text-navy" />
                    </button>
                    <button onClick={() => setImgIdx((i) => (i + 1) % property.images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg">
                      <ChevronRight className="w-5 h-5 text-navy" />
                    </button>
                  </>
                )}
              </div>

              {property.images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {property.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIdx(i)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        i === imgIdx ? "border-gold" : "border-transparent opacity-60"
                      }`}
                    >
                      <Image src={img} alt="" width={80} height={80} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Price */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                <div>
                  <span className="inline-block bg-gradient-navy text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3 capitalize">
                    {typeLabels[property.type]?.[locale] || property.type} · For {property.listingType === "buy" ? "Sale" : "Rent"}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold font-display text-navy dark:text-white mb-2">
                    {property.title[locale]}
                  </h1>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <MapPin className="w-4 h-4 text-gold" />
                    {property.district}, {property.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold font-display text-gold">
                    {formatPrice(property.price, locale)}
                    {property.listingType === "rent" && <span className="text-base font-normal text-slate-500">/mo</span>}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> {t.propertyDetail.available}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-5">Property Details</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Bed, label: t.propertyDetail.bedrooms, value: property.bedrooms || "-" },
                  { icon: Bath, label: t.propertyDetail.bathrooms, value: property.bathrooms || "-" },
                  { icon: Maximize, label: t.propertyDetail.area, value: `${property.area} m²` },
                  { icon: Calendar, label: t.propertyDetail.yearBuilt, value: property.yearBuilt || "-" },
                ].map((s, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-navy-dark rounded-xl p-4 text-center">
                    <s.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                    <div className="text-lg font-bold text-navy dark:text-white">{s.value}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4">Description</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{property.description[locale]}</p>
            </div>

            {/* Amenities & Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {property.amenities.length > 0 && (
                <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-bold text-navy dark:text-white mb-4">{t.propertyDetail.amenities}</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {property.amenities.map((a) => (
                      <div key={a} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> {a}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {property.features.length > 0 && (
                <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-bold text-navy dark:text-white mb-4">{t.propertyDetail.features}</h2>
                  <div className="flex flex-wrap gap-2">
                    {property.features.map((f) => (
                      <span key={f} className="px-3 py-1.5 bg-gold/10 text-gold text-sm font-medium rounded-full border border-gold/20">{f}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Map */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4">{t.propertyDetail.location}</h2>
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                <iframe
                  src={SITE_CONFIG.mapsEmbed}
                  width="100%" height="350" style={{ border: 0 }}
                  loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="Property Location"
                />
              </div>
            </div>

            {/* Nearby */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4">{t.propertyDetail.nearby}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {nearbyPlaces.map((p) => (
                  <div key={p} className="bg-slate-50 dark:bg-navy-dark rounded-xl p-3 text-center">
                    <div className="text-sm font-medium text-navy dark:text-white">{p}</div>
                    <div className="text-xs text-slate-500">~{(Math.random() * 2 + 0.5).toFixed(1)} km</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Actions */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-5 shadow-sm sticky top-28">
              <div className="flex gap-2 mb-5">
                <button
                  onClick={() => setSaved(!saved)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    saved ? "bg-gold text-white" : "bg-slate-100 dark:bg-navy-dark text-slate-600 dark:text-slate-300"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? "fill-white" : ""}`} />
                  {t.propertyDetail.save}
                </button>
                <button className="w-11 h-11 rounded-lg bg-slate-100 dark:bg-navy-dark flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-gold hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <a href={`tel:${agent?.phone || SITE_CONFIG.phone}`} className="btn-navy text-white w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" /> {t.propertyDetail.call}
                </a>
                <a
                  href={generateWhatsAppLink(SITE_CONFIG.whatsapp, waMsg)}
                  target="_blank" rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> {t.propertyDetail.whatsapp}
                </a>
              </div>
            </div>

            {/* Agent Card */}
            {agent && (
              <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-6 text-white shadow-xl">
                <h3 className="text-sm text-gold font-semibold uppercase tracking-wider mb-4">{t.propertyDetail.agent}</h3>
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={agent.photo} alt={agent.name}
                    width={64} height={64}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <div className="font-bold text-lg">{agent.name}</div>
                    <div className="text-sm text-white/70">{agent.position[locale]}</div>
                    <div className="flex items-center gap-1 mt-1 text-xs">
                      <Star className="w-3 h-3 fill-gold text-gold" />
                      <span>{agent.rating} · {agent.experience}+ {t.agents.experience}</span>
                    </div>
                  </div>
                </div>
                <a
                  href={generateWhatsAppLink(agent.whatsapp, agentWaMsg)}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-gold text-white w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> {t.propertyDetail.contactAgent}
                </a>
              </div>
            )}

            {/* Quick Inquiry */}
            <div className="bg-white dark:bg-navy-light rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-navy dark:text-white mb-4">{t.propertyDetail.inquiry}</h3>
              <QuickInquiryForm propertyTitle={property.title.en} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickInquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const { locale } = useLang();
  const t = getTranslation(locale);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState(`I'm interested in "${propertyTitle}"`);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    }, 1000);
  };

  if (sent) {
    return (
      <div className="text-center py-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-3">
          <Check className="w-8 h-8" />
        </div>
        <p className="font-semibold text-emerald-600">{t.contact.form.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t.contact.form.name}
        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-dark text-sm focus:ring-2 focus:ring-gold focus:border-transparent"
      />
      <input
        required type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={t.contact.form.phone}
        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-dark text-sm focus:ring-2 focus:ring-gold focus:border-transparent"
      />
      <textarea
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        rows={3}
        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-dark text-sm focus:ring-2 focus:ring-gold focus:border-transparent resize-none"
      />
      <button type="submit" disabled={loading} className="btn-gold text-white w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2">
        <Send className="w-4 h-4" />
        {loading ? "..." : t.propertyDetail.inquireNow}
      </button>
    </form>
  );
}
