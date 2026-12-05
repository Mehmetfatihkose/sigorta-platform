"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone, ChevronDown, Menu, X,
  Building2, CarFront, HeartPulse, Home as HomeIcon,
  Briefcase, Plane, Truck, ShieldAlert, Activity,
  ArrowRight, ShieldCheck, Sparkles, AlertTriangle, MessageCircle,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { Logo } from "@/components/ui/logo";
import { EmergencyClaimsModal } from "@/components/home/emergency-claims-modal";
import { cn } from "@/lib/utils";

const productIcons: Record<string, React.ElementType> = {
  CarFront, ShieldAlert, HeartPulse, Activity,
  Home: HomeIcon, Building2, Briefcase, Plane, Truck,
  ShieldPlus: ShieldCheck,
};

const NAV_BG = "#091322"; // Deep corporate slate-navy

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { agency, products, licenseSeals, emergencyClaims, navLinks } = useAdminStore();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Core navigation items - reactive to store navLinks
  const navItems = (navLinks && navLinks.length > 0 ? navLinks : [
    { href: "/", label: "Ana Sayfa" },
    { href: "/sigorta", label: "Sigorta Ürünleri" },
    { href: "/sigorta-sirketleri", label: "6 Şirket" },
    { href: "/hakkimizda", label: "Hakkımızda" },
    { href: "/sehirler", label: "Hizmet Bölgeleri" },
    { href: "/blog", label: "Sigorta Rehberi" },
    { href: "/iletisim", label: "İletişim" },
  ]).map((item) => ({
    ...item,
    isDropdown: item.href === "/sigorta" || item.label?.toLowerCase().includes("ürün"),
  }));

  // Products list for mega dropdown
  const dropdownProducts = products && products.length > 0 ? products : [
    { slug: "kasko", title: "Kasko Sigortası", shortDesc: "Genişletilmiş teminat ve sınırsız İMM", icon: "CarFront" },
    { slug: "trafik-sigortasi", title: "Zorunlu Trafik Sigortası", shortDesc: "En uygun tavan fiyat karşılaştırması", icon: "ShieldAlert" },
    { slug: "tamamlayici-saglik", title: "Tamamlayıcı Sağlık (TSS)", shortDesc: "SGK anlaşmalı özel hastanelerde 0 TL fark", icon: "HeartPulse" },
    { slug: "ozel-saglik", title: "Özel Sağlık Sigortası (ÖSS)", shortDesc: "Yurt içi & yurt dışı A sınıfı hastane ağı", icon: "Activity" },
    { slug: "konut-sigortasi", title: "Konut & Eşya Sigortası", shortDesc: "Yangın, hırsızlık, su baskını koruması", icon: "Home" },
    { slug: "dask", title: "DASK Deprem Sigortası", shortDesc: "Zorunlu deprem sigortası anında poliçe", icon: "Building2" },
    { slug: "isyeri-sigortasi", title: "İşyeri & KOBİ Paket", shortDesc: "Fabrika, ofis, depo ve işletme güvencesi", icon: "Briefcase" },
    { slug: "seyahat-saglik", title: "Seyahat Sağlık Sigortası", shortDesc: "Schengen ve dünya vize uyumlu teminat", icon: "Plane" },
  ];

  const phone = emergencyClaims?.phone || agency.phone || "+90 (346) 221 82 82";
  const phoneRaw = emergencyClaims?.phoneRaw || agency.phoneRaw || "+903462218282";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300"
      style={{
        backgroundColor: NAV_BG,
        boxShadow: isScrolled ? "0 10px 30px -10px rgba(0,0,0,0.6)" : "none",
      }}
    >
      {/* ── Top Micro Bar ── */}
      <div className="hidden xl:block border-b border-white/[0.08] bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-1.5 text-[11px] text-slate-400">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>T.C. Hazine & SEDDK Lisanslı A Grubu Acente</span>
            </span>
            <span className="text-white/20">•</span>
            <span>TOBB Levha No: <strong className="text-slate-200">{licenseSeals?.tobbPlateNo || agency.tobbPlateNo || "T231127-TC4T"}</strong></span>
          </div>

          <div className="flex items-center space-x-5">
            <button
              onClick={() => setEmergencyModalOpen(true)}
              className="flex items-center space-x-1.5 text-red-400 hover:text-red-300 font-bold transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
              <span>7/24 Acil Hasar Masası: {phone}</span>
            </button>
            <span className="text-white/20">•</span>
            <a href={`mailto:${agency.email}`} className="text-slate-300 hover:text-white transition-colors">
              {agency.email}
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Nav Container ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 gap-4">

        {/* Brand Logo */}
        <div className="shrink-0 flex items-center">
          <Logo size="md" variant="dark" />
        </div>

        {/* Desktop Navigation (Visible on xl+ screens: 1280px and above) */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navItems.map((item) => {
            if (item.isDropdown) {
              const isProductsActive = pathname.startsWith("/sigorta");
              return (
                <div
                  key="products-dropdown"
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={cn(
                      "px-3 py-2 rounded-xl text-xs xl:text-sm font-bold flex items-center space-x-1 transition-all duration-150 whitespace-nowrap",
                      isProductsActive || dropdownOpen
                        ? "text-blue-400 bg-white/[0.08]"
                        : "text-slate-200 hover:text-white hover:bg-white/[0.06]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={cn(
                      "w-4 h-4 transition-transform duration-200 opacity-75 shrink-0",
                      dropdownOpen ? "rotate-180 text-blue-400 opacity-100" : ""
                    )} />
                  </button>

                  {/* Mega Dropdown Menu */}
                  {dropdownOpen && (
                    <div
                      className="absolute top-full left-0 w-[580px] pt-2 z-50 animate-in fade-in-0 zoom-in-95 duration-150"
                    >
                      <div className="bg-[#0c192e] border border-slate-700/80 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 backdrop-blur-2xl">
                        <div className="col-span-2 flex items-center justify-between pb-2.5 mb-1 border-b border-slate-800">
                          <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                            Tüm Sigorta Branşları (6 Şirket)
                          </span>
                          <Link
                            href="/sigorta"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center space-x-1 text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors"
                          >
                            <span>Tümünü İncele</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        {dropdownProducts.slice(0, 8).map((p) => {
                          const Icon = productIcons[p.icon] || ShieldCheck;
                          return (
                            <Link
                              key={p.slug}
                              href={`/sigorta/${p.slug}`}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-start space-x-3 p-2 rounded-xl hover:bg-white/[0.08] transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 group-hover:bg-blue-600 group-hover:border-blue-500 flex items-center justify-center shrink-0 transition-all duration-200">
                                <Icon className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors truncate">
                                  {p.title}
                                </div>
                                <div className="text-[10px] text-slate-400 group-hover:text-slate-300 transition-colors line-clamp-1">
                                  {p.shortDesc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href!}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs xl:text-sm font-bold transition-all duration-150 whitespace-nowrap relative",
                  isActive
                    ? "text-blue-400 bg-white/[0.08]"
                    : "text-slate-200 hover:text-white hover:bg-white/[0.06]"
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-blue-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons (Desktop xl+) */}
        <div className="hidden xl:flex items-center space-x-3 shrink-0">
          {/* Emergency 7/24 Claims Button */}
          <button
            type="button"
            onClick={() => setEmergencyModalOpen(true)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-red-600/20 border border-red-500/40 hover:bg-red-600/30 text-red-300 hover:text-white text-xs font-black transition-all hover:scale-105 active:scale-95 whitespace-nowrap shadow-sm shadow-red-500/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span>7/24 Hasar & Çekici</span>
          </button>

          {/* Quick Quote Button */}
          <Link
            href="/teklif-al"
            className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs xl:text-sm shadow-lg shadow-blue-600/30 transition-all hover:shadow-blue-500/40 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Teklif Al</span>
          </Link>
        </div>

        {/* Tablet & Mobile Right Actions (Below 1280px / xl) */}
        <div className="flex xl:hidden items-center space-x-2">
          {/* Mobile Emergency Button */}
          <button
            type="button"
            onClick={() => setEmergencyModalOpen(true)}
            className="px-2.5 py-2 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-black flex items-center space-x-1"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span>7/24 Hasar</span>
          </button>

          {/* Mobile Quote Button */}
          <Link
            href="/teklif-al"
            className="px-3 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center space-x-1 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Teklif</span>
          </Link>

          {/* Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/[0.1] transition-colors"
            aria-label="Menüyü Aç/Kapat"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* ── Mobile & Tablet Drawer ── */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#070f1c] border-t border-slate-800 px-4 py-5 space-y-4 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {navItems.map((item) => {
              if (item.isDropdown) {
                return (
                  <Link
                    key="mobile-products"
                    href="/sigorta"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-bold text-slate-200 hover:bg-white/[0.08]"
                  >
                    {item.label} (Tüm 8 Branş)
                  </Link>
                );
              }
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-xl text-sm font-bold transition-colors",
                    isActive ? "text-blue-400 bg-white/[0.08]" : "text-slate-200 hover:bg-white/[0.06]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setEmergencyModalOpen(true);
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-red-600/20 border border-red-500/40 text-red-300 font-black text-sm"
            >
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span>7/24 Acil Hasar & Çekici Masası</span>
            </button>

            <a
              href={`tel:${phoneRaw}`}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.08] text-white font-bold text-sm"
            >
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Müşteri Danışmanı: {phone}</span>
            </a>

            <Link
              href="/teklif-al"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-sm shadow-lg shadow-blue-600/30"
            >
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Hemen Online Teklif Al</span>
            </Link>
          </div>
        </div>
      )}

      {/* Emergency Claims Modal */}
      <EmergencyClaimsModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
      />
    </header>
  );
}
