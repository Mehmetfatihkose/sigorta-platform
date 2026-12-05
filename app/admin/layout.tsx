"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Shield,
  HelpCircle,
  Phone,
  Menu,
  X,
  LogOut,
  Settings,
  Star,
  FileText,
  ChevronRight,
  Inbox,
  MessageCircle,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/teklifler", label: "Gelen Teklifler", icon: Inbox, hasBadge: true },
  { href: "/admin/whatsapp", label: "WhatsApp Ayarları", icon: MessageCircle },
  { href: "/admin/genel", label: "Genel & Hero", icon: Settings },
  { href: "/admin/menu", label: "Menü Yönetimi", icon: Menu },
  { href: "/admin/hakkimizda", label: "Hakkımızda", icon: Building2 },
  { href: "/admin/urunler", label: "Sigorta Ürünleri", icon: Shield },
  { href: "/admin/sirketler", label: "Sigorta Şirketleri", icon: Building2 },
  { href: "/admin/yorumlar", label: "Müşteri Yorumları", icon: Star },
  { href: "/admin/faq", label: "SSS (FAQ)", icon: HelpCircle },
  { href: "/admin/iletisim", label: "İletişim Bilgileri", icon: Phone },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout, agency } = useAdminStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated && pathname !== "/admin") {
      router.replace("/admin");
    }
  }, [mounted, isAuthenticated, pathname, router]);

  if (!mounted) return null;

  if (!isAuthenticated && pathname !== "/admin") return null;

  if (pathname === "/admin") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-sm font-black text-white tracking-tight">
              {agency.shortName}
            </div>
            <div className="text-[10px] text-blue-400 font-semibold uppercase tracking-wider">
              Admin Paneli
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const newQuotesCount = (item as { hasBadge?: boolean }).hasBadge
              ? (useAdminStore.getState().quotes || []).filter((q) => q.status === "new").length
              : 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all",
                  active
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
                {newQuotesCount > 0 && (
                  <span className="ml-auto px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-black animate-pulse">
                    {newQuotesCount}
                  </span>
                )}
                {active && !newQuotesCount && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>Siteyi Görüntüle</span>
          </Link>
          <button
            onClick={() => { logout(); router.replace("/admin"); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-400 hover:text-white hover:bg-red-600/20 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm font-bold text-slate-900">
                {NAV.find((n) => pathname === n.href || pathname.startsWith(n.href + "/"))?.label || "Admin"}
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {agency.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
