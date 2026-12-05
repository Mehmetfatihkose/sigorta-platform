"use client";

import React from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldAlert,
  Headphones,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { ContactForm } from "@/components/contact/contact-form";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export function ContactContent() {
  const { agency, emergencyClaims } = useAdminStore();

  const name = agency?.name || "CMN Global Sigorta Aracılık Hizmetleri";
  const tobbPlateNo = agency?.tobbPlateNo || "T231127-TC4T";
  const address = agency?.address || "Çarşıbaşı Mahallesi, Sarraflar Sokak, Bahabey İşhanı Kat: 1 No: 6, 58070 Merkez / Sivas";
  const phone = agency?.phone || "+90 (346) 221 82 82";
  const phoneRaw = agency?.phoneRaw || "+903462218282";
  const whatsapp = agency?.whatsapp || "+90 (505) 863 82 85";
  const whatsappNumber = agency?.whatsappNumber || "905058638285";
  const email = agency?.email || "bilgi@cmnglobalsigorta.com";
  const workingHoursWeekdays = agency?.workingHoursWeekdays || "Pazartesi - Cuma: 08:30 - 18:30";
  const workingHoursSaturday = agency?.workingHoursSaturday || "Cumartesi: 09:00 - 14:00 (Pazar Acil Hat)";
  const emergencyPhone = emergencyClaims?.phone || phone;
  const emergencyPhoneRaw = emergencyClaims?.phoneRaw || phoneRaw;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "İletişim" }]} />
        </div>
      </div>

      {/* 1. Top Banner with Background Image */}
      <section className="relative bg-[#091528] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&auto=format&fit=crop&q=80"
            alt={`${name} Danışma ve Müşteri Destek Masası`}
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091528] via-[#091528]/85 to-[#091528]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091528] via-transparent to-[#091528]" />
        </div>
        <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-25 z-0" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-blue-300 backdrop-blur-sm">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Merkez Ofis &amp; Türkiye Geneli 7/24 İletişim</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            İletişim &amp; Danışma Merkezimiz
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Kurumsal risk analizi, filo yönetimi veya acil hasar ihbarı için uzman sigorta brokerlerimiz 7/24 hizmetinizdedir.
          </p>
        </div>
      </section>

      {/* 2. Main Content: Info & Form */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Contact Info & Emergency */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Core Info Card */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-xl font-bold text-slate-900">{name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">TOBB Levha No: {tobbPlateNo}</p>
                </div>

                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase text-slate-400 block">Adres</span>
                      <p className="font-semibold text-slate-900 mt-0.5">{address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase text-slate-400 block">
                        Kurumsal Santral &amp; Danışmanlık
                      </span>
                      <a
                        href={`tel:${phoneRaw}`}
                        className="font-bold text-blue-600 hover:underline mt-0.5 block text-base"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase text-slate-400 block">
                        WhatsApp Kurumsal Destek
                      </span>
                      <a
                        href={`https://wa.me/${whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-emerald-600 hover:underline mt-0.5 block"
                      >
                        {whatsapp}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase text-slate-400 block">
                        Kurumsal E-Posta
                      </span>
                      <a
                        href={`mailto:${email}`}
                        className="font-semibold text-slate-900 hover:text-blue-600 mt-0.5 block"
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase text-slate-400 block">
                        Mesai Saatleri
                      </span>
                      <p className="font-semibold text-slate-800 text-xs mt-0.5">
                        {workingHoursWeekdays}
                      </p>
                      <p className="font-medium text-slate-700 text-xs">
                        {workingHoursSaturday}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 7/24 Emergency Claims Box */}
              <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-xl space-y-3">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>7/24 Kesintisiz Hasar &amp; Eksper Masası</span>
                </div>
                <h4 className="text-lg font-bold text-white">
                  Kaza veya Hasar Anında Hemen Arayın
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Kaza tespit tutanağı, ücretsiz çekici, ikame araç ve anlaşmalı yetkili servis koordinasyonu için hasar masamıza 7/24 ulaşabilirsiniz.
                </p>
                <a
                  href={`tel:${emergencyPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors mt-2"
                >
                  <Headphones className="w-4 h-4" />
                  <span>7/24 Hasar Masası: {emergencyPhone}</span>
                </a>
              </div>
            </div>

            {/* Right: Contact Form & Map */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Form Card */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Kurumsal Mesaj &amp; Talep Formu</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Formu ilettiğinizde uzman sigorta portföy yöneticimiz en geç 15 dakika içinde tarafınıza dönüş yapacaktır.
                  </p>
                </div>

                <ContactForm />
              </div>

              {/* Google Map Embed */}
              <div className="bg-white rounded-2xl p-2 border border-slate-200/90 shadow-sm overflow-hidden">
                <iframe
                  title={`${name} Merkez Ofis Haritası`}
                  src="https://maps.google.com/maps?q=%C3%87ar%C5%9F%C4%B1ba%C5%9F%C4%B1+Mahallesi,+Sarraflar+Sokak,+Bahabey+%C4%B0%C5%9Fhan%C4%B1,+Merkez,+Sivas&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0, borderRadius: "0.75rem" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
