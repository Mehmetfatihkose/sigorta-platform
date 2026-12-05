"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ear, Scale, HeartHandshake, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    num: "01",
    icon: Ear,
    title: "İhtiyacınızı Anlıyoruz",
    desc: "Hayatınızdaki gerçek riskleri dinleyerek, standart bir poliçe listesi sunmak yerine size özgü bir güvence haritası çıkarıyoruz.",
    accent: "#3b82f6",
  },
  {
    num: "02",
    icon: Scale,
    title: "Alternatifleri Değerlendiriyoruz",
    desc: "6 anlaşmalı sigorta şirketinin teminat, muafiyet ve fiyat farklarını tarafsızca karşılaştırarak en uygun seçeneği belirliyoruz.",
    accent: "#8b5cf6",
  },
  {
    num: "03",
    icon: HeartHandshake,
    title: "Poliçe Sonrası Yanınızda Oluyoruz",
    desc: "Hasar, yenileme veya zeyilname süreçlerinde özel danışmanınız ve 7/24 hasar masamız her zaman erişilebilir durumda.",
    accent: "#10b981",
  },
];

export function InsurancePhilosophy() {
  return (
    <section className="py-24 lg:py-32 border-b border-white/5 relative overflow-hidden" style={{ backgroundColor: "#0f1f3d" }}>
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-20" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest mb-5">Çalışma Anlayışımız</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
              Sigorta, Poliçeyi
              <br />
              <span className="text-blue-400">Düzenlemekle Bitmez.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <p className="text-base text-white/50 leading-relaxed mb-6">
              Doğru poliçeyi seçmek kadar, ihtiyaç anında yanınızda olacak doğru danışmana sahip olmak da önemlidir.
            </p>
            <Link
              href="/hakkimizda"
              className="inline-flex items-center space-x-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors group"
            >
              <span>Daha Fazla Bilgi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="relative bg-white/5 border border-white/10 rounded-2xl p-8 overflow-hidden group hover:bg-white/8 hover:border-white/20 transition-all duration-300 cursor-default"
              >
                {/* Big number bg */}
                <div className="absolute -top-3 -right-1 text-[90px] font-black leading-none select-none pointer-events-none text-white/5 group-hover:text-white/8 transition-colors">
                  {step.num}
                </div>

                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 relative z-10"
                  style={{ backgroundColor: `${step.accent}20`, border: `1px solid ${step.accent}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color: step.accent }} />
                </div>

                <div className="w-8 h-0.5 rounded-full mb-4 relative z-10" style={{ backgroundColor: step.accent }} />

                <h3 className="text-base font-bold text-white mb-3 relative z-10">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed relative z-10">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
