"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Car,
  ShieldAlert,
  HeartPulse,
  Home,
  Building2,
  Briefcase,
  Plane,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const quickProducts = [
  { id: "kasko", label: "Kasko", icon: Car },
  { id: "trafik-sigortasi", label: "Trafik", icon: ShieldAlert },
  { id: "tamamlayici-saglik", label: "Sağlık", icon: HeartPulse },
  { id: "konut-sigortasi", label: "Konut", icon: Home },
  { id: "dask", label: "DASK", icon: Building2 },
  { id: "isyeri-sigortasi", label: "İşyeri", icon: Briefcase },
  { id: "seyahat-saglik", label: "Seyahat", icon: Plane },
];

export function QuickQuoteWidget() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState("kasko");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [licenseSerial, setLicenseSerial] = useState("");
  const [extraField, setExtraField] = useState("");
  const [error, setError] = useState("");

  const isVehicle = selectedProduct === "kasko" || selectedProduct === "trafik-sigortasi";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim()) {
      setError("Lütfen ad, soyad ve telefon numaranızı giriniz.");
      return;
    }

    if (isVehicle && !plateNumber.trim()) {
      setError("Lütfen araç plakanızı giriniz.");
      return;
    }

    setError("");

    // Build URL query params to prefill multi-step wizard
    const params = new URLSearchParams({
      product: selectedProduct,
      name: fullName.trim(),
      phone: phone.trim(),
    });

    if (isVehicle) {
      if (plateNumber.trim()) {
        params.set("plate", plateNumber.trim().toUpperCase());
      }
      if (licenseSerial.trim()) {
        params.set("serial", licenseSerial.trim().toUpperCase());
        params.set("licenseSerial", licenseSerial.trim().toUpperCase());
      }
    } else if (extraField.trim()) {
      if (selectedProduct === "konut-sigortasi" || selectedProduct === "dask") {
        params.set("uavt", extraField.trim());
      } else if (selectedProduct === "tamamlayici-saglik") {
        params.set("birthYear", extraField.trim());
      }
    }

    router.push(`/teklif-al?${params.toString()}`);
  };

  const getDynamicPlaceholder = () => {
    switch (selectedProduct) {
      case "konut-sigortasi":
      case "dask":
        return { label: "UAVT Adres Kodu / İlçe", placeholder: "Örn: 1234567890 veya Beşiktaş" };
      case "tamamlayici-saglik":
        return { label: "Doğum Yılı (Opsiyonel)", placeholder: "Örn: 1990" };
      case "isyeri-sigortasi":
        return { label: "Faaliyet Konusu (Opsiyonel)", placeholder: "Örn: Restoran, Tekstil" };
      case "seyahat-saglik":
        return { label: "Gidilecek Bölge", placeholder: "Örn: Schengen / Avrupa" };
      default:
        return { label: "Ek Bilgi (Opsiyonel)", placeholder: "Detay belirtiniz" };
    }
  };

  const dynamicInfo = getDynamicPlaceholder();

  return (
    <div className="bg-white text-slate-900 rounded-3xl p-5 sm:p-7 shadow-2xl border border-slate-200/90 relative">
      {/* Top Header Badge */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Hızlı Teklif Alın
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            6 şirketin en iyi teklifleri 15 dakikada cebinizde
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
          <Clock className="w-3.5 h-3.5" />
          <span>&lt; 15 Dk.</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
        {/* Product Selection Tabs */}
        <div>
          <Label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2 block">
            1. Sigorta Türünü Seçin
          </Label>
          <div className="grid grid-cols-4 sm:grid-cols-4 gap-1.5">
            {quickProducts.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedProduct === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProduct(p.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 rounded-xl border text-[11px] font-bold transition-all",
                    isSelected
                      ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25 scale-[1.02]"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                  )}
                >
                  <Icon className={cn("w-3.5 h-3.5 mb-0.5", isSelected ? "text-white" : "text-blue-600")} />
                  <span className="truncate w-full text-center">{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vehicle Fields (Araç Plakası + Ruhsat Seri No) */}
        {isVehicle ? (
          <div className="space-y-2.5 pt-0.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <Label htmlFor="q-plate" className="text-xs font-bold text-slate-700" required>
                  Araç Plakası
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="q-plate"
                    placeholder="34 ABC 789"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    className="h-10 text-xs font-bold uppercase tracking-wider pl-3 bg-slate-50/70 border-slate-300 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="q-serial" className="text-xs font-bold text-slate-700">
                  Ruhsat Belge Seri & No
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="q-serial"
                    placeholder="Örn: AS 123456"
                    value={licenseSerial}
                    onChange={(e) => setLicenseSerial(e.target.value.toUpperCase())}
                    className="h-10 text-xs font-semibold uppercase tracking-wider pl-3 bg-slate-50/70 border-slate-300 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50/80 border border-blue-100/80 text-[11px] text-blue-800">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Ruhsat Seri No: Ruhsatınızın ön yüzündeki 2 harf ve 6 rakamdır.</span>
            </div>
          </div>
        ) : (
          /* Dynamic Context Field for Other Categories */
          <div>
            <Label htmlFor="q-extra" className="text-xs font-bold text-slate-700">
              {dynamicInfo.label}
            </Label>
            <Input
              id="q-extra"
              placeholder={dynamicInfo.placeholder}
              value={extraField}
              onChange={(e) => setExtraField(e.target.value)}
              className="mt-1 h-10 text-xs bg-slate-50/70 border-slate-300 focus:bg-white"
            />
          </div>
        )}

        {/* User Contact Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
          <div>
            <Label htmlFor="q-fullname" className="text-xs font-bold text-slate-700" required>
              Ad Soyad
            </Label>
            <Input
              id="q-fullname"
              placeholder="Adınız ve Soyadınız"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 h-10 text-xs bg-slate-50/70 border-slate-300 focus:bg-white"
              required
            />
          </div>

          <div>
            <Label htmlFor="q-phone" className="text-xs font-bold text-slate-700" required>
              Telefon Numarası
            </Label>
            <Input
              id="q-phone"
              type="tel"
              placeholder="0532 000 00 00"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 h-10 text-xs bg-slate-50/70 border-slate-300 focus:bg-white"
              required
            />
          </div>
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center gap-2 h-11 shadow-lg shadow-blue-600/25 mt-1 text-xs font-bold uppercase tracking-wider"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Fiyatları Karşılaştır & Teklif Al</span>
          <ArrowRight className="w-4 h-4" />
        </Button>

        {/* Trust Note */}
        <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500 pt-1.5 border-t border-slate-100">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Ücretsiz & Hızlı
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
            6 Sigorta Şirketi
          </span>
        </div>
      </form>
    </div>
  );
}
