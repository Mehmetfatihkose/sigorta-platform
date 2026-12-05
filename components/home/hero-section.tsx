"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { QuickQuoteWidget } from "./quick-quote-widget";

const defaultBaseSlides = [
  {
    id: 1,
    tag: "Güvenilir Sigorta Danışmanlığı",
    headline: "Risklerinizi",
    highlight: "Birlikte",
    headline2: "Yönetin.",
    sub: "Hayatınızı, aracınızı, evinizi ve işletmenizi korumak için yalnızca bir poliçe değil; ihtiyacınıza uygun, sürdürülebilir bir güvence planı oluşturuyoruz.",
    cta: "Size Özel Çözümü Keşfedin",
    ctaHref: "/teklif-al",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&auto=format&fit=crop&q=80",
    accent: "bg-blue-600",
    accentText: "text-blue-400",
  },
  {
    id: 2,
    tag: "Oto & Filo Sigortaları",
    headline: "Aracınız Her",
    highlight: "Koşulda",
    headline2: "Güvende.",
    sub: "Kasko, Zorunlu Trafik ve Limitsiz İMM güvencesiyle 6 sigorta şirketinin en avantajlı tekliflerini 15 dakikada karşılaştırıyoruz.",
    cta: "Kasko Teklifi Al",
    ctaHref: "/teklif-al?product=kasko",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1400&auto=format&fit=crop&q=80",
    accent: "bg-sky-600",
    accentText: "text-sky-400",
  },
  {
    id: 3,
    tag: "Sağlık & Yaşam Güvenceleri",
    headline: "Sağlığınız",
    highlight: "Önceliğimiz,",
    headline2: "Güvenceniz.",
    sub: "SGK anlaşmalı özel hastanelerde 0 TL fark ücreti ile A sınıfı tedavi. Tamamlayıcı Sağlık Sigortası ile ailenizi koruyun.",
    cta: "Sağlık Teklifi Al",
    ctaHref: "/teklif-al?product=tamamlayici-saglik",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1400&auto=format&fit=crop&q=80",
    accent: "bg-emerald-600",
    accentText: "text-emerald-400",
  },
  {
    id: 4,
    tag: "Kurumsal & Endüstriyel Riskler",
    headline: "İşletmenizi",
    highlight: "Tam Kapsamlı",
    headline2: "Koruyun.",
    sub: "Fabrika, plaza, depo ve ofislerinizi yangın, iş durması, makine kırılması ve işveren mali mesuliyetine karşı güvenceye alın.",
    cta: "İşyeri Teklifi Al",
    ctaHref: "/teklif-al?product=isyeri-sigortasi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&auto=format&fit=crop&q=80",
    accent: "bg-violet-600",
    accentText: "text-violet-400",
  },
];

const AUTOPLAY_INTERVAL = 5500;

export function HeroSection() {
  const { hero } = useAdminStore();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
    {
      id: 1,
      tag: "Güvenilir Sigorta Danışmanlığı",
      headline: hero?.headline || defaultBaseSlides[0].headline,
      highlight: hero?.headlineHighlight || defaultBaseSlides[0].highlight,
      headline2: "Yönetin.",
      sub: hero?.subtitle || defaultBaseSlides[0].sub,
      cta: hero?.ctaPrimary || defaultBaseSlides[0].cta,
      ctaHref: "/teklif-al",
      image: hero?.mainImage || defaultBaseSlides[0].image,
      accent: "bg-blue-600",
      accentText: "text-blue-400",
    },
    ...defaultBaseSlides.slice(1),
  ];

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [slides.length]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(t);
  }, [paused, next]);

  const slide = slides[current];

  return (
    <section
      className="relative overflow-hidden bg-[#0f1f3d] min-h-[70vh] flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background images - all mounted, opacity toggled */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={s.image}
            alt={s.headline}
            fill
            priority={i === 0}
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1f3d]/95 via-[#0f1f3d]/70 to-[#0f1f3d]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f3d]/50 via-transparent to-transparent" />
        </div>
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Hero Slider Text */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0.8, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.8, y: -10 }}
                transition={{ duration: 0.35 }}
                className="space-y-5 sm:space-y-6"
              >
                {/* Tag */}
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold uppercase tracking-widest text-white/75">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>{slide.tag}</span>
                </div>

                {/* Headline */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-tight sm:leading-[1.12] tracking-tight">
                  {slide.headline}{" "}
                  <span className={slide.accentText}>{slide.highlight}</span>{" "}
                  {slide.headline2}
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">
                  {slide.sub}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={slide.ctaHref}
                    className={`group inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl ${slide.accent} hover:opacity-90 text-white font-bold text-sm shadow-xl transition-all hover:-translate-y-0.5`}
                  >
                    <span>{slide.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href="/hakkimizda"
                    className="inline-flex items-center px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white/80 hover:text-white font-semibold text-sm transition-all"
                  >
                    Acentemizi Tanıyın
                  </Link>
                </div>

                {/* Trust dots */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1">
                  {[
                    { dot: "bg-emerald-400", text: hero?.badge1 || "6 Anlaşmalı Şirket" },
                    { dot: "bg-blue-400", text: hero?.badge2 || "15 Dakikada Hızlı Teklif" },
                    { dot: "bg-violet-400", text: hero?.badge3 || "7/24 Kesintisiz Hasar Desteği" },
                  ].map((b, i) => (
                    <div key={`${b.text}-${i}`} className="flex items-center space-x-2 text-xs text-white/60 font-medium">
                      <div className={`w-1.5 h-1.5 rounded-full ${b.dot}`} />
                      <span>{b.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Quick Quote Widget with Plate & License Serial */}
          <div className="lg:col-span-5 relative">
            <QuickQuoteWidget />
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Dot indicators */}
          <div className="flex items-center space-x-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? "w-8 h-2 bg-white"
                    : "w-2 h-2 bg-white/30 hover:bg-white/60"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className="hidden sm:flex items-center space-x-1 text-xs text-white/50 font-mono">
            <span className="text-white/80 font-bold">{String(current + 1).padStart(2, "0")}</span>
            <span>/</span>
            <span>{String(slides.length).padStart(2, "0")}</span>
          </div>

          {/* Prev / Next */}
          <div className="flex items-center space-x-2">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
              aria-label="Önceki"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
              aria-label="Sonraki"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Autoplay progress line */}
      {!paused && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-20">
          <motion.div
            key={current}
            className="h-full bg-blue-500/60"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: AUTOPLAY_INTERVAL / 1000, ease: "linear" }}
          />
        </div>
      )}
    </section>
  );
}
