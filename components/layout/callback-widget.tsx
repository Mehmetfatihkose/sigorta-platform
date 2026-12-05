"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Send,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import type { QuoteRecord } from "@/types";

export function CallbackWidget() {
  const { callbackConfig, addQuote, agency, whatsappConfig } = useAdminStore();
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState("kasko");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (callbackConfig && callbackConfig.enabled === false) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    setLoading(true);

    const refNum = `ARA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newLead: QuoteRecord = {
      id: `callback-${Date.now()}`,
      referenceNumber: refNum,
      createdAt: new Date().toISOString(),
      status: "new",
      productKey: product,
      productTitle: `Hızlı Arama Talebi: ${product.toUpperCase()}`,
      personal: {
        fullName,
        phone,
        tcOrVkn: "",
        email: "",
        city: "İletişim Hattı",
        district: "Web Callback",
        kvkkConsent: true,
        contactConsent: true,
      },
      additionalNotes: `⚠️ ACİL GERİ ARAMA TALEBİ: Müşteri siteden 15 saniyede aranma talebi bıraktı. Branş: ${product}`,
      adminNotes: "Acil arama bekleniyor.",
      whatsappSent: false,
    };

    setTimeout(() => {
      addQuote(newLead);
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  const ownerPhone = whatsappConfig?.ownerPhone || agency?.whatsappNumber || "905058638285";
  const whatsappLeadMsg = encodeURIComponent(
    `🚨 *YENİ ACİL GERİ ARAMA TALEBİ*\n━━━━━━━━━━━━━━━━━━━━\n👤 *Müşteri:* ${fullName}\n📞 *Telefon:* ${phone}\n🛡️ *İlgilenilen Branş:* ${product.toUpperCase()}\n⏰ *Tarih:* ${new Date().toLocaleString("tr-TR")}\n━━━━━━━━━━━━━━━━━━━━\n⚡ *Müşteri siteden 15 saniyede aranma talebi bıraktı.*`
  );
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${ownerPhone}&text=${whatsappLeadMsg}`;

  const resetForm = () => {
    setSubmitted(false);
    setFullName("");
    setPhone("");
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Left) */}
      <div className="fixed bottom-20 md:bottom-8 left-4 md:left-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center space-x-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider shadow-2xl shadow-blue-600/50 border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-md"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
          </span>
          <PhoneCall className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">Sizi Arayalım</span>
          <span className="sm:hidden">Arayalım</span>
        </button>
      </div>

      {/* Slide-over / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden text-slate-900 border border-slate-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 text-white relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
                  {callbackConfig?.responseTimeText || "< 15 Saniye Yanıt"}
                </span>
              </div>

              <h3 className="text-xl font-black text-white">
                {callbackConfig?.title || "Sizi 15 Saniyede Arayalım"}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {callbackConfig?.subtitle || "Telefon numaranızı bırakın, uzman kurumsal sigorta danışmanımız anında arasın."}
              </p>
            </div>

            {/* Content */}
            <div className="p-6">
              {submitted ? (
                <div className="py-4 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900">Talebiniz Alındı!</h4>
                    <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto">
                      Sayın <strong className="text-slate-900">{fullName}</strong>, uzman sigorta danışmanımız <strong className="text-slate-900">{phone}</strong> numaranızdan sizi birkaç saniye içinde arıyor.
                    </p>
                  </div>

                  {/* Direct WhatsApp Action to Owner */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>💬 WhatsApp ile Yetkiliye Anında İlet</span>
                  </a>

                  <button
                    onClick={resetForm}
                    className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                  >
                    Kapat
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Adınız Soyadınız
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Örn: Ahmet Yılmaz"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Telefon Numaranız
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0532 123 45 67"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      İlgilendiğiniz Sigorta Türü
                    </label>
                    <select
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                    >
                      <option value="kasko">Genişletilmiş Kasko</option>
                      <option value="trafik">Zorunlu Trafik Sigortası</option>
                      <option value="saglik">Tamamlayıcı / Özel Sağlık</option>
                      <option value="konut">DASK & Konut Sigortası</option>
                      <option value="isyeri">İşyeri & Kurumsal Paket</option>
                      <option value="diger">Diğer Sigorta Talepleri</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>{loading ? "Talebiniz İletiliyor..." : (callbackConfig?.buttonText || "Beni Hemen Arayın")}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Bilgileriniz 6698 Sayılı KVKK ile korunmaktadır.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
