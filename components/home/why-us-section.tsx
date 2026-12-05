"use client";

import React from "react";
import { UserCheck, Network, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useAdminStore } from "@/lib/admin-store";

const ICONS = [UserCheck, Network, Zap, ShieldCheck];

export function WhyUsSection() {
  const { whyUs } = useAdminStore();
  return (
    <section id="neden-biz" className="bg-slate-50/60 py-20 lg:py-24 border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>KURUMSAL STANDARTLARIMIZ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Sigorta sürecini yalnızca poliçe düzenlemek olarak değil, ihtiyaçlarınızı anlayıp doğru çözümü sunmak olarak görüyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between hover:border-blue-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/teklif-al"
            className="inline-flex items-center space-x-2 text-sm font-bold text-blue-600 hover:text-blue-700 group"
          >
            <span>Avantajlı Sigorta Teklifinizi Hemen Alın</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}
