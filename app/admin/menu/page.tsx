"use client";

import React, { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import { Field, SectionCard, SaveButton, AddButton } from "@/components/admin/ui";
import { Trash2, GripVertical } from "lucide-react";

function useSaved() {
  const [saved, setSaved] = useState(false);
  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return { saved, flash };
}

export default function MenuPage() {
  const store = useAdminStore();
  const save = useSaved();
  const [links, setLinks] = useState([...store.navLinks]);

  useEffect(() => {
    setLinks([...store.navLinks]);
  }, [store.navLinks]);

  const update = (i: number, field: "href" | "label", v: string) => {
    const updated = [...links];
    updated[i] = { ...updated[i], [field]: v };
    setLinks(updated);
  };

  const addLink = () => setLinks([...links, { href: "/", label: "Yeni Link" }]);
  const removeLink = (i: number) => setLinks(links.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-black text-slate-900">Menü Linkleri</h2>
        <p className="text-sm text-slate-500 mt-1">Header navigasyon menüsündeki linkler ve etiketler</p>
      </div>

      <SectionCard title="Navigasyon Linkleri" description="Header'daki menü öğeleri">
        <div className="mt-4 space-y-3">
          {links.map((link, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <GripVertical className="w-4 h-4 text-slate-300 shrink-0" />
              <div className="flex-1 grid grid-cols-2 gap-3">
                <Field label="Etiket" value={link.label} onChange={(v) => update(i, "label", v)} />
                <Field label="URL / Href" value={link.href} onChange={(v) => update(i, "href", v)} placeholder="/sayfa-adi" />
              </div>
              <button onClick={() => removeLink(i)} className="text-red-400 hover:text-red-600 shrink-0 p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <AddButton onClick={addLink} label="Yeni Link Ekle" />
        </div>

        <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <p className="text-xs text-amber-700 font-semibold">
            ⚠️ Sigorta Ürünleri dropdown menüsü sabit olarak constants.ts'den yüklenmektedir. Dropdown içeriğini değiştirmek için Sigorta Ürünleri sayfasından ürün slug ve etiketlerini güncelleyin.
          </p>
        </div>

        <div className="mt-4 flex justify-end">
          <SaveButton saved={save.saved} onClick={() => { store.setNavLinks(links); save.flash(); }} label="Menüyü Kaydet" />
        </div>
      </SectionCard>
    </div>
  );
}
