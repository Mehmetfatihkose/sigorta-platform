"use client";

import React, { useState, useEffect } from "react";
import {
  MessageCircle,
  Save,
  CheckCircle2,
  AlertCircle,
  Send,
  HelpCircle,
  ExternalLink,
  ShieldCheck,
  Zap,
  Smartphone,
  Copy,
  Check,
  Info,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { WhatsAppConfig } from "@/types";

export default function AdminWhatsAppSettingsPage() {
  const { whatsappConfig, setWhatsAppConfig, agency } = useAdminStore();

  const [form, setForm] = useState<WhatsAppConfig>({
    enabled: whatsappConfig.enabled ?? true,
    ownerPhone: whatsappConfig.ownerPhone || agency.whatsappNumber || "905058638285",
    provider: whatsappConfig.provider || "manual",
    instanceId: whatsappConfig.instanceId || "",
    apiToken: whatsappConfig.apiToken || "",
    customWebhookUrl: whatsappConfig.customWebhookUrl || "",
    notifyOnNewQuote: whatsappConfig.notifyOnNewQuote ?? true,
    autoSendTemplate: whatsappConfig.autoSendTemplate ?? true,
  });

  useEffect(() => {
    setForm({
      enabled: whatsappConfig.enabled ?? true,
      ownerPhone: whatsappConfig.ownerPhone || agency.whatsappNumber || "905058638285",
      provider: whatsappConfig.provider || "manual",
      instanceId: whatsappConfig.instanceId || "",
      apiToken: whatsappConfig.apiToken || "",
      customWebhookUrl: whatsappConfig.customWebhookUrl || "",
      notifyOnNewQuote: whatsappConfig.notifyOnNewQuote ?? true,
      autoSendTemplate: whatsappConfig.autoSendTemplate ?? true,
    });
  }, [whatsappConfig, agency.whatsappNumber]);

  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSave = () => {
    setWhatsAppConfig(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const response = await fetch("/api/whatsapp/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const res = await response.json();
      setTestResult(res);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Bağlantı hatası";
      setTestResult({ success: false, message: `Hata: ${msg}` });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-6 sm:p-8 text-white shadow-premium">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-emerald-100 text-xs font-bold uppercase tracking-wider">Otomasyon & Bildirim</span>
            <h1 className="text-2xl font-black">WhatsApp Bildirim Entegrasyonu</h1>
          </div>
        </div>
        <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl mt-2 leading-relaxed">
          Müşteriler web sitenizdeki formdan teklif istediği an, tüm bilgileri (Ad, Telefon, TC/VKN, Plaka, Adres vb.)
          anında firma sahibinin veya acente yetkilisinin WhatsApp numarasına otomatik olarak iletilir.
        </p>
      </div>

      {/* Main Settings Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-black text-slate-900">Alıcı WhatsApp Numarası & Mod</h2>
            <p className="text-xs text-slate-500">Bildirimlerin gönderileceği yetkili numarasını belirleyin.</p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={form.enabled}
              onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
            <span className="ml-3 text-xs font-bold text-slate-700">
              {form.enabled ? "Bildirimler Aktif" : "Devre Dışı"}
            </span>
          </label>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Owner Phone */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Firma Sahibi WhatsApp Numarası (Ülke kodu ile)
            </label>
            <div className="relative">
              <Smartphone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="905058638285"
                value={form.ownerPhone}
                onChange={(e) => setForm({ ...form, ownerPhone: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <span className="text-[11px] text-slate-500 block">
              Örnek format: <strong>905058638285</strong> (Boşluksuz ve başında 90 ile)
            </span>
          </div>

          {/* Provider Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Gönderim Yöntemi / Sağlayıcı
            </label>
            <select
              value={form.provider}
              onChange={(e) => setForm({ ...form, provider: e.target.value as WhatsAppConfig["provider"] })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="manual">Tek Tıkla WhatsApp (Sıfır Kurulum & Ücretsiz)</option>
              <option value="ultramsg">UltraMsg API (Önerilen - 2 Dk QR Kurulum)</option>
              <option value="meta">Meta WhatsApp Cloud API (Resmi Facebook API)</option>
              <option value="greenapi">Green API</option>
              <option value="webhook">Özel Webhook URL</option>
            </select>
            <span className="text-[11px] text-slate-500 block">
              {form.provider === "manual"
                ? "Admin paneli ve başarı ekranında tek tıkla önceden formatlanmış WhatsApp linki açılır."
                : "Arka planda sunucu tarafından doğrudan otomatik WhatsApp mesajı gönderilir."}
            </span>
          </div>
        </div>

        {/* API Credentials (if not manual) */}
        {form.provider !== "manual" && form.provider !== "webhook" && (
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                {form.provider.toUpperCase()} API Bilgileri
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-600 block">
                  {form.provider === "meta" ? "Phone Number ID" : "Instance ID"}
                </label>
                <input
                  type="text"
                  placeholder={form.provider === "meta" ? "108392019482019" : "instance94820"}
                  value={form.instanceId || ""}
                  onChange={(e) => setForm({ ...form, instanceId: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-mono focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-600 block">
                  {form.provider === "meta" ? "System User Access Token" : "API Token"}
                </label>
                <input
                  type="password"
                  placeholder="token_xxxxxxxxxxxx"
                  value={form.apiToken || ""}
                  onChange={(e) => setForm({ ...form, apiToken: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-mono focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Custom Webhook URL */}
        {form.provider === "webhook" && (
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 animate-in fade-in duration-200">
            <label className="text-xs font-bold text-slate-700 block">Özel Webhook URL</label>
            <input
              type="url"
              placeholder="https://n8n.siteniz.com/webhook/sigorta-teklif"
              value={form.customWebhookUrl || ""}
              onChange={(e) => setForm({ ...form, customWebhookUrl: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-mono focus:border-emerald-500 focus:outline-none"
            />
            <span className="text-[11px] text-slate-500 block">
              Yeni bir teklif geldiğinde bu URL&apos;e JSON formatında POST isteği atılır.
            </span>
          </div>
        )}

        {/* Test Result Alert */}
        {testResult && (
          <div
            className={`p-4 rounded-2xl border text-xs font-medium flex items-center gap-3 animate-in fade-in duration-200 ${
              testResult.success
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            {testResult.success ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            )}
            <span>{testResult.message}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handleTest}
            disabled={testing || form.provider === "manual"}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{testing ? "Test Gönderiliyor..." : "Test Bildirimi Gönder"}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                <span>Kaydedildi!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Ayarları Kaydet</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Setup Guide Accordion / Guide Box */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-600" />
          <span>WhatsApp API Nasıl Alınır? (Hızlı Rehber)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
          <div className="p-4 bg-slate-50 rounded-2xl space-y-2 border border-slate-100">
            <span className="font-bold text-slate-900 block text-sm">1. UltraMsg (En Pratik Yol)</span>
            <p className="leading-relaxed">
              1. <a href="https://ultramsg.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">ultramsg.com</a> adresinden ücretsiz hesap açın.
            </p>
            <p className="leading-relaxed">
              2. Yeni bir Instance oluşturup ekrandaki <strong>QR Kodu WhatsApp uygulamanızdan okutun</strong>.
            </p>
            <p className="leading-relaxed">
              3. Size verilen <strong>Instance ID</strong> ve <strong>Token</strong> bilgisini yukarıdaki alanlara yapıştırıp kaydedin.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2 border border-slate-100">
            <span className="font-bold text-slate-900 block text-sm">2. Meta Cloud API (Resmi Yol)</span>
            <p className="leading-relaxed">
              1. <a href="https://developers.facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">developers.facebook.com</a> adresine girin.
            </p>
            <p className="leading-relaxed">
              2. <strong>Business App</strong> oluşturup WhatsApp ürününü ekleyin.
            </p>
            <p className="leading-relaxed">
              3. WhatsApp &gt; API Setup kısmındaki <strong>Phone Number ID</strong> ve <strong>Token</strong> değerlerini kopyalayın.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
