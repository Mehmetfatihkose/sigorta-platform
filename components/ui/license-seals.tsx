"use client";

import React from "react";
import { ShieldCheck, Award, Landmark, Lock, CheckCircle2 } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { cn } from "@/lib/utils";

interface LicenseSealsProps {
  className?: string;
  variant?: "micro" | "compact" | "cards" | "strip";
}

export function LicenseSeals({ className = "", variant = "strip" }: LicenseSealsProps) {
  const { agency, licenseSeals } = useAdminStore();

  const seals = [
    {
      id: "tobb",
      badge: "TOBB ONAYLI",
      title: "TOBB Levha Kayıtlı",
      code: licenseSeals?.tobbPlateNo || agency.tobbPlateNo || "T231127-TC4T",
      description: "Türkiye Odalar ve Borsalar Birliği Sigorta Acenteleri İcra Komitesi Levha Kaydı",
      icon: Landmark,
      color: "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-300",
      accent: "text-amber-400",
    },
    {
      id: "seddk",
      badge: "SEDDK LİSANSLI",
      title: "SEDDK A Grubu Acente",
      code: licenseSeals?.seddkLicenseNo || "SEDDK-2004-A089",
      description: "Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu Resmi Lisansı",
      icon: ShieldCheck,
      color: "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300",
      accent: "text-blue-400",
    },
    {
      id: "hazine",
      badge: "HAZİNE DENETİMLİ",
      title: "Hazine Bakanlığı Kayıtlı",
      code: licenseSeals?.hazineRegistration || agency.hazineRegistration || "TR-2004-HZ98",
      description: "T.C. Hazine ve Maliye Bakanlığı Reasürans & Brokerlik Akreditasyonu",
      icon: Award,
      color: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-300",
      accent: "text-emerald-400",
    },
    {
      id: "segem",
      badge: "SEGEM SERTİFİKALI",
      title: "SEGEM Lisanslı Kadro",
      code: licenseSeals?.segemLicenseNo || "SEGEM-TR-84210",
      description: "Sigortacılık Eğitim Merkezi Yetki Belgeli Uzman Risk Danışmanları",
      icon: CheckCircle2,
      color: "from-indigo-500/20 to-indigo-600/10 border-indigo-500/30 text-indigo-300",
      accent: "text-indigo-400",
    },
    {
      id: "ssl",
      badge: "256-BIT SSL",
      title: "KVKK & Güvenli Altyapı",
      code: "256-Bit SSL Şifreleme",
      description: "Kişisel verileriniz 6698 sayılı KVKK kapsamında banka düzeyinde korunur",
      icon: Lock,
      color: "from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-300",
      accent: "text-purple-400",
    },
  ];

  if (variant === "micro") {
    return (
      <div className={cn("inline-flex items-center space-x-3 text-[11px] font-medium text-slate-300", className)}>
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300">
          <Landmark className="w-3.5 h-3.5 text-amber-400" />
          <span>TOBB Levha: {licenseSeals?.tobbPlateNo || agency.tobbPlateNo || "T231127-TC4T"}</span>
        </div>
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-300">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <span>SEDDK A Grubu Lisanslı</span>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("grid grid-cols-2 sm:grid-cols-4 gap-2.5", className)}>
        {seals.slice(0, 4).map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className={cn(
                "p-2.5 rounded-xl border bg-gradient-to-br backdrop-blur-sm transition-transform duration-200 hover:scale-[1.02]",
                s.color
              )}
            >
              <div className="flex items-center space-x-2">
                <Icon className={cn("w-4 h-4 shrink-0", s.accent)} />
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider leading-none text-white/90">
                    {s.badge}
                  </div>
                  <div className="text-[11px] font-bold text-slate-200 truncate mt-0.5">
                    {s.code}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
        {seals.slice(0, 4).map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 uppercase">
                  {s.badge}
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-0.5">{s.title}</h4>
              <p className="text-xs font-semibold text-blue-600 font-mono mb-1.5">{s.code}</p>
              <p className="text-[11px] text-slate-500 leading-relaxed">{s.description}</p>
            </div>
          );
        })}
      </div>
    );
  }

  // Default: Strip
  return (
    <div className={cn("py-4 px-4 sm:px-6 rounded-2xl bg-slate-900/95 border border-white/10 text-white", className)}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shrink-0 font-black shadow-lg shadow-amber-500/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              Resmi Akreditasyon & Güven Mühürleri
            </div>
            <div className="text-sm font-bold text-white">
              T.C. Hazine, SEDDK ve TOBB Kayıtlı A Grubu Yetkili Sigorta Acentesi
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-slate-200">
            <Landmark className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono font-semibold">TOBB: {licenseSeals?.tobbPlateNo || agency.tobbPlateNo || "T231127-TC4T"}</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-mono font-semibold">SEDDK: {licenseSeals?.seddkLicenseNo || "A-089"}</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-slate-200">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-Bit SSL & KVKK</span>
          </span>
        </div>
      </div>
    </div>
  );
}
