"use client";

import React from "react";
import { MessageSquare, Scale, FileCheck, ShieldCheck } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

const ICONS = [MessageSquare, Scale, FileCheck, ShieldCheck];

export function HowItWorks() {
  const { processSteps } = useAdminStore();
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ŞEFFAF SÜREÇ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Size Nasıl Yardımcı Oluyoruz?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Karmaşık sigortacılık süreçlerini 4 kolay ve şeffaf adımda sizin için yönetiyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={item.step}
                className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-7 flex flex-col justify-between hover:bg-white hover:border-blue-300 hover:shadow-lg transition-all duration-300 group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-blue-600/30 font-mono group-hover:text-blue-600 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-200/60 mt-6 flex items-center text-[11px] font-semibold text-slate-400">
                  <span>Adım {index + 1} / {processSteps.length}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
