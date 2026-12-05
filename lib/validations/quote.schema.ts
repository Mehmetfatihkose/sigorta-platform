import { z } from "zod";

// Helper regex validators
const phoneRegex = /^(05|5|\+905)[0-9]{9}$|^(\+90|0)?[0-9]{10}$/;
const tcOrVknRegex = /^[0-9]{10,11}$/;
const plateRegex = /^(0[1-9]|[1-7][0-9]|8[01])\s?[A-Z]{1,3}\s?[0-9]{2,5}$/i;

export const personalInfoSchema = z.object({
  fullName: z
    .string()
    .min(3, "Ad Soyad en az 3 karakter olmalıdır.")
    .max(100, "Ad Soyad çok uzun."),
  tcOrVkn: z
    .string()
    .min(10, "TC Kimlik No (11 hane) veya Vergi No (10 hane) giriniz.")
    .max(11, "Geçersiz kimlik / vergi numarası uzunluğu.")
    .regex(tcOrVknRegex, "Yalnızca rakamlardan oluşan geçerli TCKN veya VKN giriniz."),
  phone: z
    .string()
    .min(10, "Telefon numarası eksik.")
    .regex(phoneRegex, "Lütfen geçerli bir telefon numarası giriniz (örn: 0532 123 45 67)."),
  email: z
    .string()
    .email("Geçerli bir e-posta adresi giriniz.")
    .optional()
    .or(z.literal("")),
  city: z.string().min(2, "Lütfen il seçiniz."),
  district: z.string().min(2, "Lütfen ilçe seçiniz."),
  kvkkConsent: z.boolean().refine((val) => val === true, {
    message: "KVKK Aydınlatma Metnini onaylamanız gerekmektedir.",
  }),
  contactConsent: z.boolean().optional(),
});

export const vehicleDetailsSchema = z.object({
  plateNumber: z
    .string()
    .min(5, "Plaka en az 5 karakter olmalıdır.")
    .regex(plateRegex, "Geçerli bir Türkiye plakası giriniz (örn: 34 ABC 789)."),
  licenseSerial: z
    .string()
    .min(4, "Ruhsat belge seri no giriniz (örn: AB 123456 veya 123456).")
    .max(12, "Ruhsat seri no en fazla 12 karakter olabilir."),
  brand: z.string().optional(),
  modelYear: z.coerce.number().min(1980).max(2027).optional(),
  hasDamageDiscount: z.string().optional(),
  usageType: z.enum(["bireysel", "ticari"]).default("bireysel"),
});

export const propertyDetailsSchema = z.object({
  uavtCode: z
    .string()
    .max(10, "UAVT kodu 10 hanelidir.")
    .optional()
    .or(z.literal("")),
  addressText: z.string().min(5, "Lütfen açık adres veya mahalle/sokak bilgisi giriniz.").optional(),
  buildingYear: z.string().optional(),
  floor: z.string().optional(),
  grossSquareMeters: z.coerce.number().min(10, "Metrekare 10'dan büyük olmalıdır.").max(10000).optional(),
  buildingType: z.enum(["apartman", "mustakil", "site"]).default("apartman"),
  occupancyType: z.enum(["ev_sahibi", "kiraci"]).default("ev_sahibi"),
});

export const healthDetailsSchema = z.object({
  insuredPersons: z.enum(["kendim", "esim", "cocuklarim", "aile"]).default("kendim"),
  birthYear: z.coerce
    .number()
    .min(1940, "Geçerli bir doğum yılı giriniz.")
    .max(new Date().getFullYear(), "Doğum yılı bugünden büyük olamaz."),
  coverageType: z.enum(["yatarak", "yatarak_ayakta"]).default("yatarak_ayakta"),
  chronicDiseases: z.boolean().default(false),
});

export const businessDetailsSchema = z.object({
  businessActivity: z.string().min(3, "Lütfen faaliyet konusunu belirtiniz (örn: Tekstil, Kafe, Bilişim)."),
  employeeCount: z.string().min(1, "Çalışan sayısı aralığını seçiniz."),
  inventoryValueEstimate: z.string().optional(),
  fixtureValueEstimate: z.string().optional(),
  buildingOwnerOrTenant: z.enum(["malik", "kiraci"]).default("kiraci"),
});

export const travelDetailsSchema = z.object({
  destination: z.enum(["schengen", "dunya_geneli", "abd_kanada", "yurtici"]).default("schengen"),
  travelStartDate: z.string().min(4, "Başlangıç tarihi seçiniz."),
  travelEndDate: z.string().min(4, "Bitiş tarihi seçiniz."),
  numberOfTravelers: z.coerce.number().min(1).max(20).default(1),
});

// Full unified quote schema
export const quoteFormSchema = z.object({
  selectedProduct: z.string().min(1, "Lütfen bir sigorta türü seçiniz."),
  personal: personalInfoSchema,
  vehicle: vehicleDetailsSchema.optional(),
  property: propertyDetailsSchema.optional(),
  health: healthDetailsSchema.optional(),
  business: businessDetailsSchema.optional(),
  travel: travelDetailsSchema.optional(),
  additionalNotes: z.string().max(500).optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
