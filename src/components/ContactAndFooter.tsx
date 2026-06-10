"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone, Mail, MapPin, MessageCircle, Send,
  Home, Building2, Castle, Store, Briefcase, Mountain, Crown,
  Clock, Globe2,
} from "lucide-react";
const Facebook = (p: any) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
const Instagram = (p: any) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const Twitter = (p: any) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const Youtube = (p: any) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
const Linkedin = (p: any) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
import { useLang } from "./ThemeProvider";
import { getTranslation } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/data";

// ============ Contact Form Section ============
export function ContactSection() {
  const { locale } = useLang();
  const t = getTranslation(locale);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", type: "", budget: "", message: "", contactMethod: "whatsapp",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Contact</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-navy dark:text-white mb-4">{t.contact.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t.contact.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-gradient-navy rounded-2xl p-8 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gold/10 blur-3xl -translate-y-32 translate-x-32" />
            <div className="relative space-y-6">
              <h3 className="text-2xl font-bold font-display mb-6">{locale === "fa" ? "اطلاعات تماس" : locale === "ps" ? "د اړیکې معلومات" : "Contact Information"}</h3>

              <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-start gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/40 transition-colors">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <div className="font-semibold">{locale === "fa" ? "تلفن" : locale === "ps" ? "تلیفون" : "Phone"}</div>
                  <div className="text-white/70 text-sm">{SITE_CONFIG.phone}</div>
                </div>
              </a>

              <a href={`https://wa.me/${SITE_CONFIG.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/40 transition-colors">
                  <MessageCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-white/70 text-sm">{SITE_CONFIG.phone}</div>
                </div>
              </a>

              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-start gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-blue-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-400/40 transition-colors">
                  <Mail className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <div className="font-semibold">{locale === "fa" ? "ایمیل" : locale === "ps" ? "بریښنالیک" : "Email"}</div>
                  <div className="text-white/70 text-sm">{SITE_CONFIG.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-400/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                  <div className="font-semibold">{locale === "fa" ? "آدرس" : locale === "ps" ? "پته" : "Address"}</div>
                  <div className="text-white/70 text-sm">{SITE_CONFIG.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-400/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-orange-300" />
                </div>
                <div>
                  <div className="font-semibold">{locale === "fa" ? "ساعات کاری" : locale === "ps" ? "د کار ساعتونه" : "Working Hours"}</div>
                  <div className="text-white/70 text-sm">Sat-Thu: 8AM - 6PM</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white dark:bg-navy-light rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label={t.contact.form.name} required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Field label={t.contact.form.phone} required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} type="tel" />
              <Field label={t.contact.form.email} value={form.email} onChange={(v) => setForm({ ...form, email: v })} type="email" />
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">{t.contact.form.propertyType}</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-transparent"
                >
                  <option value="">{locale === "fa" ? "انتخاب کنید" : locale === "ps" ? "وټاکئ" : "Select..."}</option>
                  {["House","Apartment","Villa","Commercial","Office","Land","Luxury"].map(x => (
                    <option key={x} value={x}>{x}</option>
                  ))}
                </select>
              </div>
              <Field label={t.contact.form.budget} value={form.budget} onChange={(v) => setForm({ ...form, budget: v })} />
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">{t.contact.form.contactMethod}</label>
                <div className="flex gap-2">
                  {[
                    { v: "call", label: t.contact.form.call },
                    { v: "whatsapp", label: t.contact.form.whatsapp },
                  ].map((opt) => (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => setForm({ ...form, contactMethod: opt.v })}
                      className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                        form.contactMethod === opt.v
                          ? "bg-gold text-white shadow-lg"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">{t.contact.form.message}</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-transparent resize-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-gold text-white mt-6 w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>{t.contact.form.sending}...</>
              ) : submitted ? (
                <>✓ {t.contact.form.success}</>
              ) : (
                <><Send className="w-5 h-5" /> {t.contact.form.submit}</>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", required = false }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy text-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-transparent"
      />
    </div>
  );
}

// ============ Footer ============
export function Footer() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  return (
    <footer className="bg-navy-dark text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center text-2xl">🏡</div>
              <div>
                <div className="font-bold text-xl font-display">Sarhad</div>
                <div className="text-[10px] tracking-widest uppercase text-gold">Real Estates</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              {locale === "fa"
                ? "پلتفرم پیشرو املاک افغانستان که از سال ۲۰۱۰ به خانواده‌ها و سرمایه‌گذاران خدمت می‌کند."
                : locale === "ps"
                ? "د افغانستان مخکښ املاک پلیټفارم چې له ۲۰۱۰ راهیسې کورنیو او پانګوالو ته خدمت کوي."
                : "Afghanistan's leading real estate platform, serving families and investors since 2010."}
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Twitter, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-gold flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-5 text-gold">{t.footer.quickLinks}</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/", label: t.nav.home },
                { href: "/properties", label: t.nav.properties },
                { href: "/about", label: t.nav.about },
                { href: "/contact", label: t.nav.contact },
                { href: "/#agents", label: t.nav.agents },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/60 hover:text-gold transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-5 text-gold">{t.footer.categories}</h4>
            <ul className="space-y-3 text-sm">
              {[
                { icon: Home, label: "Houses" },
                { icon: Building2, label: "Apartments" },
                { icon: Castle, label: "Villas" },
                { icon: Store, label: "Commercial" },
                { icon: Briefcase, label: "Offices" },
                { icon: Mountain, label: "Land" },
                { icon: Crown, label: "Luxury" },
              ].map((c) => (
                <li key={c.label}>
                  <Link href="/properties" className="text-white/60 hover:text-gold transition-colors flex items-center gap-2">
                    <c.icon className="w-3 h-3" /> {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-5 text-gold">{t.footer.newsletter}</h4>
            <p className="text-white/60 text-sm mb-4">{t.footer.newsletterDesc}</p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder={t.footer.emailPlaceholder}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/40 focus:ring-2 focus:ring-gold focus:border-transparent"
              />
              <button className="btn-gold text-white w-full py-2.5 rounded-lg text-sm font-semibold">
                {t.footer.subscribe}
              </button>
            </div>
            <div className="mt-6 space-y-2 text-sm text-white/60">
              <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone className="w-3 h-3" /> {SITE_CONFIG.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 hover:text-gold transition-colors">
                <Mail className="w-3 h-3" /> {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Sarhad Real Estates. {t.footer.rights}.
          </p>
          <div className="flex gap-4 text-xs text-white/40">
            <Link href="/" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/" className="hover:text-gold">Terms of Service</Link>
            <Link href="/" className="hover:text-gold">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============ Floating WhatsApp Button ============
export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent("Hi Sarhad Real Estates, I'm interested in your properties.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-all animate-bounce"
      style={{ animationDuration: "3s" }}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold">1</span>
    </a>
  );
}
