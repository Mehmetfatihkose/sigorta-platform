import { z } from "zod";

const phoneRegex = /^(05|5|\+905)[0-9]{9}$|^(\+90|0)?[0-9]{10}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(3, "Ad Soyad en az 3 karakter olmalıdır.")
    .max(100, "Ad Soyad çok uzun."),
  phone: z
    .string()
    .min(10, "Telefon numarası eksik.")
    .regex(phoneRegex, "Geçerli bir telefon numarası giriniz (örn: 0532 123 45 67)."),
  email: z.string().email("Geçerli bir e-posta adresi giriniz."),
  subject: z.string().min(2, "Lütfen bir konu seçiniz veya yazınız."),
  message: z
    .string()
    .min(10, "Mesajınız en az 10 karakter olmalıdır.")
    .max(2000, "Mesajınız çok uzun."),
  kvkkConsent: z.boolean().refine((val) => val === true, {
    message: "KVKK Aydınlatma Metnini onaylamanız gerekmektedir.",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
