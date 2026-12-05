export type InsuranceCategory =
  | "arac"
  | "konut"
  | "saglik"
  | "isyeri"
  | "seyahat"
  | "sorumluluk"
  | "nakliyat"
  | "diger";

export interface InsuranceCoverageItem {
  title: string;
  description: string;
  included: boolean;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface InsuranceProduct {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: InsuranceCategory;
  categoryName: string;
  icon: string;
  image?: string;
  popular?: boolean;
  mandatory?: boolean;
  coverages: InsuranceCoverageItem[];
  benefits: string[];
  requiredDocs: string[];
  faqs: ProductFaq[];
  startingPriceEstimate?: string;
  suitableFor: string;
}

export interface InsuranceCompany {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  description: string;
  rating: number;
  reviewCount: number;
  establishedYear: number;
  strengths: string[];
  supportedProducts: string[];
  activeContract: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  location: string;
  rating: number;
  insuranceType: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "genel" | "teklif" | "police" | "hasar" | "odeme";
  popular?: boolean;
}

export interface StatItem {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  description: string;
}

// Quote Form Types
export interface PersonalInfo {
  fullName: string;
  tcOrVkn: string;
  phone: string;
  email?: string;
  city: string;
  district: string;
  kvkkConsent: boolean;
  contactConsent?: boolean;
}

export interface VehicleDetails {
  plateNumber: string;
  licenseSerial: string;
  brand?: string;
  modelYear?: number;
  hasDamageDiscount?: string;
  usageType?: "bireysel" | "ticari";
}

export interface PropertyDetails {
  uavtCode?: string;
  addressText?: string;
  buildingYear?: string;
  floor?: string;
  grossSquareMeters?: number;
  buildingType?: "apartman" | "mustakil" | "site";
  occupancyType?: "ev_sahibi" | "kiraci";
}

export interface HealthDetails {
  insuredPersons: "kendim" | "esim" | "cocuklarim" | "aile";
  birthYear: number;
  coverageType: "yatarak" | "yatarak_ayakta";
  chronicDiseases?: boolean;
}

export interface BusinessDetails {
  businessActivity: string;
  employeeCount: string;
  inventoryValueEstimate?: string;
  fixtureValueEstimate?: string;
  buildingOwnerOrTenant: "malik" | "kiraci";
}

export interface TravelDetails {
  destination: "schengen" | "dunya_geneli" | "abd_kanada" | "yurtici";
  travelStartDate: string;
  travelEndDate: string;
  numberOfTravelers: number;
}

export interface QuoteFormData {
  selectedProduct: string;
  personal: PersonalInfo;
  vehicle?: VehicleDetails;
  property?: PropertyDetails;
  health?: HealthDetails;
  business?: BusinessDetails;
  travel?: TravelDetails;
  additionalNotes?: string;
}

export interface QuoteSubmissionResult {
  success: boolean;
  referenceNumber: string;
  productTitle: string;
  createdAt: string;
  estimatedCallbackMinutes: number;
  customerName: string;
  phone: string;
  email?: string;
  status: "received" | "analyzing" | "contacted" | "completed";
  comparedCompanyCount: number;
  quoteRecord?: QuoteRecord;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  kvkkConsent: boolean;
}

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
  ticketId: string;
}

export type QuoteStatus =
  | "new"
  | "reviewing"
  | "contacted"
  | "quoted"
  | "completed"
  | "cancelled";

export interface QuoteRecord {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: QuoteStatus;
  productKey: string;
  productTitle: string;
  personal: PersonalInfo;
  vehicle?: VehicleDetails;
  property?: PropertyDetails;
  health?: HealthDetails;
  business?: BusinessDetails;
  travel?: TravelDetails;
  additionalNotes?: string;
  adminNotes?: string;
  whatsappSent?: boolean;
  whatsappSentAt?: string;
}

export interface WhatsAppConfig {
  enabled: boolean;
  ownerPhone: string;
  provider: "ultramsg" | "greenapi" | "meta" | "webhook" | "manual";
  instanceId?: string;
  apiToken?: string;
  customWebhookUrl?: string;
  notifyOnNewQuote: boolean;
  autoSendTemplate: boolean;
}

export interface CityData {
  plateNumber: string;
  slug: string;
  name: string;
  region: "Marmara" | "İç Anadolu" | "Ege" | "Akdeniz" | "Karadeniz" | "Güneydoğu Anadolu" | "Doğu Anadolu";
  earthquakeZone: "1. Derece (Yüksek Risk)" | "2. Derece" | "3. Derece" | "4. Derece" | "5. Derece (Düşük Risk)";
  trafficDensity: "Çok Yüksek" | "Yüksek" | "Orta" | "Düşük";
  popularProducts: string[];
  keyAdvice: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  content: string;
  category: string;
  author: {
    name: string;
    role: string;
    credentials: string;
  };
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  image: string;
  tags: string[];
  relatedProducts: string[];
}
