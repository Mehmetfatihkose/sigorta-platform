"use client";

import React from "react";
import { useAdminStore } from "@/lib/admin-store";
import { ShieldAlert, CheckCircle2, Clock } from "lucide-react";

export function CaseStudiesSection() {
  const { caseStudies } = useAdminStore();
  return (
    <section id="vaka-analizleri" className="bg-white py-20 lg:py-28 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Gerçek Hasar Çözümleri & Vaka Analizleri</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Hasar Anında Müşterilerimiz İçin Ne Yaptık?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Sigortanın gerçek değeri hasar anında ortaya çıkar. Acentemizin özel hasar avukatları ve bağımsız eksperleri ile çözüme kavuşturduğu gerçek vaka örnekleri:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between hover:shadow-xl hover:border-blue-300 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                    {item.sector}
                  </span>
                  <div className="flex items-center space-x-1 text-emerald-700 text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{item.timeline}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">{item.summary}</p>
              </div>
              <div className="pt-4 border-t border-slate-200/80">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="line-clamp-1">{item.benefit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
