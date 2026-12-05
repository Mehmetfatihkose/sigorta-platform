"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactFormSchema,
  ContactFormValues,
} from "@/lib/validations/contact.schema";
import { contactService } from "@/services/contact.service";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Send, Loader2 } from "lucide-react";

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      subject: "Poliçe ve Teklif Danışmanlığı",
      message: "",
      kvkkConsent: true,
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const res = await contactService.sendContactMessage(data);
      if (res.success) {
        setIsSuccess(true);
        setTicketId(res.ticketId);
        reset();
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in fade-in">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">Mesajınız Alındı</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Mesajınız müşteri temsilcimize iletilmiştir. Takip Referansınız:{" "}
          <strong className="font-mono text-emerald-800">{ticketId}</strong>
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsSuccess(false)}
          className="text-xs font-bold"
        >
          Yeni Mesaj Gönder
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="c-fullName" required>
            Ad Soyad
          </Label>
          <Input
            id="c-fullName"
            placeholder="Adınız ve Soyadınız"
            {...register("fullName")}
            error={!!errors.fullName}
          />
          {errors.fullName && (
            <p className="text-xs text-red-600 font-medium">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="c-phone" required>
            Telefon Numarası
          </Label>
          <Input
            id="c-phone"
            type="tel"
            placeholder="0532 123 45 67"
            {...register("phone")}
            error={!!errors.phone}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 font-medium">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="c-email" required>
            E-Posta Adresi
          </Label>
          <Input
            id="c-email"
            type="email"
            placeholder="ornek@domain.com"
            {...register("email")}
            error={!!errors.email}
          />
          {errors.email && (
            <p className="text-xs text-red-600 font-medium">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="c-subject" required>
            Konu
          </Label>
          <select
            id="c-subject"
            {...register("subject")}
            className="flex h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 shadow-sm"
          >
            <option value="Poliçe ve Teklif Danışmanlığı">Poliçe ve Teklif Danışmanlığı</option>
            <option value="Hasar İhbarı ve Dosya Takibi">Hasar İhbarı ve Dosya Takibi</option>
            <option value="Mevcut Poliçe Yenileme / Zeyil">Mevcut Poliçe Yenileme / Zeyil</option>
            <option value="Kurumsal Filo & İşyeri Teklifi">Kurumsal Filo & İşyeri Teklifi</option>
            <option value="Diğer Sorular">Diğer Sorular</option>
          </select>
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="c-message" required>
            Mesajınız
          </Label>
          <Textarea
            id="c-message"
            placeholder="Talebinizi, poliçe numaranızı veya sormak istediklerinizi detaylıca yazınız..."
            rows={4}
            {...register("message")}
            error={!!errors.message}
          />
          {errors.message && (
            <p className="text-xs text-red-600 font-medium">{errors.message.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            {...register("kvkkConsent")}
            className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-600 leading-snug">
            KVKK Aydınlatma Metnini okudum, kişisel verilerimin iletişim amacıyla işlenmesini
            onaylıyorum. <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.kvkkConsent && (
          <p className="text-xs text-red-600 font-semibold pl-6">
            {errors.kvkkConsent.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full justify-center gap-2"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Gönderiliyor...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Mesajı Gönder</span>
          </>
        )}
      </Button>
    </form>
  );
}
