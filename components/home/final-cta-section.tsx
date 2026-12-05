"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

export function FinalCtaSection() {
  const { agency } = useAdminStore();

  return (
    <section className="relative overflow-hidden py-28 lg:py-36" style={{ backgroundColor: "#060d1a" }}>
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)" }} />
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[11px] font-bold text-blue-400 uppercase tracking-widest mb-8"
        >
          Harekete Geçin
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.02] mb-6"
        >
          Riskleri
          <br />
          <span style={{ background: "linear-gradient(135deg, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Ertelemeyin.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-lg text-white/40 leading-relaxed max-w-xl mx-auto mb-12"
        >
          Bugün kendiniz, aileniz ve işletmeniz için doğru güvenceyi birlikte oluşturalım.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <Link
            href="/teklif-al"
            className="group inline-flex items-center space-x-2 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-2xl transition-all hover:-translate-y-1"
            style={{ boxShadow: "0 20px 40px rgba(37,99,235,0.35)" }}
          >
            <span>Size Özel Çözümü Bulun</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href={`tel:${agency.phoneRaw}`}
            className="inline-flex items-center space-x-3 px-8 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold text-base transition-all hover:-translate-y-1"
          >
            <PhoneCall className="w-5 h-5 text-blue-400" />
            <span>{agency.phone}</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/25 font-medium"
        >
          {["%100 Ücretsiz Teklif", "T.C. Hazine Lisanslı", "KVKK Uyumlu", "SSL Korumalı"].map((item) => (
            <div key={item} className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
