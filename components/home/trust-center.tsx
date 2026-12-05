"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Award, Building2, Users, TrendingUp } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

function CountUp({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const steps = 50;
    const increment = to / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= to) { setVal(to); clearInterval(timer); }
      else setVal(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{val}{suffix}</span>;
}

const defaultStatIcons = [Award, Building2, Users, TrendingUp];

export function TrustCenter() {
  const { agency, stats } = useAdminStore();

  const displayStats = stats && stats.length > 0 ? stats : [
    { label: "Yıllık Kurumsal Hafıza", value: 12, suffix: " Yıl", prefix: "+", description: "Sektörel güven ve risk danışmanlığı" },
    { label: "Aktif Portföy", value: 65, suffix: ".000", prefix: "+", description: "Türkiye genelinde güvenli poliçe" },
    { label: "Akredite Şirket", value: 6, suffix: " Şirket", prefix: "", description: "Doğrudan reasürans gücü" },
    { label: "Hasar Çözüm Oranı", value: 99.8, suffix: "", prefix: "%", description: "Acente özel eksper & avukat takibi" },
  ];

  return (
    <section className="bg-white border-b border-slate-100 relative overflow-hidden">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 rounded-2xl overflow-hidden border border-slate-100">
          {displayStats.map((s, i) => {
            const Icon = defaultStatIcons[i % defaultStatIcons.length] || Award;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-white px-6 py-8 flex flex-col items-center text-center group hover:bg-slate-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-none mb-1.5">
                  <CountUp to={s.value} suffix={s.suffix} prefix={s.prefix} />
                </div>
                <div className="text-sm font-bold text-slate-700 mb-1">{s.label}</div>
                <div className="text-xs text-slate-400">{s.description}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {[
            `TOBB: ${agency.tobbPlateNo || "T231127-TC4T"}`,
            agency.hazineRegistration || "T.C. Hazine Lisanslı A Grubu Acente",
            "256-Bit SSL & KVKK",
            "%100 Ücretsiz Teklif",
          ].map((item) => (
            <div key={item} className="flex items-center space-x-2 text-[11px] text-slate-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
