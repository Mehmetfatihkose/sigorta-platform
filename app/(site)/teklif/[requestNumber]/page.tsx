"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  ArrowLeft,
  Copy,
  Printer,
} from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function QuoteTrackingPage() {
  const params = useParams();
  const requestNumber = params?.requestNumber as string;

  return (
    <div className="min-h-screen bg-slate-50 py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-xs font-bold text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ana Sayfaya Dön</span>
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Teklif Talebi Sorgulama
            </h1>
            <p className="text-slate-500 text-sm">
              Başvuru Numaranız: <strong className="text-blue-600 font-mono">{requestNumber}</strong>
            </p>
          </div>

          {/* Status Box */}
          <div className="p-6 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Teklifiniz Değerlendirme Aşamasında
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                Talebiniz 6 anlaşmalı sigorta şirketinin güncel havuzunda taranmakta olup uzman portföy danışmanımız en kısa sürede sizinle iletişime geçecektir.
              </p>
            </div>
          </div>

          {/* Direct Support Actions */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=Merhaba,%20${requestNumber}%20numaralı%20teklifim%20hakkında%20bilgi%20almak%20istiyorum.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center space-x-2 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Üzerinden Danışmana Sor</span>
            </a>

            <a
              href={`tel:${AGENCY_INFO.phoneRaw}`}
              className="py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center space-x-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>{AGENCY_INFO.phone}</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
