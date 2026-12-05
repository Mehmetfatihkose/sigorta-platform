"use client";

import React, { useMemo } from "react";
import { UseFormReturn } from "react-hook-form";
import { QuoteFormValues } from "@/lib/validations/quote.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";
import { TURKEY_PROVINCES, getDistrictsForProvince } from "@/lib/turkey-data";

interface PersonalInfoStepProps {
  form: UseFormReturn<QuoteFormValues>;
}

export function PersonalInfoStep({ form }: PersonalInfoStepProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const selectedCity = watch("personal.city");

  const availableDistricts = useMemo(() => {
    return getDistrictsForProvince(selectedCity);
  }, [selectedCity]);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCity = e.target.value;
    setValue("personal.city", newCity, { shouldValidate: true });
    setValue("personal.district", "", { shouldValidate: false });
  };

  return (
    <div className="space-y-6">
      <div className="text-center max-w-lg mx-auto">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
          Kişisel & İletişim Bilgileriniz
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Sigorta şirketlerinden size özel indirim ve fiyat sorgulaması için gereklidir.
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-center gap-3 text-xs text-blue-900">
        <Lock className="w-5 h-5 text-blue-600 shrink-0" />
        <p>
          Bilgileriniz 256-bit SSL ile şifrelenir ve 6698 sayılı KVKK uyarınca sadece sigorta
          sorgulaması amacıyla kullanılır.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <Label htmlFor="personal.fullName" required>
            Ad Soyad
          </Label>
          <Input
            id="personal.fullName"
            placeholder="Örn: Ahmet Yılmaz"
            {...register("personal.fullName")}
            error={!!errors.personal?.fullName}
          />
          {errors.personal?.fullName && (
            <p className="text-xs text-red-600 font-medium">
              {errors.personal.fullName.message}
            </p>
          )}
        </div>

        {/* TCKN / VKN */}
        <div className="space-y-1.5">
          <Label htmlFor="personal.tcOrVkn" required>
            T.C. Kimlik No / Vergi No
          </Label>
          <Input
            id="personal.tcOrVkn"
            placeholder="11 haneli TCKN veya 10 haneli VKN"
            maxLength={11}
            {...register("personal.tcOrVkn")}
            error={!!errors.personal?.tcOrVkn}
          />
          {errors.personal?.tcOrVkn && (
            <p className="text-xs text-red-600 font-medium">
              {errors.personal.tcOrVkn.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <Label htmlFor="personal.phone" required>
            Cep Telefonu
          </Label>
          <Input
            id="personal.phone"
            type="tel"
            placeholder="0532 123 45 67"
            {...register("personal.phone")}
            error={!!errors.personal?.phone}
          />
          {errors.personal?.phone && (
            <p className="text-xs text-red-600 font-medium">
              {errors.personal.phone.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="personal.email">
            E-Posta Adresi <span className="text-slate-400 font-normal text-xs">(Opsiyonel)</span>
          </Label>
          <Input
            id="personal.email"
            type="email"
            placeholder="ornek@domain.com (isteğe bağlı)"
            {...register("personal.email")}
            error={!!errors.personal?.email}
          />
          {errors.personal?.email && (
            <p className="text-xs text-red-600 font-medium">
              {errors.personal.email.message}
            </p>
          )}
        </div>

        {/* City (81 Provinces) */}
        <div className="space-y-1.5">
          <Label htmlFor="personal.city" required>
            İl (81 İl)
          </Label>
          <select
            id="personal.city"
            {...register("personal.city")}
            onChange={handleCityChange}
            className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
          >
            <option value="">İl Seçiniz ({TURKEY_PROVINCES.length} İl)</option>
            {TURKEY_PROVINCES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.personal?.city && (
            <p className="text-xs text-red-600 font-medium">
              {errors.personal.city.message}
            </p>
          )}
        </div>

        {/* District (Dynamic Districts for selected Province) */}
        <div className="space-y-1.5">
          <Label htmlFor="personal.district" required>
            İlçe
          </Label>
          <select
            id="personal.district"
            disabled={!selectedCity || availableDistricts.length === 0}
            {...register("personal.district")}
            className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
          >
            <option value="">
              {!selectedCity
                ? "Önce İl Seçiniz"
                : availableDistricts.length > 0
                ? "İlçe Seçiniz"
                : "İlçe Bulunamadı"}
            </option>
            {availableDistricts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
          {errors.personal?.district && (
            <p className="text-xs text-red-600 font-medium">
              {errors.personal.district.message}
            </p>
          )}
        </div>
      </div>

      {/* KVKK & Consents */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            {...register("personal.kvkkConsent")}
            className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-600 leading-snug">
            <strong className="text-slate-800">KVKK Aydınlatma Metnini</strong> okudum, kişisel
            verilerimin sigorta teklifi hazırlanması amacıyla işlenmesini ve yetkili sigorta
            şirketlerine aktarılmasını onaylıyorum. <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.personal?.kvkkConsent && (
          <p className="text-xs text-red-600 font-semibold pl-6">
            {errors.personal.kvkkConsent.message}
          </p>
        )}

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            {...register("personal.contactConsent")}
            className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-500 leading-snug">
            Teklif sonuçlarımın tarafıma SMS ve WhatsApp yoluyla iletilmesini kabul ediyorum.
          </span>
        </label>
      </div>
    </div>
  );
}
