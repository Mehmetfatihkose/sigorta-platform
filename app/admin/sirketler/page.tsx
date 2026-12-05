"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import type { InsuranceCompany } from "@/types";
import { Field, ImageField, SectionCard, SaveButton, Modal, ListRow, AddButton, Toggle } from "@/components/admin/ui";
import { Plus, Trash2 } from "lucide-react";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

const emptyCompany: InsuranceCompany = {
  id: "", slug: "", name: "", shortName: "", logo: "", description: "",
  rating: 4.5, reviewCount: 0, establishedYear: 2000, strengths: [],
  supportedProducts: [], activeContract: true,
};

export default function SirketlerPage() {
  const store = useAdminStore();
  const mainSave = useSaved();

  const [companies, setCompanies] = useState([...store.companies]);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editCompany, setEditCompany] = useState<InsuranceCompany>(emptyCompany);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setCompanies([...store.companies]);
  }, [store.companies]);

  const openEdit = (i: number) => {
    setEditCompany({ ...companies[i], strengths: [...companies[i].strengths], supportedProducts: [...companies[i].supportedProducts] });
    setEditIdx(i); setIsNew(false);
  };
  const openNew = () => { setEditCompany({ ...emptyCompany, id: `company-${Date.now()}`, slug: `company-${Date.now()}` }); setEditIdx(-1); setIsNew(true); };

  const saveCompany = () => {
    let updated: InsuranceCompany[];
    if (isNew) {
      updated = [...companies, editCompany];
    } else if (editIdx !== null && editIdx >= 0) {
      updated = [...companies];
      updated[editIdx] = editCompany;
    } else {
      updated = companies;
    }
    setCompanies(updated);
    store.setCompanies(updated);
    mainSave.flash();
    setEditIdx(null);
  };

  const updateStrength = (i: number, v: string) => {
    const updated = [...editCompany.strengths];
    updated[i] = v;
    setEditCompany({ ...editCompany, strengths: updated });
  };

  const updateProduct = (i: number, v: string) => {
    const updated = [...editCompany.supportedProducts];
    updated[i] = v;
    setEditCompany({ ...editCompany, supportedProducts: updated });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">Sigorta Şirketleri</h2>
          <p className="text-sm text-slate-500 mt-1">{companies.length} şirket • İsim, açıklama, puan, güçlü yönler</p>
        </div>
        <SaveButton saved={mainSave.saved} onClick={() => { store.setCompanies(companies); mainSave.flash(); }} label="Tümünü Kaydet" />
      </div>

      <SectionCard title="Şirket Listesi" description="Tüm anlaşmalı sigorta şirketleri">
        <div className="mt-4 space-y-2">
          {companies.map((c, i) => (
            <ListRow
              key={c.id}
              title={c.name}
              subtitle={`Kuruluş: ${c.establishedYear} • Puan: ${c.rating}`}
              badge={c.activeContract ? "Aktif" : "Pasif"}
              onEdit={() => openEdit(i)}
              onDelete={() => {
                const updated = companies.filter((_, idx) => idx !== i);
                setCompanies(updated);
                store.setCompanies(updated);
                mainSave.flash();
              }}
            />
          ))}
          <AddButton onClick={openNew} label="Yeni Şirket Ekle" />
        </div>
      </SectionCard>

      {editIdx !== null && (
        <Modal title={isNew ? "Yeni Şirket Ekle" : `Düzenle: ${editCompany.name}`} onClose={() => setEditIdx(null)} onSave={saveCompany}>
          <div className="grid grid-cols-2 gap-3">
            <Field label="ID" value={editCompany.id} onChange={(v) => setEditCompany({ ...editCompany, id: v })} />
            <Field label="Slug" value={editCompany.slug} onChange={(v) => setEditCompany({ ...editCompany, slug: v })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tam Ad" value={editCompany.name} onChange={(v) => setEditCompany({ ...editCompany, name: v })} />
            <Field label="Kısa Ad" value={editCompany.shortName} onChange={(v) => setEditCompany({ ...editCompany, shortName: v })} />
          </div>
          <Field label="Açıklama" value={editCompany.description} onChange={(v) => setEditCompany({ ...editCompany, description: v })} type="textarea" rows={3} />
          <div className="grid grid-cols-3 gap-3">
            <Field label="Puan (0-5)" value={String(editCompany.rating)} onChange={(v) => setEditCompany({ ...editCompany, rating: parseFloat(v) || 0 })} />
            <Field label="Değerlendirme Sayısı" value={String(editCompany.reviewCount)} onChange={(v) => setEditCompany({ ...editCompany, reviewCount: parseInt(v) || 0 })} />
            <Field label="Kuruluş Yılı" value={String(editCompany.establishedYear)} onChange={(v) => setEditCompany({ ...editCompany, establishedYear: parseInt(v) || 2000 })} />
          </div>
          <Toggle label="Aktif Sözleşme" value={editCompany.activeContract} onChange={(v) => setEditCompany({ ...editCompany, activeContract: v })} />
          <ImageField label="Logo URL" value={editCompany.logo} onChange={(v) => setEditCompany({ ...editCompany, logo: v })} hint="Şirket logosu URL'si" />

          <div className="space-y-1 pt-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Güçlü Yönler</p>
          </div>
          {editCompany.strengths.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input value={s} onChange={(e) => updateStrength(i, e.target.value)} placeholder={`Güçlü yön ${i + 1}`}
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              <button onClick={() => setEditCompany({ ...editCompany, strengths: editCompany.strengths.filter((_, idx) => idx !== i) })}
                className="text-red-400 hover:text-red-600 px-2"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
          <button onClick={() => setEditCompany({ ...editCompany, strengths: [...editCompany.strengths, ""] })}
            className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
            <Plus className="w-3.5 h-3.5" /> Güçlü Yön Ekle
          </button>

          <div className="space-y-1 pt-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Desteklenen Ürünler (slug)</p>
          </div>
          {editCompany.supportedProducts.map((p, i) => (
            <div key={i} className="flex gap-2">
              <input value={p} onChange={(e) => updateProduct(i, e.target.value)} placeholder="kasko"
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              <button onClick={() => setEditCompany({ ...editCompany, supportedProducts: editCompany.supportedProducts.filter((_, idx) => idx !== i) })}
                className="text-red-400 hover:text-red-600 px-2"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
          <button onClick={() => setEditCompany({ ...editCompany, supportedProducts: [...editCompany.supportedProducts, ""] })}
            className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
            <Plus className="w-3.5 h-3.5" /> Ürün Ekle
          </button>
        </Modal>
      )}
    </div>
  );
}
