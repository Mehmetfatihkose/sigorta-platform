"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import type { FaqItem } from "@/types";
import { Field, SectionCard, SaveButton, Modal, ListRow, AddButton, Toggle } from "@/components/admin/ui";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

const CATEGORIES: FaqItem["category"][] = ["genel", "teklif", "police", "hasar", "odeme"];

const emptyFaq: FaqItem = { id: "", question: "", answer: "", category: "genel", popular: false };

export default function FaqPage() {
  const store = useAdminStore();
  const mainSave = useSaved();

  const [faqs, setFaqs] = useState([...store.faqs]);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editFaq, setEditFaq] = useState<FaqItem>(emptyFaq);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setFaqs([...store.faqs]);
  }, [store.faqs]);

  const openEdit = (i: number) => { setEditFaq({ ...faqs[i] }); setEditIdx(i); setIsNew(false); };
  const openNew = () => { setEditFaq({ ...emptyFaq, id: `faq-${Date.now()}` }); setEditIdx(-1); setIsNew(true); };

  const saveFaq = () => {
    let updated: FaqItem[];
    if (isNew) {
      updated = [...faqs, editFaq];
    } else if (editIdx !== null && editIdx >= 0) {
      updated = [...faqs];
      updated[editIdx] = editFaq;
    } else {
      updated = faqs;
    }
    setFaqs(updated);
    store.setFaqs(updated);
    mainSave.flash();
    setEditIdx(null);
  };

  const categoryLabel: Record<FaqItem["category"], string> = {
    genel: "Genel", teklif: "Teklif", police: "Poliçe", hasar: "Hasar", odeme: "Ödeme",
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">SSS (Sıkça Sorulan Sorular)</h2>
          <p className="text-sm text-slate-500 mt-1">{faqs.length} soru • Ana sayfa FAQ accordion</p>
        </div>
        <SaveButton saved={mainSave.saved} onClick={() => { store.setFaqs(faqs); mainSave.flash(); }} label="Tümünü Kaydet" />
      </div>

      <SectionCard title="Soru Listesi" description="Ana sayfada gösterilen SSS soruları">
        <div className="mt-4 space-y-2">
          {faqs.map((f, i) => (
            <ListRow
              key={f.id}
              title={f.question}
              subtitle={f.answer.slice(0, 80) + "..."}
              badge={categoryLabel[f.category]}
              onEdit={() => openEdit(i)}
              onDelete={() => {
                const updated = faqs.filter((_, idx) => idx !== i);
                setFaqs(updated);
                store.setFaqs(updated);
                mainSave.flash();
              }}
            />
          ))}
          <AddButton onClick={openNew} label="Yeni Soru Ekle" />
        </div>
      </SectionCard>

      {editIdx !== null && (
        <Modal title={isNew ? "Yeni Soru Ekle" : "Soru Düzenle"} onClose={() => setEditIdx(null)} onSave={saveFaq}>
          <Field label="Soru" value={editFaq.question} onChange={(v) => setEditFaq({ ...editFaq, question: v })} />
          <Field label="Cevap" value={editFaq.answer} onChange={(v) => setEditFaq({ ...editFaq, answer: v })} type="textarea" rows={5} />
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Kategori</label>
              <select value={editFaq.category} onChange={(e) => setEditFaq({ ...editFaq, category: e.target.value as FaqItem["category"] })}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500">
                {CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel[c]}</option>)}
              </select>
            </div>
            <Toggle label="Popüler Soru" value={!!editFaq.popular} onChange={(v) => setEditFaq({ ...editFaq, popular: v })} />
          </div>
        </Modal>
      )}
    </div>
  );
}
