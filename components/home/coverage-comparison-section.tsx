"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, X, Shield, Sparkles, ArrowRight, Info, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function CoverageComparisonSection() {
  const [activeTab, setActiveTab] = useState<"oto" | "saglik">("oto");

  const otoPlans = [
    {
      id: "trafik",
      name: "Trafik Sigortası",
      tag: "Yasal Zorunlu",
      desc: "Sadece kusurlu olduğunuz kazada karşı tarafın hasarlarını limitler dahilinde öder.",
      highlight: false,
    },
    {
      id: "dar-kasko",
      name: "Dar Kasko",
      tag: "Ekonomik",
      desc: "Sadece belirli riskleri (örneğin yalnızca yanma ve çalınma) kapsar.",
      highlight: false,
    },
    {
      id: "standart-kasko",
      name: "Standart Kasko",
      tag: "Temel Koruma",
      desc: "Ana teminatları karşılar, ek asistan ve İMM limitleri standarttır.",
      highlight: false,
    },
    {
      id: "full-kasko",
      name: "Genişletilmiş Kasko",
      tag: "En Çok Tercih Edilen",
      desc: "Sınırsız İMM, orijinal cam, yetkili servis, sel/dolu ve 15 gün ikame araç dahil tam koruma.",
      highlight: true,
    },
  ];

  const otoRows = [
    {
      feature: "Karşı Tarafa Verilen Maddi/Bedeni Hasar",
      trafik: "Yasal Limit (200.000 ₺)",
      dar: false,
      standart: false,
      full: "Sınırsız İMM Desteği",
    },
    {
      feature: "Kendi Aracınızın Çarpma & Çarpışma Hasarları",
      trafik: false,
      dar: false,
      standart: true,
      full: true,
    },
    {
      feature: "Araç Çalınması & Hırsızlık Girişimi",
      trafik: false,
      dar: true,
      standart: true,
      full: true,
    },
    {
      feature: "Yangın, İnfilak & Patlama Hasarları",
      trafik: false,
      dar: true,
      standart: true,
      full: true,
    },
    {
      feature: "Sel, Su Baskını, Dolu & Doğal Afetler",
      trafik: false,
      dar: false,
      standart: "Muafiyetli",
      full: "Muafiyetsiz Tam Onarım",
    },
    {
      feature: "Orijinal Cam Değişimi & Far/Ayna Koruması",
      trafik: false,
      dar: false,
      standart: "Eşdeğer Parça",
      full: "Orijinal Parça Garantisi",
    },
    {
      feature: "7/24 Ücretsiz Çekici & Yol Yardım",
      trafik: "Yılda 1 Kez (Kaza)",
      dar: false,
      standart: "Yılda 2 Kez",
      full: "Sınırsız (Kaza + Arıza)",
    },
    {
      feature: "Yetkili Servis Seçim Özgürlüğü",
      trafik: false,
      dar: false,
      standart: "Anlaşmalı Özel Servis",
      full: "Marka Yetkili Servisleri",
    },
    {
      feature: "İkame Araç Tahsisi (Kaza Anında)",
      trafik: false,
      dar: false,
      standart: "7 Gün (C Segment)",
      full: "15 Gün (Eşdeğer Segment)",
    },
    {
      feature: "Anahtar Kaybı & Yanlış Yakıt Dolumu",
      trafik: false,
      dar: false,
      standart: false,
      full: true,
    },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-xs font-black uppercase tracking-wider text-blue-300">
            <Shield className="w-3.5 h-3.5 text-blue-400" />
            <span>Şeffaf Poliçe Analizi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Hangi Poliçe Sizin İçin Doğru?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            6 sigorta şirketinin teminat şartlarını karşılaştırın; eksik teminatla sürpriz yaşamayın.
          </p>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-5 text-sm font-bold text-slate-400 w-2/6">
                  Teminat Kapsamı & Hizmetler
                </th>
                {otoPlans.map((p) => (
                  <th
                    key={p.id}
                    className={cn(
                      "p-5 text-center w-1/6 transition-colors",
                      p.highlight ? "bg-blue-600/20 border-x border-blue-500/40 relative" : ""
                    )}
                  >
                    {p.highlight && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md whitespace-nowrap">
                        ★ Önerilen
                      </span>
                    )}
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400 block mb-1">
                      {p.tag}
                    </span>
                    <span className="text-sm sm:text-base font-black text-white block">
                      {p.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
              {otoRows.map((row, i) => (
                <tr
                  key={i}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="p-4 sm:p-5 font-semibold text-slate-200">
                    {row.feature}
                  </td>
                  
                  {/* Trafik */}
                  <td className="p-4 sm:p-5 text-center">
                    {typeof row.trafik === "boolean" ? (
                      row.trafik ? (
                        <Check className="w-5 h-5 text-emerald-400 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-slate-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-xs text-amber-300 font-bold">{row.trafik}</span>
                    )}
                  </td>

                  {/* Dar Kasko */}
                  <td className="p-4 sm:p-5 text-center">
                    {typeof row.dar === "boolean" ? (
                      row.dar ? (
                        <Check className="w-5 h-5 text-emerald-400 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-slate-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-xs text-slate-300 font-medium">{row.dar}</span>
                    )}
                  </td>

                  {/* Standart Kasko */}
                  <td className="p-4 sm:p-5 text-center">
                    {typeof row.standart === "boolean" ? (
                      row.standart ? (
                        <Check className="w-5 h-5 text-emerald-400 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-slate-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-xs text-slate-300 font-medium">{row.standart}</span>
                    )}
                  </td>

                  {/* Full Kasko (Highlighted) */}
                  <td className="p-4 sm:p-5 text-center bg-blue-600/10 border-x border-blue-500/30">
                    {typeof row.full === "boolean" ? (
                      row.full ? (
                        <div className="inline-flex p-1 rounded-full bg-emerald-500/20 text-emerald-400">
                          <Check className="w-5 h-5" />
                        </div>
                      ) : (
                        <X className="w-5 h-5 text-slate-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-xs text-emerald-300 font-extrabold flex items-center justify-center space-x-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{row.full}</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-white/[0.04] border-t border-white/10">
                <td className="p-5 font-bold text-xs text-slate-400">
                  En Uygun 6 Şirket Fiyat Havuzu
                </td>
                <td className="p-4 text-center">
                  <Link
                    href="/teklif-al?product=trafik-sigortasi"
                    className="inline-block px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
                  >
                    Trafik Teklifi Al
                  </Link>
                </td>
                <td className="p-4 text-center">
                  <Link
                    href="/teklif-al?product=kasko"
                    className="inline-block px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
                  >
                    Dar Kasko Al
                  </Link>
                </td>
                <td className="p-4 text-center">
                  <Link
                    href="/teklif-al?product=kasko"
                    className="inline-block px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
                  >
                    Standart Teklif Al
                  </Link>
                </td>
                <td className="p-4 text-center bg-blue-600/20 border-x border-blue-500/40">
                  <Link
                    href="/teklif-al?product=kasko"
                    className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs shadow-lg shadow-blue-600/40 transition-all hover:scale-105"
                  >
                    <span>Full Kasko Teklifi Al</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

      </div>
    </section>
  );
}
