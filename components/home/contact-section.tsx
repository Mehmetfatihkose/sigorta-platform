"use client";

import React from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Headphones } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { AGENCY_INFO } from "@/lib/constants";
import { ContactForm } from "@/components/contact/contact-form";

export function ContactSection() {
  const { agency } = useAdminStore();
  return (
    <section id="iletisim" className="bg-white py-20 lg:py-28 border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <Headphones className="w-3.5 h-3.5" />
            <span>BİZE ULAŞIN</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Size Yardımcı Olmaya Hazırız.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Poliçe danışmanlığı, teklif talebi veya hasar süreçleriniz için uzman ekibimizle dilediğiniz zaman iletişime geçebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50/80 rounded-2xl p-7 border border-slate-200/80 space-y-5">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-3">
                İletişim Bilgilerimiz
              </h3>
              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400 block">Telefon</span>
                    <a href={`tel:${agency.phoneRaw}`} className="font-bold text-slate-900 hover:text-blue-600 transition-colors block text-base">
                      {agency.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400 block">WhatsApp</span>
                    <a href={`https://wa.me/${agency.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-600 hover:underline block">
                      {agency.whatsapp}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400 block">E-Posta</span>
                    <a href={`mailto:${agency.email}`} className="font-semibold text-slate-800 hover:text-blue-600 transition-colors block">
                      {agency.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400 block">Merkez Adres</span>
                    <p className="font-medium text-slate-800 mt-0.5 leading-snug">{agency.address}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5 pt-2 border-t border-slate-200/80">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400 block">Çalışma Saatleri</span>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5">{agency.workingHoursWeekdays || AGENCY_INFO.workingHours.weekdays}</p>
                    <p className="font-medium text-slate-600 text-xs">{agency.workingHoursSaturday || AGENCY_INFO.workingHours.saturday}</p>
                    <p className="font-bold text-emerald-600 text-xs mt-1">{agency.workingHoursEmergency || AGENCY_INFO.workingHours.emergency}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 overflow-hidden bg-slate-100 aspect-[16/9] shadow-sm">
              <iframe
                title="Merkez Ofis Haritası"
                src="https://maps.google.com/maps?q=%C3%87ar%C5%9F%C4%B1ba%C5%9F%C4%B1+Mahallesi,+Sarraflar+Sokak,+Bahabey+%C4%B0%C5%9Fhan%C4%B1,+Merkez,+Sivas&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-slate-50/70 rounded-2xl p-7 sm:p-8 border border-slate-200/80 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Bize Mesaj Gönderin</h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Bilgilerinizi bırakın, uzman sigorta temsilcimiz 15 dakika içinde sizi arasın.
              </p>
              <ContactForm />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
