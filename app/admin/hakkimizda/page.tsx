"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore, type CaseStudy } from "@/lib/admin-store";
import { Field, ImageField, SectionCard, SaveButton, Modal, ListRow, AddButton } from "@/components/admin/ui";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

const emptyCaseStudy: CaseStudy = { id: "", sector: "", title: "", summary: "", timeline: "", benefit: "" };

export default function HakkimizdaPage() {
  const store = useAdminStore();
  const aboutSave = useSaved();
  const caseSave = useSaved();

  const [about, setAbout] = useState({ ...store.about });
  const [caseStudies, setCaseStudies] = useState([...store.caseStudies]);
  const [editCaseIdx, setEditCaseIdx] = useState<number | null>(null);
  const [editCase, setEditCase] = useState<CaseStudy>(emptyCaseStudy);
  const [isNewCase, setIsNewCase] = useState(false);

  useEffect(() => {
    setAbout({ ...store.about });
    setCaseStudies([...store.caseStudies]);
  }, [store.about, store.caseStudies]);

  const openEdit = (i: number) => { setEditCase({ ...caseStudies[i] }); setEditCaseIdx(i); setIsNewCase(false); };
  const openNew = () => { setEditCase({ ...emptyCaseStudy, id: `case-${Date.now()}` }); setEditCaseIdx(-1); setIsNewCase(true); };

  const saveCase = () => {
    let updated: CaseStudy[];
    if (isNewCase) {
      updated = [...caseStudies, editCase];
    } else if (editCaseIdx !== null && editCaseIdx >= 0) {
      updated = [...caseStudies];
      updated[editCaseIdx] = editCase;
    } else {
      updated = caseStudies;
    }
    setCaseStudies(updated);
    store.setCaseStudies(updated);
    caseSave.flash();
    setEditCaseIdx(null);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-black text-slate-900">Hakkımızda Sayfası</h2>
        <p className="text-sm text-slate-500 mt-1">Ana sayfadaki hakkımızda bölümü ve vaka analizleri</p>
      </div>

      <SectionCard title="Hakkımızda Bölümü" description="Ana sayfadaki 'Biz Kimiz?' bölümü">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field label="Badge Metni" value={about.badge} onChange={(v) => setAbout({ ...about, badge: v })} placeholder="BİZ KİMİZ?" />
          <div className="sm:col-span-2">
            <Field label="Başlık" value={about.title} onChange={(v) => setAbout({ ...about, title: v })} />
          </div>
          <div className="sm:col-span-2">
            <Field label="1. Paragraf" value={about.paragraph1} onChange={(v) => setAbout({ ...about, paragraph1: v })} type="textarea" rows={3} />
          </div>
          <div className="sm:col-span-2">
            <Field label="2. Paragraf" value={about.paragraph2} onChange={(v) => setAbout({ ...about, paragraph2: v })} type="textarea" rows={3} />
          </div>
          <div className="sm:col-span-2">
            <Field label="3. Paragraf" value={about.paragraph3} onChange={(v) => setAbout({ ...about, paragraph3: v })} type="textarea" rows={3} />
          </div>
          <Field label="Floating Badge - Başlık" value={about.floatingBadgeTitle} onChange={(v) => setAbout({ ...about, floatingBadgeTitle: v })} />
          <Field label="Floating Badge - Alt Yazı" value={about.floatingBadgeSub} onChange={(v) => setAbout({ ...about, floatingBadgeSub: v })} />
          <div className="sm:col-span-2">
            <ImageField label="Bölüm Görseli (URL)" value={about.image} onChange={(v) => setAbout({ ...about, image: v })} hint="Ofis veya ekip fotoğrafı. Önerilen: 1000x750px" />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <SaveButton saved={aboutSave.saved} onClick={() => { store.setAbout(about); aboutSave.flash(); }} />
        </div>
      </SectionCard>

      <SectionCard title="Vaka Analizleri" description="Gerçek hasar çözüm hikayeleri">
        <div className="mt-4 space-y-2">
          {caseStudies.map((c, i) => (
            <ListRow key={c.id} title={c.title} subtitle={`${c.sector} • ${c.timeline}`} badge={c.sector}
              onEdit={() => openEdit(i)} onDelete={() => {
                const updated = caseStudies.filter((_, idx) => idx !== i);
                setCaseStudies(updated);
                store.setCaseStudies(updated);
                caseSave.flash();
              }} />
          ))}
          <AddButton onClick={openNew} label="Yeni Vaka Ekle" />
        </div>
        <div className="mt-4 flex justify-end">
          <SaveButton saved={caseSave.saved} onClick={() => { store.setCaseStudies(caseStudies); caseSave.flash(); }} />
        </div>
      </SectionCard>

      {editCaseIdx !== null && (
        <Modal title={isNewCase ? "Yeni Vaka Ekle" : "Vaka Düzenle"} onClose={() => setEditCaseIdx(null)} onSave={saveCase}>
          <Field label="Sektör" value={editCase.sector} onChange={(v) => setEditCase({ ...editCase, sector: v })} placeholder="Sanayi & Üretim" />
          <Field label="Başlık" value={editCase.title} onChange={(v) => setEditCase({ ...editCase, title: v })} />
          <Field label="Özet" value={editCase.summary} onChange={(v) => setEditCase({ ...editCase, summary: v })} type="textarea" rows={4} />
          <Field label="Süre / Zaman Çizelgesi" value={editCase.timeline} onChange={(v) => setEditCase({ ...editCase, timeline: v })} placeholder="18 Günde Tam Tahsilat" />
          <Field label="Kazanım / Fayda" value={editCase.benefit} onChange={(v) => setEditCase({ ...editCase, benefit: v })} placeholder="4.8 Milyon ₺ Tazminat" />
        </Modal>
      )}
    </div>
  );
}
