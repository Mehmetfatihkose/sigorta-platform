"use client";

import React from "react";
import Link from "next/link";
import { useAdminStore } from "@/lib/admin-store";
import { AGENCY_INFO } from "@/lib/constants";
import { Logo } from "@/components/ui/logo";
import { LicenseSeals } from "@/components/ui/license-seals";
import { Phone, Mail, MapPin, Instagram, Linkedin, Facebook, Twitter, ShieldCheck } from "lucide-react";

export function Footer() {
  const { agency } = useAdminStore();

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2 space-y-5">
            <Logo variant="dark" size="md" />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              6 anlaşmalı sigorta şirketinin reasürans gücüyle risklerinizi analiz ediyor, en doğru teminatı en rekabetçi primle sunuyoruz. T.C. Hazine & SEDDK Lisanslı A Grubu Acente.
            </p>

            {/* Contact */}
            <div className="space-y-2 text-xs">
              <a href={`tel:${agency.phoneRaw}`} className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>{agency.phone}</span>
              </a>
              <a href={`mailto:${agency.email}`} className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>{agency.email}</span>
              </a>
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">{agency.address || AGENCY_INFO.address}</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center space-x-3 pt-1">
              {[
                { href: agency.instagram, Icon: Instagram },
                { href: agency.linkedin, Icon: Linkedin },
                { href: agency.facebook, Icon: Facebook },
                { href: agency.twitter, Icon: Twitter },
              ].map(({ href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Sigorta Ürünleri */}
          <div>
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 pb-2 border-b border-slate-800">
              Sigorta Branşları
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { href: "/sigorta/kasko", label: "Genişletilmiş Kasko" },
                { href: "/sigorta/trafik-sigortasi", label: "Trafik Sigortası" },
                { href: "/sigorta/tamamlayici-saglik", label: "Tamamlayıcı Sağlık (TSS)" },
                { href: "/sigorta/ozel-saglik", label: "Özel Sağlık (ÖSS)" },
                { href: "/sigorta/konut-sigortasi", label: "Konut & Eşya" },
                { href: "/sigorta/dask", label: "DASK Deprem" },
                { href: "/sigorta/isyeri-sigortasi", label: "Kurumsal İşyeri" },
                { href: "/sigorta/seyahat-saglik", label: "Seyahat Sağlık (Vize)" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-blue-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hizmet Bölgeleri (81 İl) */}
          <div>
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 pb-2 border-b border-slate-800">
              Hizmet Bölgeleri
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { href: "/sigorta-teklifi/istanbul", label: "İstanbul Sigorta" },
                { href: "/sigorta-teklifi/ankara", label: "Ankara Sigorta" },
                { href: "/sigorta-teklifi/izmir", label: "İzmir Sigorta" },
                { href: "/sigorta-teklifi/sivas", label: "Sivas Sigorta (Merkez)" },
                { href: "/sigorta-teklifi/bursa", label: "Bursa Sigorta" },
                { href: "/sigorta-teklifi/antalya", label: "Antalya Sigorta" },
                { href: "/sigorta-teklifi/kocaeli", label: "Kocaeli Sigorta" },
                { href: "/sehirler", label: "Tüm 81 İli İncele →" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-blue-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sigorta Rehberi & Blog */}
          <div>
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 pb-2 border-b border-slate-800">
              Sigorta Rehberi
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { href: "/blog/kasko-imm-nedir-neden-onemli", label: "Kasko İMM Nedir?" },
                { href: "/blog/tamamlayici-saglik-sigortasi-vergi-indirimi", label: "TSS Vergi İndirimi" },
                { href: "/blog/dask-ve-konut-sigortasi-farklari", label: "DASK ile Konut Farkı" },
                { href: "/blog/zorunlu-trafik-sigortasi-basamak-sistemi", label: "Trafik Basamak Sistemi" },
                { href: "/blog", label: "Tüm Rehber Yazıları →" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-blue-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal & Yasal */}
          <div>
            <h4 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 pb-2 border-b border-slate-800">
              Kurumsal & Yasal
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { href: "/hakkimizda", label: "Hakkımızda" },
                { href: "/sigorta-sirketleri", label: "6 Anlaşmalı Şirket" },
                { href: "/iletisim", label: "İletişim & Ofisler" },
                { href: "/teklif-al", label: "Online Teklif Al" },
                { href: "/kvkk", label: "KVKK Aydınlatma Metni" },
                { href: "/gizlilik", label: "Gizlilik & Çerez Politikası" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-blue-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* License Seals Strip */}
        <div className="mt-12 pt-8 border-t border-slate-900">
          <LicenseSeals variant="strip" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-900 py-6 text-[11px] text-slate-500 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>&copy; {new Date().getFullYear()} {agency.name}. Tüm hakları saklıdır.</div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>TOBB Levha No: {agency.tobbPlateNo || "T231127-TC4T"}</span>
            </span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">
              T.C. Hazine & SEDDK Lisanslı A Grubu Acente
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
