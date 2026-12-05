"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import { Field, SectionCard, SaveButton } from "@/components/admin/ui";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

export default function IletisimPage() {
  const store = useAdminStore();
  const save = useSaved();
  const [agency, setAgency] = useState({ ...store.agency });

  useEffect(() => {
    setAgency({ ...store.agency });
  }, [store.agency]);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-black text-slate-900">İletişim Bilgileri</h2>
        <p className="text-sm text-slate-500 mt-1">Telefon, adres, e-posta, çalışma saatleri ve sosyal medya</p>
      </div>

      <SectionCard title="Telefon & İletişim" description="Tüm iletişim kanalları">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Telefon (Görünen)" value={agency.phone} onChange={(v) => setAgency({ ...agency, phone: v })} placeholder="+90 (850) 308 45 45" />
          <Field label="Telefon (Ham - tel: linki)" value={agency.phoneRaw} onChange={(v) => setAgency({ ...agency, phoneRaw: v })} placeholder="+908503084545" />
          <Field label="Mobil" value={agency.mobile} onChange={(v) => setAgency({ ...agency, mobile: v })} />
          <Field label="WhatsApp (Görünen)" value={agency.whatsapp} onChange={(v) => setAgency({ ...agency, whatsapp: v })} />
          <Field label="WhatsApp Numara (Sadece rakam)" value={agency.whatsappNumber} onChange={(v) => setAgency({ ...agency, whatsappNumber: v })} placeholder="905321234567" hint="wa.me/ linkinde kullanılır" />
          <Field label="E-Posta" value={agency.email} onChange={(v) => setAgency({ ...agency, email: v })} type="email" />
        </div>
      </SectionCard>

      <SectionCard title="Adres & Konum" description="Fiziksel adres bilgisi">
        <div className="mt-4">
          <Field label="Tam Adres" value={agency.address} onChange={(v) => setAgency({ ...agency, address: v })} type="textarea" rows={3} />
        </div>
      </SectionCard>

      <SectionCard title="Çalışma Saatleri" description="Mesai ve acil hat bilgileri">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Hafta İçi & Cumartesi" value={agency.workingHoursWeekdays} onChange={(v) => setAgency({ ...agency, workingHoursWeekdays: v })} placeholder="Pazartesi - Cumartesi: 08:00 - 18:30" />
          <Field label="Pazar / Hafta Sonu" value={agency.workingHoursSaturday} onChange={(v) => setAgency({ ...agency, workingHoursSaturday: v })} placeholder="Pazar: Kapalı (7/24 Acil Hasar Masası Aktif)" />
          <div className="sm:col-span-2">
            <Field label="Acil / 7/24 Hat" value={agency.workingHoursEmergency} onChange={(v) => setAgency({ ...agency, workingHoursEmergency: v })} placeholder="7/24 Kesintisiz Hasar Masası" />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Sosyal Medya" description="Sosyal medya profil linkleri">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Instagram" value={agency.instagram} onChange={(v) => setAgency({ ...agency, instagram: v })} type="url" placeholder="https://instagram.com/..." />
          <Field label="LinkedIn" value={agency.linkedin} onChange={(v) => setAgency({ ...agency, linkedin: v })} type="url" placeholder="https://linkedin.com/company/..." />
          <Field label="Facebook" value={agency.facebook} onChange={(v) => setAgency({ ...agency, facebook: v })} type="url" placeholder="https://facebook.com/..." />
          <Field label="Twitter / X" value={agency.twitter} onChange={(v) => setAgency({ ...agency, twitter: v })} type="url" placeholder="https://x.com/..." />
        </div>
      </SectionCard>

      <SectionCard title="Yasal Bilgiler" description="Lisans ve kayıt numaraları">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="TOBB Levha No" value={agency.tobbPlateNo} onChange={(v) => setAgency({ ...agency, tobbPlateNo: v })} />
          <div className="sm:col-span-2">
            <Field label="Hazine Kayıt Açıklaması" value={agency.hazineRegistration} onChange={(v) => setAgency({ ...agency, hazineRegistration: v })} />
          </div>
        </div>
      </SectionCard>

      <div className="flex justify-end">
        <SaveButton saved={save.saved} onClick={() => { store.setAgency(agency); save.flash(); }} label="İletişim Bilgilerini Kaydet" />
      </div>
    </div>
  );
}
