import React, { Suspense } from "react";
import type { Metadata } from "next";
import { QuoteWizard } from "@/components/quote/quote-wizard";
import { Clock, CheckCircle2, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Online Sigorta Teklifi Al | 6 Şirketi Anında Karşılaştır",
  description:
    "Kasko, Trafik Sigortası, Tamamlayıcı Sağlık, Konut, DASK ve İşyeri sigortası için 6 anlaşmalı şirketten 15 dakikada en uygun teklifleri alın.",
};

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Compact top bar */}
      <div className="bg-white border-b border-slate-100 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight">Size Özel Teklif</h1>
              <p className="text-xs text-slate-500 mt-0.5">Yaklaşık 1 dakikanızı alır.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                Ücretsiz
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-500" />
                15 dk&apos;da geri dönüş
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                SSL & KVKK
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Wizard — full focus */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center animate-pulse">
              <div className="h-6 bg-slate-200 rounded w-1/3 mx-auto mb-4" />
              <div className="h-4 bg-slate-100 rounded w-1/2 mx-auto" />
            </div>
          }
        >
          <QuoteWizard />
        </Suspense>
      </div>
    </div>
  );
}
