"use client";

import React from "react";
import Link from "next/link";
import {
  Shield,
  Building2,
  Star,
  HelpCircle,
  Phone,
  Settings,
  ArrowRight,
  CheckCircle2,
  Users,
  Package,
  Inbox,
  MessageCircle,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

const CARDS = [
  { href: "/admin/teklifler", label: "Gelen Teklif Talepleri", desc: "Müşterilerin oluşturduğu teklifler, takip kodları, WhatsApp iletimi", icon: Inbox, color: "bg-red-50 text-red-600 border-red-200", isPrimary: true },
  { href: "/admin/whatsapp", label: "WhatsApp Bildirim Ayarları", desc: "Firma sahibi numarası, otomatik mesaj şablonları, API bağlantısı", icon: MessageCircle, color: "bg-emerald-50 text-emerald-600 border-emerald-200" },
  { href: "/admin/genel", label: "Genel & Hero", desc: "Ajans bilgileri, hero metinleri, görseller", icon: Settings, color: "bg-blue-50 text-blue-600 border-blue-100" },
  { href: "/admin/hakkimizda", label: "Hakkımızda", desc: "Hakkımızda bölümü, misyon, vizyon, süreç adımları", icon: Building2, color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { href: "/admin/urunler", label: "Sigorta Ürünleri", desc: "Ürün başlıkları, açıklamalar, görseller, teminatlar", icon: Shield, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  { href: "/admin/sirketler", label: "Sigorta Şirketleri", desc: "Şirket bilgileri, puanlar, güçlü yönler", icon: Building2, color: "bg-amber-50 text-amber-600 border-amber-100" },
  { href: "/admin/yorumlar", label: "Müşteri Yorumları", desc: "Testimonial metinleri, isimler, puanlar", icon: Star, color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
  { href: "/admin/faq", label: "SSS (FAQ)", desc: "Sıkça sorulan sorular ve cevaplar", icon: HelpCircle, color: "bg-purple-50 text-purple-600 border-purple-100" },
  { href: "/admin/iletisim", label: "İletişim Bilgileri", desc: "Telefon, adres, e-posta, çalışma saatleri", icon: Phone, color: "bg-rose-50 text-rose-600 border-rose-100" },
];

export default function DashboardPage() {
  const { products, companies, testimonials, faqs, agency, quotes } = useAdminStore();

  const newQuotes = quotes.filter((q) => q.status === "new").length;

  const stats = [
    { label: "Gelen Teklif Talebi", value: quotes.length, icon: Inbox, highlight: newQuotes > 0 ? `${newQuotes} Yeni` : undefined },
    { label: "Sigorta Ürünü", value: products.length, icon: Package },
    { label: "Sigorta Şirketi", value: companies.length, icon: Building2 },
    { label: "Müşteri Yorumu", value: testimonials.length, icon: Users },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle2 className="w-5 h-5 text-blue-200" />
          <span className="text-blue-200 text-xs font-bold uppercase tracking-wider">Hoş Geldiniz</span>
        </div>
        <h2 className="text-2xl font-black">{agency.shortName} Admin Paneli</h2>
        <p className="text-blue-200 text-sm mt-1">
          Sitenizin tüm içeriklerini buradan yönetebilirsiniz.
        </p>
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-semibold transition-colors"
        >
          <span>Siteyi Görüntüle</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-3xl font-black text-slate-900">{s.value}</span>
              </div>
              <p className="text-xs font-semibold text-slate-600">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Section Cards */}
      <div>
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
          Düzenlenebilir Bölümler
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {card.label}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{card.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs font-bold text-blue-600">
                  <span>Düzenle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
