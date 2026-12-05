"use client";

import React from "react";
import {
  Phone,
  MessageCircle,
  Truck,
  AlertTriangle,
  FileText,
  Camera,
  CheckCircle2,
  X,
  Clock,
  ShieldAlert,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

interface EmergencyClaimsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmergencyClaimsModal({ isOpen, onClose }: EmergencyClaimsModalProps) {
  const { emergencyClaims, agency } = useAdminStore();

  if (!isOpen) return null;

  const phone = emergencyClaims?.phone || agency.phone || "+90 (346) 221 82 82";
  const phoneRaw = emergencyClaims?.phoneRaw || agency.phoneRaw || "+903462218282";
  const whatsappNumber = emergencyClaims?.whatsappNumber || agency.whatsappNumber || "905058638285";

  const whatsappMsg = encodeURIComponent(
    "🚨 ACİL HASAR İHBARI: Merhaba, az önce bir kaza/hasar durumu gerçekleşti. Tutanak ve fotoğrafları iletmek, acil çekici/eksper desteği almak istiyorum."
  );

  const steps = [
    {
      icon: Camera,
      title: "1. Olay Yeri Fotoğraflarını Çekin",
      desc: "Araçları hareket ettirmeden geniş açılı, plakalar ve hasarlı bölgeler net görünecek şekilde fotoğraflayın.",
    },
    {
      icon: FileText,
      title: "2. Kaza Tespit Tutanağını Doldurun",
      desc: "Islak imzalı çift nüsha tutanağı karşı tarafın ruhsat, ehliyet ve trafik poliçesi fotokopisiyle eşleştirin.",
    },
    {
      icon: Phone,
      title: "3. 7/24 Hasar Masamızı Arayın",
      desc: "Eksper ataması, en yakın anlaşmalı yetkili servis yönlendirmesi ve ücretsiz çekici için bize ulaşın.",
    },
    {
      icon: CheckCircle2,
      title: "4. İkame Araç & Dosya Takibi",
      desc: "Poliçe kapsamınıza göre 24 saat içinde ikame aracınız tahsis edilir ve dosyanız doğrudan takip edilir.",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-red-500/30 rounded-3xl shadow-2xl overflow-hidden text-white">
        
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <span className="text-xs font-black uppercase tracking-widest bg-black/25 px-3 py-1 rounded-full text-white">
              7/24 Kesintisiz Acil Destek
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {emergencyClaims?.title || "7/24 Acil Hasar Masası & Çekici"}
          </h3>
          <p className="text-sm text-red-100 mt-1 max-w-lg">
            {emergencyClaims?.subtitle || "Kaza, arıza veya hasar anında acil çekici, eksper ve hukuki destek hattımıza 7/24 anında ulaşın."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Call Button */}
            <a
              href={`tel:${phoneRaw}`}
              className="flex items-center justify-center space-x-3 p-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-base shadow-lg shadow-red-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="w-5 h-5 animate-pulse" />
              <span>Hemen Ara: {phone}</span>
            </a>

            {/* WhatsApp Claim Button */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-base shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Tutanak Gönder</span>
            </a>
          </div>

          {/* Quick info bar */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center space-x-2">
              <Truck className="w-4 h-4 text-amber-400" />
              <span>Anlaşmalı 81 İl Çekici Ağı</span>
            </span>
            <span className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Ortalama Ulaşım: 25 Dk</span>
            </span>
            <span className="flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
              <span>Ücretsiz Eksper Danışmanlığı</span>
            </span>
          </div>

          {/* 4 Steps Guide */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Kaza Anında Yapılması Gereken 4 Adım</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-left"
                  >
                    <div className="flex items-center space-x-2 text-xs font-bold text-white mb-1">
                      <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{s.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-center text-xs text-slate-500">
          CMN Global Sigorta 7/24 Özel Hasar & Hukuk Koordinasyon Masası
        </div>
      </div>
    </div>
  );
}
