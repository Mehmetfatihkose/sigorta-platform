"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import type { Testimonial } from "@/types";
import { Field, SectionCard, SaveButton, Modal, ListRow, AddButton, Toggle } from "@/components/admin/ui";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

const emptyT: Testimonial = {
  id: "", name: "", role: "", company: "", location: "", rating: 5,
  insuranceType: "", comment: "", date: "", verified: true,
};

export default function YorumlarPage() {
  const store = useAdminStore();
  const mainSave = useSaved();

  const [testimonials, setTestimonials] = useState([...store.testimonials]);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editT, setEditT] = useState<Testimonial>(emptyT);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setTestimonials([...store.testimonials]);
  }, [store.testimonials]);

  const openEdit = (i: number) => { setEditT({ ...testimonials[i] }); setEditIdx(i); setIsNew(false); };
  const openNew = () => { setEditT({ ...emptyT, id: `t-${Date.now()}` }); setEditIdx(-1); setIsNew(true); };

  const saveT = () => {
    let updated: Testimonial[];
    if (isNew) {
      updated = [...testimonials, editT];
    } else if (editIdx !== null && editIdx >= 0) {
      updated = [...testimonials];
      updated[editIdx] = editT;
    } else {
      updated = testimonials;
    }
    setTestimonials(updated);
    store.setTestimonials(updated);
    mainSave.flash();
    setEditIdx(null);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">Müşteri Yorumları</h2>
          <p className="text-sm text-slate-500 mt-1">{testimonials.length} yorum • İsim, yorum, puan, sigorta türü</p>
        </div>
        <SaveButton saved={mainSave.saved} onClick={() => { store.setTestimonials(testimonials); mainSave.flash(); }} label="Tümünü Kaydet" />
      </div>

      <SectionCard title="Yorum Listesi" description="Ana sayfada gösterilen müşteri yorumları">
        <div className="mt-4 space-y-2">
          {testimonials.map((t, i) => (
            <ListRow
              key={t.id}
              title={t.name}
              subtitle={`${t.role}${t.company ? ` • ${t.company}` : ""} • ★${t.rating}`}
              badge={t.insuranceType}
              onEdit={() => openEdit(i)}
              onDelete={() => {
                const updated = testimonials.filter((_, idx) => idx !== i);
                setTestimonials(updated);
                store.setTestimonials(updated);
                mainSave.flash();
              }}
            />
          ))}
          <AddButton onClick={openNew} label="Yeni Yorum Ekle" />
        </div>
      </SectionCard>

      {editIdx !== null && (
        <Modal title={isNew ? "Yeni Yorum Ekle" : `Düzenle: ${editT.name}`} onClose={() => setEditIdx(null)} onSave={saveT}>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Ad Soyad" value={editT.name} onChange={(v) => setEditT({ ...editT, name: v })} />
            <Field label="Unvan / Rol" value={editT.role} onChange={(v) => setEditT({ ...editT, role: v })} placeholder="Yönetim Kurulu Başkanı" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Şirket (opsiyonel)" value={editT.company || ""} onChange={(v) => setEditT({ ...editT, company: v })} />
            <Field label="Konum" value={editT.location} onChange={(v) => setEditT({ ...editT, location: v })} placeholder="İstanbul, Levent" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Puan (1-5)</label>
              <select value={editT.rating} onChange={(e) => setEditT({ ...editT, rating: parseInt(e.target.value) })}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500">
                {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} Yıldız</option>)}
              </select>
            </div>
            <Field label="Sigorta Türü" value={editT.insuranceType} onChange={(v) => setEditT({ ...editT, insuranceType: v })} placeholder="Filo Kasko & Nakliyat" />
          </div>
          <Field label="Yorum Metni" value={editT.comment} onChange={(v) => setEditT({ ...editT, comment: v })} type="textarea" rows={4} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tarih" value={editT.date} onChange={(v) => setEditT({ ...editT, date: v })} placeholder="10 Şubat 2026" />
            <Toggle label="Doğrulanmış Müşteri" value={editT.verified} onChange={(v) => setEditT({ ...editT, verified: v })} />
          </div>
        </Modal>
      )}
    </div>
  );
}
