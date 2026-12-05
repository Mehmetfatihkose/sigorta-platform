"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Car,
  Home,
  Heart,
  Briefcase,
  Plane,
  Shield,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Eye,
  Trash2,
  Copy,
  Check,
  Send,
  User,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronDown,
  RefreshCw,
  FileSpreadsheet,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { QuoteRecord, QuoteStatus } from "@/types";
import {
  formatQuoteForOwnerWhatsApp,
  formatCustomerQuoteWhatsApp,
  createWhatsAppLink,
} from "@/lib/whatsapp-service";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  QuoteStatus,
  { label: string; bg: string; text: string; border: string; icon: React.ComponentType<{ className?: string }> }
> = {
  new: { label: "Yeni Geldi", bg: "bg-red-50", text: "text-red-700", border: "border-red-200", icon: AlertCircle },
  reviewing: { label: "İnceleniyor", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", icon: Clock },
  contacted: { label: "Müşteri Arandı", bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", icon: Phone },
  quoted: { label: "Teklif İletildi", bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", icon: Send },
  completed: { label: "Poliçeleştirildi", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", icon: CheckCircle2 },
  cancelled: { label: "İptal Edildi", bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-300", icon: XCircle },
};

export default function AdminTekliflerPage() {
  const {
    quotes,
    updateQuoteStatus,
    updateQuoteNotes,
    deleteQuote,
    clearAllQuotes,
    whatsappConfig,
    agency,
  } = useAdminStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<string>("all");
  const [activeQuote, setActiveQuote] = useState<QuoteRecord | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Filtered quotes
  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) => {
      const matchesStatus = selectedStatus === "all" || q.status === selectedStatus;
      const isCallback = q.id.startsWith("callback") || q.referenceNumber.startsWith("ARA");
      const matchesProduct =
        selectedProduct === "all" ||
        (selectedProduct === "callback" ? isCallback : q.productKey === selectedProduct);

      const qSearch = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !qSearch ||
        q.personal.fullName.toLowerCase().includes(qSearch) ||
        q.personal.phone.includes(qSearch) ||
        q.referenceNumber.toLowerCase().includes(qSearch) ||
        (q.personal.email && q.personal.email.toLowerCase().includes(qSearch)) ||
        (q.vehicle?.plateNumber && q.vehicle.plateNumber.toLowerCase().includes(qSearch)) ||
        (q.property?.uavtCode && q.property.uavtCode.includes(qSearch));

      return matchesStatus && matchesProduct && matchesSearch;
    });
  }, [quotes, selectedStatus, selectedProduct, searchQuery]);

  // Statistics
  const stats = useMemo(() => {
    const total = quotes.length;
    const newCount = quotes.filter((q) => q.status === "new").length;
    const reviewingCount = quotes.filter((q) => q.status === "reviewing" || q.status === "contacted").length;
    const completedCount = quotes.filter((q) => q.status === "completed").length;
    return { total, newCount, reviewingCount, completedCount };
  }, [quotes]);

  const handleOpenDetail = (quote: QuoteRecord) => {
    setActiveQuote(quote);
    setNoteText(quote.adminNotes || "");
  };

  const handleSaveNote = () => {
    if (activeQuote) {
      updateQuoteNotes(activeQuote.id, noteText);
      setActiveQuote({ ...activeQuote, adminNotes: noteText });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gelen Teklif Talepleri</h1>
            {stats.newCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-red-500 text-white text-xs font-black animate-pulse">
                {stats.newCount} YENİ
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Web sitenizden teklif alan tüm müşteriler anında buraya listelenir ve tek tıkla WhatsApp bildirimi iletilir.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Firma WhatsApp</span>
            <span className="text-xs font-bold text-slate-800 font-mono">
              +{whatsappConfig.ownerPhone || agency.whatsappNumber}
            </span>
          </div>
          {quotes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Tüm teklif kayıtlarını sıfırlamak istediğinize emin misiniz?")) {
                  clearAllQuotes();
                }
              }}
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 text-xs font-bold border border-slate-200 hover:border-red-200 transition-colors flex items-center gap-1.5"
              title="Tüm teklif kayıtlarını sil"
            >
              <Trash2 className="w-4 h-4" />
              <span>Teklifleri Sıfırla</span>
            </button>
          )}
          <a
            href="/admin/whatsapp"
            className="px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp Ayarları</span>
          </a>
        </div>
      </div>

      {/* Quick KPI Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Toplam Talep</span>
          <span className="text-3xl font-black text-slate-900 mt-1 block">{stats.total}</span>
        </div>

        <div className="bg-red-50/50 p-5 rounded-2xl border border-red-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Yeni Bekleyen</span>
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          </div>
          <span className="text-3xl font-black text-red-700 mt-1 block">{stats.newCount}</span>
        </div>

        <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-200 shadow-sm">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">İşlemde / Aranan</span>
          <span className="text-3xl font-black text-blue-700 mt-1 block">{stats.reviewingCount}</span>
        </div>

        <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200 shadow-sm">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">Poliçeleşen</span>
          <span className="text-3xl font-black text-emerald-700 mt-1 block">{stats.completedCount}</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="İsim, telefon, plaka, takip no ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Product Filter Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none w-full md:w-auto"
            >
              <option value="all">Tüm Sigorta Türleri</option>
              <option value="callback">⚡ Acil Geri Arama Talepleri (15 Sn)</option>
              <option value="kasko">Kasko Sigortası</option>
              <option value="trafik-sigortasi">Trafik Sigortası</option>
              <option value="tamamlayici-saglik">Tamamlayıcı Sağlık</option>
              <option value="ozel-saglik">Özel Sağlık</option>
              <option value="dask">DASK & Deprem</option>
              <option value="konut">Konut Sigortası</option>
              <option value="isyeri">İşyeri & KOBİ</option>
              <option value="seyahat">Seyahat Sağlık</option>
            </select>
          </div>
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold scrollbar-none">
          <button
            onClick={() => setSelectedStatus("all")}
            className={cn(
              "px-3.5 py-2 rounded-xl transition-all whitespace-nowrap",
              selectedStatus === "all" ? "bg-slate-900 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            Tümü ({quotes.length})
          </button>

          {(Object.keys(STATUS_CONFIG) as QuoteStatus[]).map((st) => {
            const count = quotes.filter((q) => q.status === st).length;
            const cfg = STATUS_CONFIG[st];
            return (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={cn(
                  "px-3.5 py-2 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5",
                  selectedStatus === st
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                <span>{cfg.label}</span>
                <span className={cn("text-[10px] px-1.5 py-0.2 rounded-full", selectedStatus === st ? "bg-white/20 text-white" : "bg-white text-slate-500")}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quote Table / List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredQuotes.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800">Aramaya Uygun Teklif Bulunamadı</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Seçtiğiniz filtrelerde henüz bir teklif kaydı bulunmuyor veya arama kriterinizle eşleşen sonuç yok.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Takip No / Tarih</th>
                  <th className="py-3.5 px-4">Müşteri</th>
                  <th className="py-3.5 px-4">Sigorta Türü</th>
                  <th className="py-3.5 px-4">Önemli Detay</th>
                  <th className="py-3.5 px-4">Durum</th>
                  <th className="py-3.5 px-4 text-right">WhatsApp & İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredQuotes.map((quote) => {
                  const statusInfo = STATUS_CONFIG[quote.status] || STATUS_CONFIG.new;
                  const ownerMsg = formatQuoteForOwnerWhatsApp(quote);
                  const ownerWhatsAppUrl = createWhatsAppLink(whatsappConfig.ownerPhone || agency.whatsappNumber, ownerMsg);
                  const customerMsg = formatCustomerQuoteWhatsApp(quote, agency.brandName);
                  const customerWhatsAppUrl = createWhatsAppLink(quote.personal.phone, customerMsg);

                  const dateStr = new Date(quote.createdAt).toLocaleString("tr-TR", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <tr key={quote.id} className="hover:bg-blue-50/30 transition-colors group">
                      {/* Ref & Date */}
                      <td className="py-4 px-4 align-top">
                        <div className="font-mono font-black text-slate-900 text-xs">
                          {quote.referenceNumber}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" />
                          <span>{dateStr}</span>
                        </div>
                      </td>

                      {/* Customer Info */}
                      <td className="py-4 px-4 align-top">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-blue-600" />
                          <span>{quote.personal.fullName}</span>
                        </div>
                        <div className="text-slate-600 font-mono text-[11px] mt-0.5 flex items-center gap-1">
                          <Phone className="w-3 h-3 text-slate-400" />
                          <a href={`tel:${quote.personal.phone}`} className="hover:text-blue-600 hover:underline">
                            {quote.personal.phone}
                          </a>
                        </div>
                        {(quote.personal.city || quote.personal.district) && (
                          <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3" />
                            <span>{quote.personal.district ? `${quote.personal.district}, ` : ""}{quote.personal.city}</span>
                          </div>
                        )}
                      </td>

                      {/* Product */}
                      <td className="py-4 px-4 align-top">
                        {(quote.id.startsWith("callback") || quote.referenceNumber.startsWith("ARA")) ? (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-800 text-[10px] font-black border border-amber-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                              <span>⚡ 15 Sn Geri Arama</span>
                            </span>
                            <div className="font-bold text-slate-800 text-xs">
                              {quote.productTitle.replace("Hızlı Arama Talebi: ", "")}
                            </div>
                          </div>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-100">
                            <Shield className="w-3 h-3" />
                            <span>{quote.productTitle}</span>
                          </span>
                        )}
                      </td>

                      {/* Key Detail */}
                      <td className="py-4 px-4 align-top text-slate-600">
                        {quote.vehicle?.plateNumber && (
                          <div className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded inline-block">
                            🚗 {quote.vehicle.plateNumber.toUpperCase()}
                          </div>
                        )}
                        {quote.property?.uavtCode && (
                          <div className="font-mono text-slate-700 text-[11px]">
                            🏠 UAVT: {quote.property.uavtCode}
                          </div>
                        )}
                        {quote.health && (
                          <div className="text-slate-600 text-[11px]">
                            🩺 {quote.health.insuredPersons} ({quote.health.coverageType === "yatarak_ayakta" ? "Yatarak+Ayakta" : "Yatarak"})
                          </div>
                        )}
                        {quote.additionalNotes && (
                          <p className="text-[11px] text-slate-400 truncate max-w-[200px] mt-1" title={quote.additionalNotes}>
                            💬 &quot;{quote.additionalNotes}&quot;
                          </p>
                        )}
                      </td>

                      {/* Status Selector */}
                      <td className="py-4 px-4 align-top">
                        <select
                          value={quote.status}
                          onChange={(e) => updateQuoteStatus(quote.id, e.target.value as QuoteStatus)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-[11px] font-bold border focus:outline-none cursor-pointer",
                            statusInfo.bg,
                            statusInfo.text,
                            statusInfo.border
                          )}
                        >
                          <option value="new">🔴 Yeni Geldi</option>
                          <option value="reviewing">🟡 İnceleniyor</option>
                          <option value="contacted">🔵 Müşteri Arandı</option>
                          <option value="quoted">🟣 Teklif İletildi</option>
                          <option value="completed">🟢 Poliçeleştirildi</option>
                          <option value="cancelled">⚪ İptal Edildi</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 align-top text-right">
                        <div className="flex items-center justify-end gap-1.5 flex-wrap">
                          {/* Direct Call Button */}
                          <a
                            href={`tel:${quote.personal.phone}`}
                            className="p-2 rounded-xl bg-amber-50 hover:bg-amber-500 hover:text-white text-amber-800 border border-amber-300 transition-all text-xs font-bold inline-flex items-center gap-1"
                            title="Müşteriyi Doğrudan Ara"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span className="hidden xl:inline text-[11px]">Hemen Ara</span>
                          </a>

                          {/* Send to Owner via WhatsApp */}
                          <a
                            href={ownerWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-200 transition-all text-xs font-bold inline-flex items-center gap-1"
                            title="Firma Sahibine WhatsApp Bildirimi İlet"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span className="hidden lg:inline text-[11px]">Firma WhatsApp</span>
                          </a>

                          {/* Chat Customer on WhatsApp */}
                          <a
                            href={customerWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 border border-blue-200 transition-all text-xs font-bold inline-flex items-center gap-1"
                            title="Müşteriye WhatsApp'tan Mesaj Yaz"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span className="hidden lg:inline text-[11px]">Müşteriye Yaz</span>
                          </a>

                          {/* Open Detail Modal */}
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(quote)}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
                            title="Detayları Görüntüle"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete Quote */}
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`${quote.referenceNumber} numaralı teklif kaydı silinsin mi?`)) {
                                deleteQuote(quote.id);
                              }
                            }}
                            className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                            title="Teklifi Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {activeQuote && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 relative animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">Teklif Detayları</span>
                <h3 className="text-xl font-black text-slate-900">{activeQuote.referenceNumber}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveQuote(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 pt-4 text-xs">
              {/* Product & Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 rounded-2xl">
                <div>
                  <span className="text-slate-400 block mb-0.5">Talep Edilen Ürün</span>
                  <span className="text-sm font-black text-slate-900">{activeQuote.productTitle}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Başvuru Tarihi</span>
                  <span className="font-semibold text-slate-700">
                    {new Date(activeQuote.createdAt).toLocaleString("tr-TR")}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Durum</span>
                  <select
                    value={activeQuote.status}
                    onChange={(e) => {
                      const newSt = e.target.value as QuoteStatus;
                      updateQuoteStatus(activeQuote.id, newSt);
                      setActiveQuote({ ...activeQuote, status: newSt });
                    }}
                    className="px-3 py-1.5 rounded-xl font-bold bg-white border border-slate-200 text-slate-800"
                  >
                    <option value="new">🔴 Yeni Geldi</option>
                    <option value="reviewing">🟡 İnceleniyor</option>
                    <option value="contacted">🔵 Müşteri Arandı</option>
                    <option value="quoted">🟣 Teklif İletildi</option>
                    <option value="completed">🟢 Poliçeleştirildi</option>
                    <option value="cancelled">⚪ İptal Edildi</option>
                  </select>
                </div>
              </div>

              {/* Personal Info Grid */}
              <div className="p-4 border border-slate-200 rounded-2xl space-y-3">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span>Kişisel Bilgiler & İletişim</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-slate-400 block">Ad Soyad</span>
                    <span className="font-bold text-slate-900">{activeQuote.personal.fullName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Telefon</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold font-mono text-slate-900">{activeQuote.personal.phone}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(activeQuote.personal.phone, "phone")}
                        className="text-slate-400 hover:text-blue-600"
                      >
                        {copiedKey === "phone" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400 block">TC / VKN</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold font-mono text-slate-900">
                        {activeQuote.personal.tcOrVkn || "Belirtilmedi"}
                      </span>
                      {activeQuote.personal.tcOrVkn && (
                        <button
                          type="button"
                          onClick={() => copyToClipboard(activeQuote.personal.tcOrVkn, "tc")}
                          className="text-slate-400 hover:text-blue-600"
                        >
                          {copiedKey === "tc" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400 block">E-Posta</span>
                    <span className="font-medium text-slate-800">{activeQuote.personal.email || "-"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">İl / İlçe</span>
                    <span className="font-medium text-slate-800">
                      {activeQuote.personal.district ? `${activeQuote.personal.district} / ` : ""}{activeQuote.personal.city || "-"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Specific Details (Vehicle, Property, Health, etc.) */}
              {activeQuote.vehicle && (activeQuote.vehicle.plateNumber || activeQuote.vehicle.licenseSerial) && (
                <div className="p-4 border border-blue-200 bg-blue-50/40 rounded-2xl space-y-3">
                  <h4 className="font-bold text-blue-900 flex items-center gap-2">
                    <Car className="w-4 h-4 text-blue-600" />
                    <span>Araç ve Ruhsat Detayları</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="text-slate-500 block">Plaka</span>
                      <span className="font-black font-mono text-slate-900 text-sm">
                        {activeQuote.vehicle.plateNumber.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Ruhsat Seri No</span>
                      <span className="font-black font-mono text-slate-900">
                        {activeQuote.vehicle.licenseSerial ? activeQuote.vehicle.licenseSerial.toUpperCase() : "-"}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Model Yılı</span>
                      <span className="font-bold text-slate-900">{activeQuote.vehicle.modelYear || "-"}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Kullanım Türü</span>
                      <span className="font-bold text-slate-900">{activeQuote.vehicle.usageType === "ticari" ? "Ticari" : "Bireysel"}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeQuote.property && (activeQuote.property.uavtCode || activeQuote.property.addressText) && (
                <div className="p-4 border border-amber-200 bg-amber-50/40 rounded-2xl space-y-3">
                  <h4 className="font-bold text-amber-900 flex items-center gap-2">
                    <Home className="w-4 h-4 text-amber-600" />
                    <span>Konut & Bina Bilgileri</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="text-slate-500 block">UAVT Adres Kodu</span>
                      <span className="font-black font-mono text-slate-900 text-sm">{activeQuote.property.uavtCode || "-"}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Brüt Metrekare</span>
                      <span className="font-bold text-slate-900">{activeQuote.property.grossSquareMeters ? `${activeQuote.property.grossSquareMeters} m²` : "-"}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Kullanım Şekli</span>
                      <span className="font-bold text-slate-900">{activeQuote.property.occupancyType === "kiraci" ? "Kiracı" : "Ev Sahibi"}</span>
                    </div>
                    {activeQuote.property.addressText && (
                      <div className="col-span-2 sm:col-span-3">
                        <span className="text-slate-500 block">Açık Adres</span>
                        <span className="font-medium text-slate-800">{activeQuote.property.addressText}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeQuote.additionalNotes && (
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <span className="text-slate-400 block mb-1 font-bold">Müşteri Notu</span>
                  <p className="text-slate-700 italic leading-relaxed">&quot;{activeQuote.additionalNotes}&quot;</p>
                </div>
              )}

              {/* Admin Internal Note */}
              <div className="space-y-2">
                <span className="font-bold text-slate-700 block">Acente İçi Not / Görüşme Detayı</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Örn: Müşteri arandı, 14.500 TL Quick Sigorta teklifi kabul edildi..."
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveNote}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all"
                  >
                    Kaydet
                  </button>
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                <a
                  href={createWhatsAppLink(whatsappConfig.ownerPhone || agency.whatsappNumber, formatQuoteForOwnerWhatsApp(activeQuote))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Firma Sahibine WhatsApp İlet</span>
                </a>

                <a
                  href={createWhatsAppLink(activeQuote.personal.phone, formatCustomerQuoteWhatsApp(activeQuote, agency.brandName))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Müşteriye WhatsApp&apos;tan Yaz</span>
                </a>

                <a
                  href={`tel:${activeQuote.personal.phone}`}
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Müşteriyi Ara</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
