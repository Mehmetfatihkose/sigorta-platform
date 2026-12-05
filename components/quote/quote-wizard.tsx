"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  quoteFormSchema,
  QuoteFormValues,
} from "@/lib/validations/quote.schema";
import { quoteService } from "@/services/quote.service";
import { QuoteSubmissionResult } from "@/types";
import { ProductSelectorStep } from "./product-selector-step";
import { PersonalInfoStep } from "./personal-info-step";
import { DynamicDetailsStep } from "./dynamic-details-step";
import { QuoteSuccessStep } from "./quote-success-step";
import { Button } from "@/components/ui/button";
import {
  Shield,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check,
  Loader2,
  Building2,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { step: 1, title: "Ürün Seçimi", desc: "Sigorta Türü" },
  { step: 2, title: "Kişisel Bilgiler", desc: "İletişim & Kimlik" },
  { step: 3, title: "Detay Bilgiler", desc: "Araç/Konut/Sağlık" },
  { step: 4, title: "Teklif Özeti", desc: "Sonuç & Takip" },
];

export function QuoteWizard() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<QuoteSubmissionResult | null>(null);

  const initialProduct = searchParams.get("product") || "kasko";
  const initialName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : "";
  const initialPhone = searchParams.get("phone") ? decodeURIComponent(searchParams.get("phone")!) : "";
  const initialPlate = searchParams.get("plate") ? decodeURIComponent(searchParams.get("plate")!) : "";
  const initialSerial = searchParams.get("serial")
    ? decodeURIComponent(searchParams.get("serial")!)
    : searchParams.get("licenseSerial")
    ? decodeURIComponent(searchParams.get("licenseSerial")!)
    : "";
  const initialUavt = searchParams.get("uavt") ? decodeURIComponent(searchParams.get("uavt")!) : "";
  const initialBirthYear = searchParams.get("birthYear") ? parseInt(searchParams.get("birthYear")!) : undefined;

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      selectedProduct: initialProduct,
      personal: {
        fullName: initialName,
        tcOrVkn: "",
        phone: initialPhone,
        email: "",
        city: "",
        district: "",
        kvkkConsent: true,
        contactConsent: true,
      },
      vehicle: {
        plateNumber: initialPlate,
        licenseSerial: initialSerial,
        brand: "",
        modelYear: 2023,
        usageType: "bireysel",
        hasDamageDiscount: "bilmiyorum",
      },
      property: {
        uavtCode: initialUavt,
        addressText: "",
        buildingYear: "2020_sonrasi",
        grossSquareMeters: 120,
        buildingType: "apartman",
        occupancyType: "ev_sahibi",
      },
      health: {
        insuredPersons: "kendim",
        birthYear: initialBirthYear || 1990,
        coverageType: "yatarak_ayakta",
        chronicDiseases: false,
      },
      business: {
        businessActivity: "",
        employeeCount: "1_5",
        buildingOwnerOrTenant: "kiraci",
      },
      travel: {
        destination: "schengen",
        travelStartDate: new Date().toISOString().split("T")[0],
        travelEndDate: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
        numberOfTravelers: 1,
      },
      additionalNotes: "",
    },
    mode: "onTouched",
  });

  // If query params are provided, advance to Step 2 if product was supplied
  useEffect(() => {
    if (searchParams.get("name") && searchParams.get("phone")) {
      setCurrentStep(2);
    }
  }, [searchParams]);

  const selectedProduct = form.watch("selectedProduct");

  const handleNextStep = async () => {
    if (currentStep === 1) {
      if (!selectedProduct) {
        form.setError("selectedProduct", { message: "Lütfen bir ürün seçiniz." });
        return;
      }
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (currentStep === 2) {
      const isPersonalValid = await form.trigger([
        "personal.fullName",
        "personal.tcOrVkn",
        "personal.phone",
        "personal.email",
        "personal.city",
        "personal.district",
        "personal.kvkkConsent",
      ]);

      if (!isPersonalValid) return;

      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (currentStep === 3) {
      let isDetailsValid = true;

      if (selectedProduct === "kasko" || selectedProduct === "trafik-sigortasi") {
        isDetailsValid = await form.trigger([
          "vehicle.plateNumber",
          "vehicle.licenseSerial",
        ]);
      }

      if (!isDetailsValid) return;

      // Submit form to API
      await onSubmitForm();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 150, behavior: "smooth" });
    }
  };

  const onSubmitForm = async () => {
    setIsSubmitting(true);
    const data = form.getValues();
    try {
      await new Promise((resolve) => setTimeout(resolve, 1800));
      const result = await quoteService.submitQuote(data);
      setSubmissionResult(result);
      setCurrentStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Submission failed", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    form.reset();
    setSubmissionResult(null);
    setCurrentStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Wizard Progress Bar */}
      <div className="mb-8">
        <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
          {STEPS.map((s) => {
            const isCompleted = currentStep > s.step;
            const isCurrent = currentStep === s.step;

            return (
              <div
                key={s.step}
                className={cn(
                  "flex flex-col items-center text-center p-3 rounded-2xl border transition-all duration-300",
                  isCurrent
                    ? "bg-blue-50 border-blue-600 shadow-md ring-2 ring-blue-600/20"
                    : isCompleted
                    ? "bg-emerald-50/70 border-emerald-300 text-emerald-900"
                    : "bg-white border-slate-200 text-slate-400 opacity-70"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-colors",
                    isCompleted
                      ? "bg-emerald-600 text-white"
                      : isCurrent
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : s.step}
                </div>

                <span
                  className={cn(
                    "text-xs font-bold leading-none hidden sm:block",
                    isCurrent
                      ? "text-blue-900"
                      : isCompleted
                      ? "text-emerald-900"
                      : "text-slate-600"
                  )}
                >
                  {s.title}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 hidden md:block">
                  {s.desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Form Box */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-premium p-6 sm:p-10 relative">
        {/* Loading Overlay */}
        {isSubmitting && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-md rounded-3xl z-30 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              6 Sigorta Şirketinden Teklifler Taranıyor...
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mt-1">
              Quick, Hepiyi, Referans, Koru, Mapfre ve Doğa Sigorta fiyat havuzu taranıyor.
            </p>
            <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-4">
              <div className="h-full bg-blue-600 animate-pulse rounded-full w-3/4" />
            </div>
          </div>
        )}

        {/* Step Contents */}
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <ProductSelectorStep
                selectedProduct={selectedProduct}
                onSelect={(id) => form.setValue("selectedProduct", id)}
              />
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <PersonalInfoStep form={form} />
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <DynamicDetailsStep
                form={form}
                selectedProduct={selectedProduct}
              />
            </motion.div>
          )}

          {currentStep === 4 && submissionResult && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <QuoteSuccessStep
                result={submissionResult}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons (Steps 1 to 3) */}
        {currentStep < 4 && (
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
            {currentStep > 1 ? (
              <Button
                type="button"
                onClick={handlePrevStep}
                variant="outline"
                className="gap-2 text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Önceki Adım</span>
              </Button>
            ) : (
              <div />
            )}

            <Button
              type="button"
              onClick={() => { handleNextStep().catch(console.error); }}
              variant="primary"
              size="lg"
              className="gap-2 font-bold shadow-md shadow-blue-600/20"
              disabled={isSubmitting}
            >
              <span>{currentStep === 3 ? "Teklif Talebini Oluştur" : "Devam Et"}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
