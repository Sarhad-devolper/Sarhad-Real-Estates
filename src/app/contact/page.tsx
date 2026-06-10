"use client";

import { motion } from "framer-motion";
import { ContactSection } from "@/components/ContactAndFooter";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useLang } from "@/components/ThemeProvider";

export default function ContactPage() {
  const { locale } = useLang();

  return (
    <div className="pt-28 pb-20">
      {/* Hero */}
    <section
      className="py-20 relative overflow-hidden"
      style={{ backgroundImage: "url('/images/contact-hero.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Full dark overlay */}
      <div className="absolute inset-0 bg-navy/70" />
      {/* Gold blur accent */}
      <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-gold/20 blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 text-center relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-4">
            ✦ Contact
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold font-display text-white mb-6">
            {locale === "fa" ? "تماس با ما" : locale === "ps" ? "له موږ سره اړیکه" : "Get In Touch"}
          </h1>
          <p className="text-white text-lg max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            {locale === "fa"
              ? "ما آماده پاسخگویی به سوالات شما هستیم. با ما تماس بگیرید!"
              : locale === "ps"
              ? "موږ ستاسو پوښتنو ته د ځواب ویلو لپاره چمتو یو. له موږ سره اړیکه ونیسئ!"
              : "We're ready to answer your questions and help you find the perfect property."}
          </p>
        </motion.div>
      </div>
    </section>

      {/* Quick Contact Cards */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-28 relative z-10">
            {[
              { icon: Phone, label: "Phone", value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}`, color: "bg-blue-500" },
              { icon: MessageCircle, label: "WhatsApp", value: "Chat now", href: `https://wa.me/${SITE_CONFIG.whatsapp}`, color: "bg-green-500" },
              { icon: Mail, label: "Email", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}`, color: "bg-purple-500" },
              { icon: MapPin, label: "Office", value: "Wazir Akbar Khan", href: "#map", color: "bg-gold" },
            ].map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-navy-light rounded-2xl p-5 text-center shadow-xl hover-lift border border-slate-100 dark:border-slate-800"
              >
                <div className={`w-12 h-12 ${c.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <c.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">{c.label}</div>
                <div className="text-sm font-bold text-navy dark:text-white truncate">{c.value}</div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactSection />

      {/* Map */}
      <section id="map" className="py-20 bg-slate-50 dark:bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Location</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-navy dark:text-white mb-2">
              {locale === "fa" ? "بازدید از دفتر ما" : locale === "ps" ? "زموږ د دفتر لیدنه" : "Visit Our Office"}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 flex items-center justify-center gap-2 mt-4">
              <Clock className="w-4 h-4 text-gold" />
              Sat-Thu: 8:00 AM – 6:00 PM
            </p>
          </motion.div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
            <iframe
              src={SITE_CONFIG.mapsEmbed}
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sarhad Real Estates Office Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
