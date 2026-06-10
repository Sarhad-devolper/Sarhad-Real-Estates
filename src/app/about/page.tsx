"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Award, Target, Eye, Users, TrendingUp, Shield, Heart, Building2 } from "lucide-react";
import { useLang } from "@/components/ThemeProvider";
import { getTranslation } from "@/lib/i18n";
import { Agents } from "@/components/Sections";

export default function AboutPage() {
  const { locale } = useLang();
  const t = getTranslation(locale);

  return (
    <div className="pt-28 pb-20">
      {/* Hero */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundImage: "url('/images/about-hero.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-navy/70" />
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-gold/20 blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-4">✦ {t.about.title}</span>
            <h1 className="text-4xl sm:text-6xl font-bold font-display text-white mb-6">{t.about.title}</h1>
            <p className="text-white text-lg max-w-2xl mx-auto leading-relaxed drop-shadow-md">{t.about.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-navy dark:text-white mb-6">
                {locale === "fa" ? "داستان ما" : locale === "ps" ? "زموږ کیسه" : "Building Trust Since 2010"}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{t.about.story}</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {locale === "fa"
                  ? "ما با تمرکز بر شفافیت، صداقت و خدمات مشتری‌محور، اعتماد هزاران خانواده را جلب کرده‌ایم. تیم ما متشکل از متخصصان محلی است که هر گوشه کابل را می‌شناسند."
                  : locale === "ps"
                  ? "موږ د شفافیت، صداقت او د پیرودونکي متمرکز خدماتو په تمرکز سره د زرګونو کورنیو باور ترلاسه کړی. زموږ ټیم د محلي متخصصینو څخه جوړ دی چې د کابل هره سیمه پیژني."
                  : "With a focus on transparency, honesty, and client-centered service, we have earned the trust of thousands of families. Our team consists of local experts who know every corner of Kabul."}
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-64 rounded-2xl overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80" alt="Kabul" fill className="object-cover" loading="lazy" />
                  </div>
                  <div className="relative h-48 rounded-2xl overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" alt="Property" fill className="object-cover" loading="lazy" />
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="relative h-48 rounded-2xl overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" alt="Villa" fill className="object-cover" loading="lazy" />
                  </div>
                  <div className="relative h-64 rounded-2xl overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80" alt="House" fill className="object-cover" loading="lazy" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gradient-gold text-white rounded-2xl p-5 shadow-2xl">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-xs uppercase tracking-wide">{locale === "fa" ? "سال تجربه" : locale === "ps" ? "کاله تجربه" : "Years Experience"}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-50 dark:bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Building2, value: "500+", label: locale === "fa" ? "املاک فروخته شده" : locale === "ps" ? "خرڅ شوي املاک" : "Properties Sold" },
              { icon: Users, value: "1000+", label: locale === "fa" ? "مشتری راضی" : locale === "ps" ? "راضي پیرودونکي" : "Happy Clients" },
              { icon: Award, value: "50+", label: locale === "fa" ? "جایزه و تقدیر" : locale === "ps" ? "جایزې" : "Awards" },
              { icon: Shield, value: "100%", label: locale === "fa" ? "رضایت" : locale === "ps" ? "رضایت" : "Satisfaction" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-navy-light rounded-2xl p-6 text-center hover-lift border border-slate-100 dark:border-slate-800"
              >
                <s.icon className="w-10 h-10 text-gold mx-auto mb-3" />
                <div className="text-3xl font-bold font-display text-navy dark:text-white mb-1">{s.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-8 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gold/10 blur-2xl" />
            <Target className="w-12 h-12 text-gold mb-4 relative" />
            <h3 className="text-2xl font-bold font-display mb-3 relative">{t.about.mission}</h3>
            <p className="text-white/70 leading-relaxed relative">{t.about.missionText}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-gold to-gold-dark rounded-2xl p-8 text-white relative overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
            <Eye className="w-12 h-12 text-white mb-4 relative" />
            <h3 className="text-2xl font-bold font-display mb-3 relative">{t.about.vision}</h3>
            <p className="text-white/90 leading-relaxed relative">{t.about.visionText}</p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50 dark:bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-gold font-semibold text-sm uppercase tracking-widest mb-3">✦ Values</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-navy dark:text-white">
              {locale === "fa" ? "ارزش‌های ما" : locale === "ps" ? "زموږ ارزښتونه" : "Our Core Values"}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: { en: "Integrity", fa: "صداقت", ps: "صداقت" }, desc: { en: "Honest and transparent in every transaction", fa: "صداقت در هر معامله", ps: "په هره معامله کې صداقت" } },
              { icon: TrendingUp, title: { en: "Excellence", fa: "برتری", ps: "غوراوی" }, desc: { en: "Striving for the best results for clients", fa: "تلاش برای بهترین نتایج", ps: "د غوره پایلو لپاره هڅه" } },
              { icon: Shield, title: { en: "Trust", fa: "اعتماد", ps: "باور" }, desc: { en: "Building lasting relationships", fa: "ایجاد روابط پایدار", ps: "د دوامداره اړیکو جوړول" } },
              { icon: Users, title: { en: "Community", fa: "جامعه", ps: "ټولنه" }, desc: { en: "Serving the Afghan community worldwide", fa: "خدمت به جامعه افغانستان", ps: "د افغان ټولنې خدمت" } },
              { icon: Award, title: { en: "Expertise", fa: "تخصص", ps: "تخصص" }, desc: { en: "Deep knowledge of the local market", fa: "دانش عمیق بازار محلی", ps: "د محلي بازار ژوره پوهه" } },
              { icon: Building2, title: { en: "Quality", fa: "کیفیت", ps: "کیفیت" }, desc: { en: "Premium properties, premium service", fa: "املاک لوکس، خدمات لوکس", ps: "لوکس املاک، لوکس خدمتونه" } },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white dark:bg-navy-light rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover-lift"
              >
                <v.icon className="w-10 h-10 text-gold mb-3" />
                <h3 className="text-lg font-bold text-navy dark:text-white mb-2">{v.title[locale]}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{v.desc[locale]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <Agents />

      {/* CTA */}
      <section className="py-20 bg-gradient-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white mb-4">
            {locale === "fa" ? "آماده پیدا کردن خانه رویایی خود هستید؟" : locale === "ps" ? "د خپل خوبی کور موندلو ته چمتو یاست؟" : "Ready to Find Your Dream Home?"}
          </h2>
          <p className="text-white/70 text-lg mb-8">
            {locale === "fa" ? "با تیم ما تماس بگیرید و سفر خود را امروز آغاز کنید." : locale === "ps" ? "زموږ د ټیم سره اړیکه ونیسئ او خپل سفر نن پیل کړئ." : "Contact our team and start your journey today."}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/properties" className="btn-gold text-white px-8 py-4 rounded-xl font-semibold shadow-xl">
              {locale === "fa" ? "مشاهده املاک" : locale === "ps" ? "د املاکو لیدل" : "Browse Properties"}
            </Link>
            <Link href="/contact" className="glass text-white border border-white/30 px-8 py-4 rounded-xl font-semibold hover:bg-white/20">
              {locale === "fa" ? "تماس با ما" : locale === "ps" ? "له موږ سره اړیکه" : "Contact Us"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
