"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle2, Quote } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

export function TestimonialsSection() {
  const { testimonials } = useAdminStore();

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" style={{ backgroundColor: "#0f1f3d" }}>
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-bold text-blue-400 uppercase tracking-widest mb-4"
          >
            Müşteri Deneyimleri
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-black text-white tracking-tight"
          >
            Gerçek İnsanlar,
            <br />Gerçek Deneyimler.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              whileHover={{ y: -5 }}
              className="flex flex-col bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-white/20 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-0.5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-5 h-5 text-blue-500/30" />
              </div>

              <span className="inline-block mb-4 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-300 w-fit">
                {t.insuranceType}
              </span>

              <p className="text-sm text-white/55 leading-relaxed flex-1 mb-5">
                &ldquo;{t.comment}&rdquo;
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {t.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center space-x-1">
                    <span className="text-xs font-bold text-white truncate">{t.name}</span>
                    {t.verified && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                  </div>
                  <div className="text-[10px] text-white/30 truncate">{t.location || t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
