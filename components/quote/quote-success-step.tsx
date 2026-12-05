"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Copy,
  Check,
  Printer,
  PhoneCall,
  Clock,
  ShieldCheck,
  MessageCircle,
  Building,
  ArrowRight,
} from "lucide-react";
import { QuoteSubmissionResult } from "@/types";
import { AGENCY_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { useAdminStore } from "@/lib/admin-store";
import { formatQuoteForOwnerWhatsApp, createWhatsAppLink } from "@/lib/whatsapp-service";

interface QuoteSuccessStepProps {
  result: QuoteSubmissionResult;
  onReset: () => void;
}

export function QuoteSuccessStep({ result, onReset }: QuoteSuccessStepProps) {
  const { agency, whatsappConfig } = useAdminStore();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Fire confetti on mount
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.referenceNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(result.createdAt).toLocaleString("tr-TR", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
      {/* Top Banner with Success Check */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Teklif Talebiniz Başarıyla Alındı!
        </h3>

        <p className="text-slate-600 text-sm max-w-md mx-auto">
          Sayın <strong>{result.customerName}</strong>, talebiniz sistemimize kaydedilmiş olup
          6 anlaşmalı sigorta şirketinden fiyatlar taranmaktadır.
        </p>
      </div>

      {/* Reference Code Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 rounded-full blur-2xl" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
              Başvuru Takip Numarası
            </span>
            <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400 mt-0.5 tracking-wider">
              {result.referenceNumber}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Kodu Kopyala</span>
              </>
            )}
          </button>
        </div>

        {/* Application details breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 text-xs text-slate-300">
          <div>
            <span className="text-slate-400 block mb-0.5">Talep Edilen Sigorta</span>
            <span className="font-bold text-white text-sm">{result.productTitle}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Başvuru Tarihi & Saati</span>
            <span className="font-semibold text-white">{formattedDate}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Tahmini Dönüş Süresi</span>
            <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
              <Clock className="w-4 h-4" />
              &lt; {result.estimatedCallbackMinutes} Dakika
            </span>
          </div>
        </div>
      </div>

      {/* Next Steps Notification Box */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-card space-y-4">
        <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-600" />
          <span>Şimdi Ne Olacak?</span>
        </h4>

        <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 text-xs">
              1
            </span>
            <p>
              Uzman sigorta danışmanımız anlaşmalı <strong>6 sigorta şirketinin</strong> güncel
              fiyat ve teminatlarını karşılaştırır.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 text-xs">
              2
            </span>
            <p>
              Size en uygun ilk 3 alternatif, acentelik özel indirimi ile birlikte <strong>{result.phone}</strong> nolu telefonunuza veya WhatsApp&apos;ınıza karşılaştırma tablosu olarak iletilir.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 text-xs">
              3
            </span>
            <p>
              Poliçenizi onaylamanız durumunda e-Devlet ve SBM onaylı poliçeniz 5 dakikada düzenlenip e-posta ile tarafınıza iletilir.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        {(() => {
          const ownerPhone = whatsappConfig.ownerPhone || agency.whatsappNumber || AGENCY_INFO.whatsappNumber;
          const fullWhatsAppUrl = result.quoteRecord
            ? createWhatsAppLink(ownerPhone, formatQuoteForOwnerWhatsApp(result.quoteRecord))
            : `https://wa.me/${ownerPhone}?text=${encodeURIComponent(`Merhaba, web sitenizden ${result.referenceNumber} takip numarasıyla ${result.productTitle} teklif talebinde bulundum (${result.customerName} - ${result.phone}). Bilgi ve fiyat alternatiflerini almak istiyorum.`)}`;

          return (
            <a
              href={fullWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white stroke-none" />
              <span>WhatsApp Danışmanına Anında İlet</span>
            </a>
          );
        })()}

        <Button
          type="button"
          onClick={handlePrint}
          variant="outline"
          className="w-full sm:w-auto gap-2 text-xs font-bold h-12"
        >
          <Printer className="w-4 h-4" />
          <span>Özeti Yazdır</span>
        </Button>

        <Button
          type="button"
          onClick={onReset}
          variant="secondary"
          className="w-full sm:w-auto text-xs font-bold h-12"
        >
          Yeni Teklif Al
        </Button>
      </div>
    </div>
  );
}
