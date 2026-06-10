"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Home, Building2, Castle, Store, Briefcase, Mountain, Crown,
  CheckCircle2, Users, Shield, MapPin, Scale, Headphones, MessageCircle,
  Star, Phone, Mail, Award, Calendar,
} from "lucide-react";
import { useLang } from "./ThemeProvider";
import { getTranslation } from "@/lib/i18n";
import { properties, locations, categories, testimonials, agents } from "@/lib/data";
import PropertyCard from "./PropertyCard";
import { generateWhatsAppLink, formatPrice } from "@/lib/utils";

const iconMap: Record<string, typeof Home> = { Home, Building2, Castle, Store, Briefcase, Mountain, Crown };

// ============ Featured Properties ============
export function FeaturedProperties() {
  const { locale } = useLang();
  const t = getTranslation(locale);
  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <section id="featured" className="py-24 bg-slate-50 dark:bg-navy-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ {t.featured.title}</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">
            {t.featured.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.featured.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/properties" className="btn-navy text-white px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2 shadow-xl">
            {t.hero.browseProperties} →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============ Categories ============
export function Categories() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Categories</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">{t.categories.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.categories.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Home;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group cursor-pointer"
              >
                <Link href={`/properties?type=${cat.id}`} className="block">
                  <div className={`rounded-2xl bg-gradient-to-br ${cat.color} p-6 text-center text-white hover-lift relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                    <Icon className="w-10 h-10 mx-auto mb-3 relative" />
                    <div className="font-bold text-sm mb-1 relative">{cat.label[locale]}</div>
                    <div className="text-xs opacity-80 relative">{cat.count} {t.categories.properties}</div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============ Why Choose Us ============
export function WhyChooseUs() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  const extraIcons = [Shield, Users, Scale, MapPin, Headphones, MessageCircle];
  const whyIcons = [CheckCircle2, Users, Shield, MapPin, Scale, Headphones];

  return (
    <section className="py-24 bg-gradient-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-500 blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ {t.whyUs.title}</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white mb-4 whitespace-pre-line">{t.whyUs.title}</h2>
          <p className="text-white/70 text-lg">{t.whyUs.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyUs.items.map((item, i) => {
            const Icon = whyIcons[i] || CheckCircle2;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group glass rounded-2xl p-8 hover:bg-white/10 transition-all hover-lift"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============ Locations ============
export function Locations() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Locations</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">{t.locations.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.locations.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group rounded-2xl overflow-hidden cursor-pointer relative hover-lift"
            >
              <Link href={`/properties?district=${loc.name}`}>
                <div className="relative h-56 overflow-hidden rounded-2xl">
                  <Image
                    src={loc.image}
                    alt={loc.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover zoom-img"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <h3 className="text-white font-bold text-lg mb-1">
                      {locale === "fa" ? loc.nameFa : locale === "ps" ? loc.namePs : loc.name}
                    </h3>
                    <p className="text-white/70 text-xs line-clamp-2 mb-2">{loc.description[locale]}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gold text-sm font-semibold">{loc.propertyCount} {t.categories.properties}</span>
                      <span className="text-white/80 text-xs font-medium group-hover:text-gold transition-colors">{t.locations.viewProperties} →</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ Latest Properties ============
export function LatestProperties() {
  const { locale } = useLang();
  const t = getTranslation(locale);
  const latest = properties.slice().sort((a, b) => b.yearBuilt - a.yearBuilt);

  return (
    <section id="latest" className="py-24 bg-slate-50 dark:bg-navy-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Latest</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">{t.latest.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.latest.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {latest.slice(0, 8).map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ Agents ============
export function Agents() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  return (
    <section id="agents" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Our Team</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">{t.agents.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.agents.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl bg-white dark:bg-navy-light border border-slate-100 dark:border-slate-800 overflow-hidden hover-lift"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={agent.photo}
                  alt={agent.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover zoom-img"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                  <span className="flex items-center gap-1 bg-gold text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-white" /> {agent.rating}
                  </span>
                  <span className="text-white text-xs font-medium bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">
                    {agent.listings} {t.agents.listings}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-navy dark:text-white mb-1">{agent.name}</h3>
                <p className="text-gold text-sm font-medium mb-3">{agent.position[locale]}</p>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-4">
                  <Award className="w-3 h-3 text-gold" />
                  <span>{agent.experience}+ {t.agents.experience}</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex-1 btn-navy text-white text-center py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-4 h-4" /> {t.agents.contactAgent}
                  </a>
                  <a
                    href={generateWhatsAppLink(agent.whatsapp, "Hi, I found you on Sarhad Real Estates.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all hover:scale-110"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ Testimonials ============
export function Testimonials() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  return (
    <section className="py-24 bg-slate-50 dark:bg-navy-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Reviews</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">{t.testimonials.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.testimonials.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-navy-light rounded-2xl p-8 border border-slate-100 dark:border-slate-800 hover-lift relative"
            >
              <div className="absolute -top-4 left-8 text-6xl text-gold/30 font-serif leading-none">"</div>
              <div className="flex gap-1 mb-4">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic line-clamp-3">
                {test.text[locale]}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Image
                  src={test.avatar}
                  alt={test.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold"
                  loading="lazy"
                />
                <div>
                  <div className="font-bold text-navy dark:text-white">{test.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{test.role} · {test.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
