"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import type { InsuranceProduct, InsuranceCoverageItem, ProductFaq } from "@/types";
import { Field, ImageField, SectionCard, SaveButton, Modal, ListRow, AddButton, Toggle } from "@/components/admin/ui";
import { Plus, Trash2 } from "lucide-react";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

const ICON_OPTIONS = ["CarFront","ShieldAlert","HeartPulse","Activity","Home","Building2","Briefcase","Plane","ShieldPlus","Truck","Shield"];
const CATEGORY_OPTIONS = ["arac","konut","saglik","isyeri","seyahat","sorumluluk","nakliyat","diger"];

const emptyProduct: InsuranceProduct = {
  id: "", slug: "", title: "", shortDesc: "", fullDesc: "", category: "arac", categoryName: "",
  icon: "Shield", image: "", popular: false, mandatory: false, coverages: [], benefits: [],
  requiredDocs: [], faqs: [], startingPriceEstimate: "", suitableFor: "",
};

export default function UrunlerPage() {
  const store = useAdminStore();
  const mainSave = useSaved();

  const [products, setProducts] = useState([...store.products]);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editProduct, setEditProduct] = useState<InsuranceProduct>(emptyProduct);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    setProducts([...store.products]);
  }, [store.products]);

  const openEdit = (i: number) => { setEditProduct({ ...products[i], coverages: [...products[i].coverages], benefits: [...products[i].benefits], requiredDocs: [...products[i].requiredDocs], faqs: [...products[i].faqs] }); setEditIdx(i); setIsNew(false); };
  const openNew = () => { setEditProduct({ ...emptyProduct, id: `product-${Date.now()}`, slug: `product-${Date.now()}` }); setEditIdx(-1); setIsNew(true); };

  const saveProduct = () => {
    let updated: InsuranceProduct[];
    if (isNew) {
      updated = [...products, editProduct];
    } else if (editIdx !== null && editIdx >= 0) {
      updated = [...products];
      updated[editIdx] = editProduct;
    } else {
      updated = products;
    }
    setProducts(updated);
    store.setProducts(updated);
    mainSave.flash();
    setEditIdx(null);
  };

  const updateCoverage = (i: number, field: keyof InsuranceCoverageItem, value: string | boolean) => {
    const updated = [...editProduct.coverages];
    updated[i] = { ...updated[i], [field]: value };
    setEditProduct({ ...editProduct, coverages: updated });
  };

  const addCoverage = () => setEditProduct({ ...editProduct, coverages: [...editProduct.coverages, { title: "", description: "", included: true }] });
  const removeCoverage = (i: number) => setEditProduct({ ...editProduct, coverages: editProduct.coverages.filter((_, idx) => idx !== i) });

  const updateBenefit = (i: number, v: string) => {
    const updated = [...editProduct.benefits];
    updated[i] = v;
    setEditProduct({ ...editProduct, benefits: updated });
  };
  const addBenefit = () => setEditProduct({ ...editProduct, benefits: [...editProduct.benefits, ""] });
  const removeBenefit = (i: number) => setEditProduct({ ...editProduct, benefits: editProduct.benefits.filter((_, idx) => idx !== i) });

  const updateDoc = (i: number, v: string) => {
    const updated = [...editProduct.requiredDocs];
    updated[i] = v;
    setEditProduct({ ...editProduct, requiredDocs: updated });
  };
  const addDoc = () => setEditProduct({ ...editProduct, requiredDocs: [...editProduct.requiredDocs, ""] });
  const removeDoc = (i: number) => setEditProduct({ ...editProduct, requiredDocs: editProduct.requiredDocs.filter((_, idx) => idx !== i) });

  const updateFaq = (i: number, field: keyof ProductFaq, v: string) => {
    const updated = [...editProduct.faqs];
    updated[i] = { ...updated[i], [field]: v };
    setEditProduct({ ...editProduct, faqs: updated });
  };
  const addFaq = () => setEditProduct({ ...editProduct, faqs: [...editProduct.faqs, { question: "", answer: "" }] });
  const removeFaq = (i: number) => setEditProduct({ ...editProduct, faqs: editProduct.faqs.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">Sigorta Ürünleri</h2>
          <p className="text-sm text-slate-500 mt-1">{products.length} ürün • Başlık, açıklama, görsel, teminatlar</p>
        </div>
        <SaveButton saved={mainSave.saved} onClick={() => { store.setProducts(products); mainSave.flash(); }} label="Tümünü Kaydet" />
      </div>

      <SectionCard title="Ürün Listesi" description="Tüm sigorta ürünlerini düzenleyin">
        <div className="mt-4 space-y-2">
          {products.map((p, i) => (
            <ListRow
              key={p.id}
              title={p.title}
              subtitle={`/${p.slug} • ${p.categoryName}`}
              badge={p.mandatory ? "Zorunlu" : p.popular ? "Popüler" : undefined}
              onEdit={() => openEdit(i)}
              onDelete={() => {
                const updated = products.filter((_, idx) => idx !== i);
                setProducts(updated);
                store.setProducts(updated);
                mainSave.flash();
              }}
            />
          ))}
          <AddButton onClick={openNew} label="Yeni Ürün Ekle" />
        </div>
      </SectionCard>

      {editIdx !== null && (
        <Modal title={isNew ? "Yeni Ürün Ekle" : `Düzenle: ${editProduct.title}`} onClose={() => setEditIdx(null)} onSave={saveProduct}>
          {/* Temel Bilgiler */}
          <div className="space-y-1 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Temel Bilgiler</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="ID" value={editProduct.id} onChange={(v) => setEditProduct({ ...editProduct, id: v })} placeholder="kasko" />
            <Field label="Slug (URL)" value={editProduct.slug} onChange={(v) => setEditProduct({ ...editProduct, slug: v })} placeholder="kasko" />
          </div>
          <Field label="Başlık" value={editProduct.title} onChange={(v) => setEditProduct({ ...editProduct, title: v })} />
          <Field label="Kısa Açıklama" value={editProduct.shortDesc} onChange={(v) => setEditProduct({ ...editProduct, shortDesc: v })} type="textarea" rows={2} />
          <Field label="Tam Açıklama" value={editProduct.fullDesc} onChange={(v) => setEditProduct({ ...editProduct, fullDesc: v })} type="textarea" rows={4} />
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Kategori</label>
              <select value={editProduct.category} onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value as InsuranceProduct["category"] })}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500">
                {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <Field label="Kategori Adı" value={editProduct.categoryName} onChange={(v) => setEditProduct({ ...editProduct, categoryName: v })} placeholder="Oto & Filo Sigortaları" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">İkon</label>
              <select value={editProduct.icon} onChange={(e) => setEditProduct({ ...editProduct, icon: e.target.value })}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500">
                {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
            <Field label="Başlangıç Fiyat Etiketi" value={editProduct.startingPriceEstimate || ""} onChange={(v) => setEditProduct({ ...editProduct, startingPriceEstimate: v })} placeholder="6 Şirket Karşılaştırmalı" />
          </div>
          <Field label="Kimler İçin Uygun" value={editProduct.suitableFor} onChange={(v) => setEditProduct({ ...editProduct, suitableFor: v })} type="textarea" rows={2} />
          <div className="flex gap-6">
            <Toggle label="Popüler" value={!!editProduct.popular} onChange={(v) => setEditProduct({ ...editProduct, popular: v })} />
            <Toggle label="Zorunlu" value={!!editProduct.mandatory} onChange={(v) => setEditProduct({ ...editProduct, mandatory: v })} />
          </div>
          <ImageField label="Ürün Görseli (URL)" value={editProduct.image || ""} onChange={(v) => setEditProduct({ ...editProduct, image: v })} hint="Önerilen: 800x600px" />

          {/* Teminatlar */}
          <div className="space-y-1 pt-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Teminat Kapsamı</p>
          </div>
          {editProduct.coverages.map((cov, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">Teminat {i + 1}</span>
                <div className="flex items-center gap-3">
                  <Toggle label="Dahil" value={cov.included} onChange={(v) => updateCoverage(i, "included", v)} />
                  <button onClick={() => removeCoverage(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <Field label="Başlık" value={cov.title} onChange={(v) => updateCoverage(i, "title", v)} />
              <Field label="Açıklama" value={cov.description} onChange={(v) => updateCoverage(i, "description", v)} />
            </div>
          ))}
          <button onClick={addCoverage} className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
            <Plus className="w-3.5 h-3.5" /> Teminat Ekle
          </button>

          {/* Avantajlar */}
          <div className="space-y-1 pt-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Avantajlar</p>
          </div>
          {editProduct.benefits.map((b, i) => (
            <div key={i} className="flex gap-2">
              <input value={b} onChange={(e) => updateBenefit(i, e.target.value)} placeholder={`Avantaj ${i + 1}`}
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              <button onClick={() => removeBenefit(i)} className="text-red-400 hover:text-red-600 px-2"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
          <button onClick={addBenefit} className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
            <Plus className="w-3.5 h-3.5" /> Avantaj Ekle
          </button>

          {/* Gerekli Belgeler */}
          <div className="space-y-1 pt-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Gerekli Belgeler</p>
          </div>
          {editProduct.requiredDocs.map((d, i) => (
            <div key={i} className="flex gap-2">
              <input value={d} onChange={(e) => updateDoc(i, e.target.value)} placeholder={`Belge ${i + 1}`}
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
              <button onClick={() => removeDoc(i)} className="text-red-400 hover:text-red-600 px-2"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
          <button onClick={addDoc} className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
            <Plus className="w-3.5 h-3.5" /> Belge Ekle
          </button>

          {/* SSS */}
          <div className="space-y-1 pt-2 pb-2 border-b border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Ürün SSS</p>
          </div>
          {editProduct.faqs.map((f, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">Soru {i + 1}</span>
                <button onClick={() => removeFaq(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
              <Field label="Soru" value={f.question} onChange={(v) => updateFaq(i, "question", v)} />
              <Field label="Cevap" value={f.answer} onChange={(v) => updateFaq(i, "answer", v)} type="textarea" rows={3} />
            </div>
          ))}
          <button onClick={addFaq} className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700">
            <Plus className="w-3.5 h-3.5" /> SSS Ekle
          </button>
        </Modal>
      )}
    </div>
  );
}
