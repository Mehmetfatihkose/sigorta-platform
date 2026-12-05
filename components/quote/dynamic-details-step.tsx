"use client";

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { QuoteFormValues } from "@/lib/validations/quote.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { INSURANCE_PRODUCTS } from "@/lib/constants";
import { Info, HelpCircle } from "lucide-react";

interface DynamicDetailsStepProps {
  form: UseFormReturn<QuoteFormValues>;
  selectedProduct: string;
}

export function DynamicDetailsStep({
  form,
  selectedProduct,
}: DynamicDetailsStepProps) {
  const {
    register,
    formState: { errors },
  } = form;

  const product = INSURANCE_PRODUCTS.find(
    (p) => p.id === selectedProduct || p.slug === selectedProduct
  );
  const category = product?.category || "arac";

  return (
    <div className="space-y-6">
      <div className="text-center max-w-lg mx-auto">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
          {product?.title || "Sigorta"} Detay Bilgileri
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          En doğru fiyatlandırma için lütfen detayları belirtiniz.
        </p>
      </div>

      {/* 1. VEHICLE FIELDS (Kasko / Trafik) */}
      {(category === "arac" || selectedProduct === "kasko" || selectedProduct === "trafik-sigortasi") && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Ruhsat seri numarası, araç ruhsatınızın ön yüzünde yer alan 2 harf ve 6 rakamdan
              oluşan koddur (Örn: <strong>AS 123456</strong>).
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="vehicle.plateNumber" required>
                Araç Plakası
              </Label>
              <Input
                id="vehicle.plateNumber"
                placeholder="Örn: 34 ABC 789"
                {...register("vehicle.plateNumber")}
                error={!!errors.vehicle?.plateNumber}
              />
              {errors.vehicle?.plateNumber && (
                <p className="text-xs text-red-600 font-medium">
                  {errors.vehicle.plateNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vehicle.licenseSerial" required>
                Ruhsat Belge Seri & No
              </Label>
              <Input
                id="vehicle.licenseSerial"
                placeholder="Örn: AS 123456"
                {...register("vehicle.licenseSerial")}
                error={!!errors.vehicle?.licenseSerial}
              />
              {errors.vehicle?.licenseSerial && (
                <p className="text-xs text-red-600 font-medium">
                  {errors.vehicle.licenseSerial.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vehicle.brand">
                Araç Marka & Model (Opsiyonel)
              </Label>
              <Input
                id="vehicle.brand"
                placeholder="Örn: Volkswagen Golf"
                {...register("vehicle.brand")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vehicle.modelYear">
                Model Yılı (Opsiyonel)
              </Label>
              <Input
                id="vehicle.modelYear"
                type="number"
                placeholder="2023"
                {...register("vehicle.modelYear")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vehicle.usageType">Kullanım Tarzı</Label>
              <select
                id="vehicle.usageType"
                {...register("vehicle.usageType")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="bireysel">Bireysel / Hususi</option>
                <option value="ticari">Ticari / Şirket Aracı</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vehicle.hasDamageDiscount">Hasarsızlık Durumu</Label>
              <select
                id="vehicle.hasDamageDiscount"
                {...register("vehicle.hasDamageDiscount")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="bilmiyorum">Sistemden Sorgulansın (Önerilen)</option>
                <option value="hasarsiz">Hasarsızlığım Var (İndirimli)</option>
                <option value="yeni">İlk Defa Araç Alıyorum</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 2. PROPERTY / DASK FIELDS */}
      {(category === "konut" || selectedProduct === "konut-sigortasi" || selectedProduct === "dask") && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              10 haneli <strong>UAVT Adres Kodunuz</strong> varsa yazınız. Bilmiyorsanız açık adres
              yazmanız yeterlidir, danışmanlarımız UAVT kodunu anında tespit edecektir.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="property.uavtCode">
                10 Haneli UAVT Adres Kodu (Varsa)
              </Label>
              <Input
                id="property.uavtCode"
                placeholder="Örn: 1234567890"
                maxLength={10}
                {...register("property.uavtCode")}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="property.addressText">
                Konut Açık Adresi (Mahalle, Cadde, No, Daire)
              </Label>
              <Input
                id="property.addressText"
                placeholder="Örn: Nispetiye Mah. Aytar Cad. No: 12 Daire: 4"
                {...register("property.addressText")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="property.grossSquareMeters">
                Brüt Alan (Metrekare)
              </Label>
              <Input
                id="property.grossSquareMeters"
                type="number"
                placeholder="Örn: 120"
                {...register("property.grossSquareMeters")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="property.buildingYear">Bina İnşa Yılı</Label>
              <select
                id="property.buildingYear"
                {...register("property.buildingYear")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="2020_sonrasi">2020 ve Sonrası (Yeni Bina)</option>
                <option value="2007_2019">2007 - 2019 Arası</option>
                <option value="2000_2006">2000 - 2006 Arası</option>
                <option value="2000_oncesi">2000 Öncesi</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="property.occupancyType">Kullanım Durumu</Label>
              <select
                id="property.occupancyType"
                {...register("property.occupancyType")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="ev_sahibi">Ev Sahibi / Mülk Sahibi</option>
                <option value="kiraci">Kiracı (Sadece Eşya Güvencesi)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="property.buildingType">Bina Tipi</Label>
              <select
                id="property.buildingType"
                {...register("property.buildingType")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="apartman">Apartman Dairesi</option>
                <option value="site">Site İçi Konut</option>
                <option value="mustakil">Müstakil Ev / Villa</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 3. HEALTH FIELDS */}
      {(category === "saglik" || selectedProduct === "tamamlayici-saglik" || selectedProduct === "ozel-saglik" || selectedProduct === "ferdi-kaza") && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="health.insuredPersons">Sigortalanacak Kişi</Label>
              <select
                id="health.insuredPersons"
                {...register("health.insuredPersons")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="kendim">Sadece Kendim</option>
                <option value="esim">Kendim + Eşim</option>
                <option value="cocuklarim">Kendim + Çocuklarım</option>
                <option value="aile">Tüm Ailem (Aile İndirimli)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="health.birthYear" required>
                Sigortalının Doğum Yılı
              </Label>
              <Input
                id="health.birthYear"
                type="number"
                placeholder="Örn: 1988"
                {...register("health.birthYear")}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="health.coverageType">Teminat Tercihi</Label>
              <select
                id="health.coverageType"
                {...register("health.coverageType")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="yatarak_ayakta">
                  Yatarak + Ayakta Tedavi (Muayene, Tahlil, Ameliyat - En Popüler)
                </option>
                <option value="yatarak">
                  Sadece Yatarak Tedavi (Ameliyat, Yoğun Bakım, Yatan Hasta)
                </option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 4. BUSINESS FIELDS */}
      {(category === "isyeri" || selectedProduct === "isyeri-sigortasi") && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="business.businessActivity" required>
                İşletme Faaliyet Konusu
              </Label>
              <Input
                id="business.businessActivity"
                placeholder="Örn: Kafe & Restoran / E-Ticaret Deposu / Tekstil Atölyesi"
                {...register("business.businessActivity")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="business.employeeCount">Çalışan Sayısı Aralığı</Label>
              <select
                id="business.employeeCount"
                {...register("business.employeeCount")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="1_5">1 - 5 Çalışan</option>
                <option value="6_20">6 - 20 Çalışan</option>
                <option value="21_50">21 - 50 Çalışan</option>
                <option value="50_uzeri">50+ Çalışan</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="business.buildingOwnerOrTenant">İşyeri Mülk Durumu</Label>
              <select
                id="business.buildingOwnerOrTenant"
                {...register("business.buildingOwnerOrTenant")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="kiraci">Kiracı</option>
                <option value="malik">Mülk Sahibi</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 5. TRAVEL FIELDS */}
      {(category === "seyahat" || selectedProduct === "seyahat-saglik") && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="travel.destination">Gidilecek Bölge / Ülke</Label>
              <select
                id="travel.destination"
                {...register("travel.destination")}
                className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
              >
                <option value="schengen">Tüm Schengen / Avrupa Ülkeleri (Vize Uyumlu)</option>
                <option value="dunya_geneli">Tüm Dünya (ABD ve Kanada Hariç)</option>
                <option value="abd_kanada">ABD ve Kanada Dahil Tüm Dünya</option>
                <option value="yurtici">Yurt İçi Seyahat</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="travel.travelStartDate">Seyahat Başlangıç Tarihi</Label>
              <Input
                id="travel.travelStartDate"
                type="date"
                {...register("travel.travelStartDate")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="travel.travelEndDate">Seyahat Bitiş Tarihi</Label>
              <Input
                id="travel.travelEndDate"
                type="date"
                {...register("travel.travelEndDate")}
              />
            </div>
          </div>
        </div>
      )}

      {/* Additional Notes Field for All */}
      <div className="space-y-1.5 pt-2">
        <Label htmlFor="additionalNotes">
          Ek Talepleriniz veya Özel Notunuz (Opsiyonel)
        </Label>
        <Textarea
          id="additionalNotes"
          placeholder="İkame araç talebi, özel servis tercihi, ekstra teminat istekleriniz vb."
          {...register("additionalNotes")}
          rows={3}
        />
      </div>
    </div>
  );
}
