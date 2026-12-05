"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import { Field, ImageField, SectionCard, SaveButton, Modal } from "@/components/admin/ui";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

export default function GenelPage() {
  const store = useAdminStore();
  const agencySave = useSaved();
  const heroSave = useSaved();
  const statsSave = useSaved();
  const whySave = useSaved();
  const processSave = useSaved();
  const emergencySave = useSaved();
  const callbackSave = useSaved();
  const sealsSave = useSaved();

  // Local state for editing
  const [agency, setAgency] = useState({ ...store.agency });
  const [hero, setHero] = useState({ ...store.hero });
  const [stats, setStats] = useState([...store.stats]);
  const [whyUs, setWhyUs] = useState([...store.whyUs]);
  const [processSteps, setProcessSteps] = useState([...store.processSteps]);
  const [emergencyClaims, setEmergencyClaims] = useState({ ...store.emergencyClaims });
  const [callbackConfig, setCallbackConfig] = useState({ ...store.callbackConfig });
  const [licenseSeals, setLicenseSeals] = useState({ ...store.licenseSeals });

  useEffect(() => {
    setAgency({ ...store.agency });
    setHero({ ...store.hero });
    setStats([...store.stats]);
    setWhyUs([...store.whyUs]);
    setProcessSteps([...store.processSteps]);
    setEmergencyClaims({ ...store.emergencyClaims });
    setCallbackConfig({ ...store.callbackConfig });
    setLicenseSeals({ ...store.licenseSeals });
  }, [store.agency, store.hero, store.stats, store.whyUs, store.processSteps, store.emergencyClaims, store.callbackConfig, store.licenseSeals]);

  // Stat edit modal
  const [editStatIdx, setEditStatIdx] = useState<number | null>(null);
  const [editStat, setEditStat] = useState(stats[0]);

  // WhyUs edit modal
  const [editWhyIdx, setEditWhyIdx] = useState<number | null>(null);
  const [editWhy, setEditWhy] = useState(whyUs[0]);

  // Process edit modal
  const [editProcIdx, setEditProcIdx] = useState<number | null>(null);
  const [editProc, setEditProc] = useState(processSteps[0]);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-black text-slate-900">Genel & Kurumsal Güven Ayarları</h2>
        <p className="text-sm text-slate-500 mt-1">Ajans bilgileri, hero bölümü, 7/24 acil hasar masası, resmi lisans mühürleri ve geri arama modülü</p>
      </div>

      {/* ── Ajans Bilgileri ── */}
      <SectionCard title="Ajans Bilgileri" description="Şirket adı, iletişim, lisans bilgileri">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Şirket Tam Adı" value={agency.name} onChange={(v) => setAgency({ ...agency, name: v })} />
          <Field label="Kısa Ad" value={agency.shortName} onChange={(v) => setAgency({ ...agency, shortName: v })} />
          <Field label="Marka Adı" value={agency.brandName} onChange={(v) => setAgency({ ...agency, brandName: v })} />
          <Field label="Slogan" value={agency.slogan} onChange={(v) => setAgency({ ...agency, slogan: v })} />
          <Field label="Telefon (Görünen)" value={agency.phone} onChange={(v) => setAgency({ ...agency, phone: v })} placeholder="+90 (850) 308 45 45" />
          <Field label="Telefon (Ham - tel: linki için)" value={agency.phoneRaw} onChange={(v) => setAgency({ ...agency, phoneRaw: v })} placeholder="+908503084545" />
          <Field label="WhatsApp Numarası" value={agency.whatsapp} onChange={(v) => setAgency({ ...agency, whatsapp: v })} />
          <Field label="WhatsApp Numara (Sadece rakam)" value={agency.whatsappNumber} onChange={(v) => setAgency({ ...agency, whatsappNumber: v })} placeholder="905321234567" />
          <Field label="E-Posta" value={agency.email} onChange={(v) => setAgency({ ...agency, email: v })} type="email" />
          <Field label="TOBB Levha No" value={agency.tobbPlateNo} onChange={(v) => setAgency({ ...agency, tobbPlateNo: v })} />
          <div className="sm:col-span-2">
            <Field label="Adres" value={agency.address} onChange={(v) => setAgency({ ...agency, address: v })} type="textarea" rows={2} />
          </div>
          <Field label="Mesai - Hafta içi" value={agency.workingHoursWeekdays} onChange={(v) => setAgency({ ...agency, workingHoursWeekdays: v })} />
          <Field label="Mesai - Cumartesi" value={agency.workingHoursSaturday} onChange={(v) => setAgency({ ...agency, workingHoursSaturday: v })} />
          <div className="sm:col-span-2">
            <Field label="Mesai - Acil/7/24" value={agency.workingHoursEmergency} onChange={(v) => setAgency({ ...agency, workingHoursEmergency: v })} />
          </div>
          <Field label="Instagram URL" value={agency.instagram} onChange={(v) => setAgency({ ...agency, instagram: v })} type="url" />
          <Field label="LinkedIn URL" value={agency.linkedin} onChange={(v) => setAgency({ ...agency, linkedin: v })} type="url" />
          <Field label="Facebook URL" value={agency.facebook} onChange={(v) => setAgency({ ...agency, facebook: v })} type="url" />
          <Field label="Twitter/X URL" value={agency.twitter} onChange={(v) => setAgency({ ...agency, twitter: v })} type="url" />
        </div>
        <div className="mt-5 flex justify-end">
          <SaveButton saved={agencySave.saved} onClick={() => { store.setAgency(agency); agencySave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── Hero Bölümü ── */}
      <SectionCard title="Hero Bölümü" description="Ana sayfa hero metinleri, görseli ve floating kartlar">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Başlık (1. Satır)" value={hero.headline} onChange={(v) => setHero({ ...hero, headline: v })} />
          <Field label="Başlık Vurgulu Kısım" value={hero.headlineHighlight} onChange={(v) => setHero({ ...hero, headlineHighlight: v })} />
          <div className="sm:col-span-2">
            <Field label="Alt Başlık / Açıklama" value={hero.subtitle} onChange={(v) => setHero({ ...hero, subtitle: v })} type="textarea" rows={2} />
          </div>
          <Field label="CTA Buton 1 Metni" value={hero.ctaPrimary} onChange={(v) => setHero({ ...hero, ctaPrimary: v })} />
          <Field label="CTA Buton 2 Metni" value={hero.ctaSecondary} onChange={(v) => setHero({ ...hero, ctaSecondary: v })} />
          <Field label="Floating Kart 1 - Başlık" value={hero.floatingCard1Title} onChange={(v) => setHero({ ...hero, floatingCard1Title: v })} />
          <Field label="Floating Kart 1 - Alt Yazı" value={hero.floatingCard1Sub} onChange={(v) => setHero({ ...hero, floatingCard1Sub: v })} />
          <Field label="Floating Kart 2 - Başlık" value={hero.floatingCard2Title} onChange={(v) => setHero({ ...hero, floatingCard2Title: v })} />
          <Field label="Floating Kart 2 - Alt Yazı" value={hero.floatingCard2Sub} onChange={(v) => setHero({ ...hero, floatingCard2Sub: v })} />
          <div className="sm:col-span-2">
            <Field label="Floating Kart 3 - Metin" value={hero.floatingCard3Text} onChange={(v) => setHero({ ...hero, floatingCard3Text: v })} />
          </div>
          <Field label="Alt Badge 1" value={hero.badge1} onChange={(v) => setHero({ ...hero, badge1: v })} />
          <Field label="Alt Badge 2" value={hero.badge2} onChange={(v) => setHero({ ...hero, badge2: v })} />
          <div className="sm:col-span-2">
            <Field label="Alt Badge 3" value={hero.badge3} onChange={(v) => setHero({ ...hero, badge3: v })} />
          </div>
          <div className="sm:col-span-2">
            <ImageField
              label="Hero Ana Görseli (URL)"
              value={hero.mainImage}
              onChange={(v) => setHero({ ...hero, mainImage: v })}
              hint="Unsplash veya başka bir CDN URL'si girin. Önerilen boyut: 1000x750px"
            />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <SaveButton saved={heroSave.saved} onClick={() => { store.setHero(hero); heroSave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── 7/24 Acil Hasar Masası Ayarları ── */}
      <SectionCard title="7/24 Acil Hasar Masası & Çekici" description="Header'daki acil hasar butonu ve modal ayarları">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Başlık" value={emergencyClaims.title} onChange={(v) => setEmergencyClaims({ ...emergencyClaims, title: v })} />
          <Field label="Acil Telefon (Görünen)" value={emergencyClaims.phone} onChange={(v) => setEmergencyClaims({ ...emergencyClaims, phone: v })} />
          <Field label="Acil Telefon (Ham - tel: linki)" value={emergencyClaims.phoneRaw} onChange={(v) => setEmergencyClaims({ ...emergencyClaims, phoneRaw: v })} />
          <Field label="WhatsApp Numara (Sadece rakam)" value={emergencyClaims.whatsappNumber} onChange={(v) => setEmergencyClaims({ ...emergencyClaims, whatsappNumber: v })} />
          <div className="sm:col-span-2">
            <Field label="Alt Yazı / Açıklama" value={emergencyClaims.subtitle} onChange={(v) => setEmergencyClaims({ ...emergencyClaims, subtitle: v })} type="textarea" rows={2} />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <SaveButton saved={emergencySave.saved} onClick={() => { store.setEmergencyClaims(emergencyClaims); emergencySave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── Resmi Lisans Mühürleri ── */}
      <SectionCard title="Resmi Lisans Mühürleri & Güven Rozetleri" description="TOBB, SEDDK, Hazine ve SEGEM resmi mühür ve levha numaraları">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="TOBB Levha Numarası" value={licenseSeals.tobbPlateNo} onChange={(v) => setLicenseSeals({ ...licenseSeals, tobbPlateNo: v })} placeholder="T231127-TC4T" />
          <Field label="SEDDK Lisans Kodu" value={licenseSeals.seddkLicenseNo} onChange={(v) => setLicenseSeals({ ...licenseSeals, seddkLicenseNo: v })} placeholder="SEDDK-2004-A089" />
          <Field label="Hazine Sicil Numarası" value={licenseSeals.hazineRegistration} onChange={(v) => setLicenseSeals({ ...licenseSeals, hazineRegistration: v })} placeholder="TR-2004-HZ98" />
          <Field label="SEGEM Belge No" value={licenseSeals.segemLicenseNo} onChange={(v) => setLicenseSeals({ ...licenseSeals, segemLicenseNo: v })} placeholder="SEGEM-TR-84210" />
          <div className="sm:col-span-2">
            <Field label="Güvenlik & SSL Metni" value={licenseSeals.sslEncryptionText} onChange={(v) => setLicenseSeals({ ...licenseSeals, sslEncryptionText: v })} />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <SaveButton saved={sealsSave.saved} onClick={() => { store.setLicenseSeals(licenseSeals); sealsSave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── Sizi Arayalım (Callback) Ayarları ── */}
      <SectionCard title="Sizi 15 Saniyede Arayalım (Callback) Modülü" description="Sitedeki hızlı geri arama widget'ı ve başlıkları">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Modül Başlığı" value={callbackConfig.title} onChange={(v) => setCallbackConfig({ ...callbackConfig, title: v })} />
          <Field label="Buton Metni" value={callbackConfig.buttonText} onChange={(v) => setCallbackConfig({ ...callbackConfig, buttonText: v })} />
          <Field label="Ortalama Yanıt Rozeti" value={callbackConfig.responseTimeText} onChange={(v) => setCallbackConfig({ ...callbackConfig, responseTimeText: v })} />
          <div className="sm:col-span-2">
            <Field label="Açıklama / Alt Başlık" value={callbackConfig.subtitle} onChange={(v) => setCallbackConfig({ ...callbackConfig, subtitle: v })} type="textarea" rows={2} />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <SaveButton saved={callbackSave.saved} onClick={() => { store.setCallbackConfig(callbackConfig); callbackSave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── İstatistikler ── */}
      <SectionCard title="İstatistik Sayaçları" description="Stats Counter bölümündeki 4 istatistik">
        <div className="mt-4 space-y-2">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-sm font-bold text-slate-900">
                  {s.prefix}{s.value}{s.suffix}
                </span>
                <span className="text-xs text-slate-500 ml-2">{s.label}</span>
              </div>
              <button
                onClick={() => { setEditStat({ ...s }); setEditStatIdx(i); }}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-colors"
              >
                Düzenle
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <SaveButton saved={statsSave.saved} onClick={() => { store.setStats(stats); statsSave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── Neden Biz ── */}
      <SectionCard title="Neden Biz? Kartları" description="4 özellik kartı">
        <div className="mt-4 space-y-2">
          {whyUs.map((w, i) => (
            <div key={i} className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-sm font-bold text-slate-900">{w.title}</span>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{w.description}</p>
              </div>
              <button
                onClick={() => { setEditWhy({ ...w }); setEditWhyIdx(i); }}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-colors shrink-0"
              >
                Düzenle
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <SaveButton saved={whySave.saved} onClick={() => { store.setWhyUs(whyUs); whySave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── Süreç Adımları ── */}
      <SectionCard title="Nasıl Yardımcı Oluyoruz? (Süreç Adımları)" description="4 adımlı süreç bölümü">
        <div className="mt-4 space-y-2">
          {processSteps.map((p, i) => (
            <div key={i} className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-xs font-black text-blue-600 mr-2">{p.step}</span>
                <span className="text-sm font-bold text-slate-900">{p.title}</span>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{p.description}</p>
              </div>
              <button
                onClick={() => { setEditProc({ ...p }); setEditProcIdx(i); }}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-colors shrink-0"
              >
                Düzenle
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <SaveButton saved={processSave.saved} onClick={() => { store.setProcessSteps(processSteps); processSave.flash(); }} />
        </div>
      </SectionCard>

      {/* ── Stat Edit Modal ── */}
      {editStatIdx !== null && (
        <Modal
          title="İstatistik Düzenle"
          onClose={() => setEditStatIdx(null)}
          onSave={() => {
            const updated = [...stats];
            updated[editStatIdx] = editStat;
            setStats(updated);
            store.setStats(updated);
            statsSave.flash();
            setEditStatIdx(null);
          }}
        >
          <Field label="Etiket" value={editStat.label} onChange={(v) => setEditStat({ ...editStat, label: v })} />
          <Field label="Değer (Sayı)" value={String(editStat.value)} onChange={(v) => setEditStat({ ...editStat, value: parseFloat(v) || 0 })} />
          <Field label="Önek (prefix)" value={editStat.prefix || ""} onChange={(v) => setEditStat({ ...editStat, prefix: v })} placeholder="örn: + veya %" />
          <Field label="Sonek (suffix)" value={editStat.suffix || ""} onChange={(v) => setEditStat({ ...editStat, suffix: v })} placeholder="örn: .000 veya Yıl" />
          <Field label="Açıklama" value={editStat.description} onChange={(v) => setEditStat({ ...editStat, description: v })} type="textarea" rows={2} />
        </Modal>
      )}

      {/* ── WhyUs Edit Modal ── */}
      {editWhyIdx !== null && (
        <Modal
          title="Kart Düzenle"
          onClose={() => setEditWhyIdx(null)}
          onSave={() => {
            const updated = [...whyUs];
            updated[editWhyIdx] = editWhy;
            setWhyUs(updated);
            store.setWhyUs(updated);
            whySave.flash();
            setEditWhyIdx(null);
          }}
        >
          <Field label="Başlık" value={editWhy.title} onChange={(v) => setEditWhy({ ...editWhy, title: v })} />
          <Field label="Kısa Açıklama" value={editWhy.description} onChange={(v) => setEditWhy({ ...editWhy, description: v })} />
          <Field label="Detay Metin" value={editWhy.detail} onChange={(v) => setEditWhy({ ...editWhy, detail: v })} type="textarea" rows={3} />
        </Modal>
      )}

      {/* ── Process Edit Modal ── */}
      {editProcIdx !== null && (
        <Modal
          title="Adım Düzenle"
          onClose={() => setEditProcIdx(null)}
          onSave={() => {
            const updated = [...processSteps];
            updated[editProcIdx] = editProc;
            setProcessSteps(updated);
            store.setProcessSteps(updated);
            processSave.flash();
            setEditProcIdx(null);
          }}
        >
          <Field label="Adım Numarası" value={editProc.step} onChange={(v) => setEditProc({ ...editProc, step: v })} placeholder="01" />
          <Field label="Başlık" value={editProc.title} onChange={(v) => setEditProc({ ...editProc, title: v })} />
          <Field label="Açıklama" value={editProc.description} onChange={(v) => setEditProc({ ...editProc, description: v })} type="textarea" rows={3} />
        </Modal>
      )}
    </div>
  );
}
