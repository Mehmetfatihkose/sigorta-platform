import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  AGENCY_INFO,
  STATS,
  INSURANCE_PRODUCTS,
  INSURANCE_COMPANIES,
  TESTIMONIALS,
  FAQS,
  NAV_LINKS,
  CASE_STUDIES,
} from "@/lib/constants";
import type {
  InsuranceProduct,
  InsuranceCompany,
  Testimonial,
  FaqItem,
  StatItem,
  QuoteRecord,
  QuoteStatus,
  WhatsAppConfig,
} from "@/types";

export interface HeroData {
  headline: string;
  headlineHighlight: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  floatingCard1Title: string;
  floatingCard1Sub: string;
  floatingCard2Title: string;
  floatingCard2Sub: string;
  floatingCard3Text: string;
  mainImage: string;
  badge1: string;
  badge2: string;
  badge3: string;
}

export interface AgencyData {
  name: string;
  shortName: string;
  brandName: string;
  slogan: string;
  phone: string;
  phoneRaw: string;
  mobile: string;
  whatsapp: string;
  whatsappNumber: string;
  email: string;
  address: string;
  licenseNo: string;
  tobbPlateNo: string;
  hazineRegistration: string;
  workingHoursWeekdays: string;
  workingHoursSaturday: string;
  workingHoursEmergency: string;
  instagram: string;
  linkedin: string;
  facebook: string;
  twitter: string;
}

export interface AboutSectionData {
  badge: string;
  title: string;
  paragraph1: string;
  paragraph2: string;
  paragraph3: string;
  image: string;
  floatingBadgeTitle: string;
  floatingBadgeSub: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  sector: string;
  title: string;
  summary: string;
  timeline: string;
  benefit: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface AdminStore {
  // Auth
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;

  // Agency Info
  agency: AgencyData;
  setAgency: (data: Partial<AgencyData>) => void;

  // Hero
  hero: HeroData;
  setHero: (data: Partial<HeroData>) => void;

  // Stats
  stats: StatItem[];
  setStats: (stats: StatItem[]) => void;
  updateStat: (index: number, stat: StatItem) => void;

  // About Section
  about: AboutSectionData;
  setAbout: (data: Partial<AboutSectionData>) => void;

  // Why Us
  whyUs: WhyUsItem[];
  setWhyUs: (items: WhyUsItem[]) => void;
  updateWhyUsItem: (index: number, item: WhyUsItem) => void;

  // Process Steps
  processSteps: ProcessStep[];
  setProcessSteps: (steps: ProcessStep[]) => void;
  updateProcessStep: (index: number, step: ProcessStep) => void;

  // Case Studies
  caseStudies: CaseStudy[];
  setCaseStudies: (items: CaseStudy[]) => void;
  updateCaseStudy: (index: number, item: CaseStudy) => void;
  addCaseStudy: (item: CaseStudy) => void;
  deleteCaseStudy: (index: number) => void;

  // Insurance Products
  products: InsuranceProduct[];
  setProducts: (products: InsuranceProduct[]) => void;
  updateProduct: (index: number, product: InsuranceProduct) => void;
  addProduct: (product: InsuranceProduct) => void;
  deleteProduct: (index: number) => void;

  // Insurance Companies
  companies: InsuranceCompany[];
  setCompanies: (companies: InsuranceCompany[]) => void;
  updateCompany: (index: number, company: InsuranceCompany) => void;
  addCompany: (company: InsuranceCompany) => void;
  deleteCompany: (index: number) => void;

  // Testimonials
  testimonials: Testimonial[];
  setTestimonials: (testimonials: Testimonial[]) => void;
  updateTestimonial: (index: number, t: Testimonial) => void;
  addTestimonial: (t: Testimonial) => void;
  deleteTestimonial: (index: number) => void;

  // FAQs
  faqs: FaqItem[];
  setFaqs: (faqs: FaqItem[]) => void;
  updateFaq: (index: number, faq: FaqItem) => void;
  addFaq: (faq: FaqItem) => void;
  deleteFaq: (index: number) => void;

  // Nav Links
  navLinks: NavItem[];
  setNavLinks: (links: NavItem[]) => void;
  updateNavLink: (index: number, link: NavItem) => void;

  // Emergency Claims Settings (7/24 Hasar Masası)
  emergencyClaims: EmergencyClaimsConfig;
  setEmergencyClaims: (config: Partial<EmergencyClaimsConfig>) => void;

  // Callback / Quick Call Settings (Sizi Arayalım)
  callbackConfig: CallbackConfig;
  setCallbackConfig: (config: Partial<CallbackConfig>) => void;

  // Official License Seals (Resmi Mühürler & Lisanslar)
  licenseSeals: LicenseSealsConfig;
  setLicenseSeals: (config: Partial<LicenseSealsConfig>) => void;

  // Quotes / Leads Management
  quotes: QuoteRecord[];
  setQuotes: (quotes: QuoteRecord[]) => void;
  addQuote: (quote: QuoteRecord) => void;
  updateQuoteStatus: (id: string, status: QuoteStatus) => void;
  updateQuoteNotes: (id: string, notes: string) => void;
  deleteQuote: (id: string) => void;
  clearAllQuotes: () => void;

  // WhatsApp Notification Settings
  whatsappConfig: WhatsAppConfig;
  setWhatsAppConfig: (config: Partial<WhatsAppConfig>) => void;
}

export interface EmergencyClaimsConfig {
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappNumber: string;
  title: string;
  subtitle: string;
  enabled: boolean;
}

export interface CallbackConfig {
  enabled: boolean;
  title: string;
  subtitle: string;
  buttonText: string;
  responseTimeText: string;
}

export interface LicenseSealsConfig {
  tobbPlateNo: string;
  seddkLicenseNo: string;
  hazineRegistration: string;
  segemLicenseNo: string;
  sslEncryptionText: string;
}

const defaultAgency: AgencyData = {
  name: AGENCY_INFO.name,
  shortName: AGENCY_INFO.shortName,
  brandName: AGENCY_INFO.brandName,
  slogan: AGENCY_INFO.slogan,
  phone: AGENCY_INFO.phone,
  phoneRaw: AGENCY_INFO.phoneRaw,
  mobile: AGENCY_INFO.mobile,
  whatsapp: AGENCY_INFO.whatsapp,
  whatsappNumber: AGENCY_INFO.whatsappNumber,
  email: AGENCY_INFO.email,
  address: AGENCY_INFO.address,
  licenseNo: AGENCY_INFO.licenseNo,
  tobbPlateNo: AGENCY_INFO.tobbPlateNo,
  hazineRegistration: AGENCY_INFO.hazineRegistration,
  workingHoursWeekdays: AGENCY_INFO.workingHours.weekdays,
  workingHoursSaturday: AGENCY_INFO.workingHours.saturday,
  workingHoursEmergency: AGENCY_INFO.workingHours.emergency,
  instagram: AGENCY_INFO.social.instagram,
  linkedin: AGENCY_INFO.social.linkedin,
  facebook: AGENCY_INFO.social.facebook,
  twitter: AGENCY_INFO.social.twitter,
};

const defaultHero: HeroData = {
  headline: "Geleceğinizi Güvence",
  headlineHighlight: "Altına Alıyoruz.",
  subtitle: "İhtiyaçlarınıza özel sigorta çözümleriyle hayatınızda, aracınızda ve işinizde karşılaşabileceğiniz risklere karşı yanınızdayız.",
  ctaPrimary: "Teklif Al",
  ctaSecondary: "Bizi Tanıyın",
  floatingCard1Title: "10+ Yıl",
  floatingCard1Sub: "Sektörel Deneyim",
  floatingCard2Title: "5.000+",
  floatingCard2Sub: "Mutlu Müşteri",
  floatingCard3Text: "7/24 Hasar & Poliçe Desteği",
  mainImage: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&auto=format&fit=crop&q=80",
  badge1: "6 Anlaşmalı Şirket",
  badge2: "15 Dakikada Hızlı Teklif",
  badge3: "7/24 Kesintisiz Hasar Desteği",
};

const defaultAbout: AboutSectionData = {
  badge: "BİZ KİMİZ?",
  title: "Sigortada Güven, Bir Poliçeden Fazlasıdır.",
  paragraph1: "CMN Global Sigorta Aracılık Hizmetleri, 2014 yılından bu yana Türkiye Sigorta Birliği (TSB), TOBB Sigorta Acenteleri İcra Komitesi ve T.C. Hazine ve Maliye Bakanlığı denetiminde faaliyet gösteren A Grubu yetkili sigorta kuruluşudur.",
  paragraph2: "Sektördeki 12 yıllık kurumsal tecrübemizle; bireysel poliçelerden (Kasko, Trafik, Sağlık, Konut, DASK) kurumsal dev sanayi tesislerine, 100+ araçlık ticari filolara ve yönetici sorumluluk (D&O) risklerine kadar uçtan uca güvence sağlıyoruz.",
  paragraph3: "Bizim için sigortacılık sadece poliçe kesmek değildir. Asıl sınav, hasar anında başlar. 7/24 kesintisiz hizmet veren uzman hasar takip ekibimiz ve bağımsız hukuk danışmanlarımız ile hasar dosyalarınızı şirketler nezdinde bizzat takip ediyoruz.",
  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&auto=format&fit=crop&q=80",
  floatingBadgeTitle: "12+ Yıllık Güven",
  floatingBadgeSub: "A Grubu Yetkili Acente",
};

const defaultWhyUs: WhyUsItem[] = [
  { id: "danismanlik", title: "Size Özel Danışmanlık", description: "İhtiyaçlarınıza göre kişiselleştirilmiş çözümler.", detail: "Bireysel ve kurumsal risklerinizi analiz ederek en uygun teminat kapsamını belirliyoruz." },
  { id: "sigorta-agi", title: "Güçlü Sigorta Ağı", description: "Birden fazla sigorta şirketiyle alternatif çözümler.", detail: "6 anlaşmalı sigorta şirketinin fiyat ve teminatlarını tek ekranda kıyaslama avantajı sunuyoruz." },
  { id: "hizli-teklif", title: "Hızlı Teklif", description: "Teklif süreçlerini hızlı ve kolay şekilde yönetme.", detail: "Online başvuru sihirbazımızla 15 dakikada en uygun alternatifleri tarafınıza iletiyoruz." },
  { id: "police-sonrasi", title: "Poliçe Sonrası Destek", description: "Poliçe sonrasında da yanınızda olma.", detail: "Hasar anında 7/24 özel acente hasar masası ve eksper yönlendirmesiyle haklarınızı koruyoruz." },
];

const defaultProcessSteps: ProcessStep[] = [
  { step: "01", title: "İhtiyacınızı Dinliyoruz", description: "Aracınız, konutunuz, sağlığınız veya işletmeniz için gereken asgari ve ideal teminat limitlerini belirliyoruz." },
  { step: "02", title: "Alternatifleri Değerlendiriyoruz", description: "6 anlaşmalı sigorta şirketinin güncel havuzundan tavan/taban fiyatları ve acente özel iskontolarını topluyoruz." },
  { step: "03", title: "Size Uygun Teklifleri Sunuyoruz", description: "Fiyat, teminat ve muafiyet farklarını içeren şeffaf karşılaştırma tablosunu 15 dakikada tarafınıza iletiyoruz." },
  { step: "04", title: "Poliçe Sonrası Yanınızda Oluyoruz", description: "Poliçeniz onaylandığı andan itibaren 7/24 özel hasar masamız ve eksper koordinasyonumuzla haklarınızı koruyoruz." },
];

const defaultCaseStudies: CaseStudy[] = CASE_STUDIES.map((c) => ({ ...c }));

const defaultNavLinks: NavItem[] = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/sigorta", label: "Sigorta Ürünleri" },
  { href: "/sigorta-sirketleri", label: "Sigorta Şirketleri" },
  { href: "/#neden-biz", label: "Neden Biz?" },
  { href: "/iletisim", label: "İletişim" },
];

const defaultEmergencyClaims: EmergencyClaimsConfig = {
  phone: AGENCY_INFO.phone,
  phoneRaw: AGENCY_INFO.phoneRaw,
  whatsapp: AGENCY_INFO.whatsapp,
  whatsappNumber: AGENCY_INFO.whatsappNumber,
  title: "7/24 Acil Hasar Masası & Çekici İhbarı",
  subtitle: "Kaza, arıza veya hasar anında acil çekici, eksper ve hukuki destek hattımıza 7/24 anında ulaşın.",
  enabled: true,
};

const defaultCallbackConfig: CallbackConfig = {
  enabled: true,
  title: "Sizi 15 Saniyede Arayalım",
  subtitle: "Telefon numaranızı bırakın, uzman kurumsal sigorta danışmanımız anında arasın.",
  buttonText: "Beni Hemen Arayın",
  responseTimeText: "< 15 Saniye Ortalama Yanıt",
};

const defaultLicenseSeals: LicenseSealsConfig = {
  tobbPlateNo: AGENCY_INFO.tobbPlateNo,
  seddkLicenseNo: "SEDDK-2004-A089",
  hazineRegistration: AGENCY_INFO.hazineRegistration,
  segemLicenseNo: "SEGEM-TR-84210",
  sslEncryptionText: "256-Bit SSL & KVKK Tam Uyumlu Altyapı",
};

const defaultWhatsAppConfig: WhatsAppConfig = {
  enabled: true,
  ownerPhone: "905058638285",
  provider: "greenapi",
  instanceId: "710722732768",
  apiToken: "f20bace4c0dc4bc4b06b8f5314d76ca5409b17e244c1429d8c",
  customWebhookUrl: "",
  notifyOnNewQuote: true,
  autoSendTemplate: true,
};

const defaultQuotes: QuoteRecord[] = [];

export const useAdminStore = create<AdminStore>()(
  persist<AdminStore>(
    (set) => ({
      isAuthenticated: false,
      login: (password) => {
        if (password === "admin123") {
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false }),

      agency: defaultAgency,
      setAgency: (data) => set((s) => ({ agency: { ...s.agency, ...data } })),

      hero: defaultHero,
      setHero: (data) => set((s) => ({ hero: { ...s.hero, ...data } })),

      stats: [...STATS],
      setStats: (stats) => set({ stats }),
      updateStat: (index, stat) =>
        set((s) => {
          const updated = [...s.stats];
          updated[index] = stat;
          return { stats: updated };
        }),

      about: defaultAbout,
      setAbout: (data) => set((s) => ({ about: { ...s.about, ...data } })),

      whyUs: defaultWhyUs,
      setWhyUs: (items) => set({ whyUs: items }),
      updateWhyUsItem: (index, item) =>
        set((s) => {
          const updated = [...s.whyUs];
          updated[index] = item;
          return { whyUs: updated };
        }),

      processSteps: defaultProcessSteps,
      setProcessSteps: (steps) => set({ processSteps: steps }),
      updateProcessStep: (index, step) =>
        set((s) => {
          const updated = [...s.processSteps];
          updated[index] = step;
          return { processSteps: updated };
        }),

      caseStudies: defaultCaseStudies,
      setCaseStudies: (items) => set({ caseStudies: items }),
      updateCaseStudy: (index, item) =>
        set((s) => {
          const updated = [...s.caseStudies];
          updated[index] = item;
          return { caseStudies: updated };
        }),
      addCaseStudy: (item) => set((s) => ({ caseStudies: [...s.caseStudies, item] })),
      deleteCaseStudy: (index) =>
        set((s) => ({ caseStudies: s.caseStudies.filter((_, i) => i !== index) })),

      products: [...INSURANCE_PRODUCTS],
      setProducts: (products) => set({ products }),
      updateProduct: (index, product) =>
        set((s) => {
          const updated = [...s.products];
          updated[index] = product;
          return { products: updated };
        }),
      addProduct: (product) => set((s) => ({ products: [...s.products, product] })),
      deleteProduct: (index) =>
        set((s) => ({ products: s.products.filter((_, i) => i !== index) })),

      companies: [...INSURANCE_COMPANIES],
      setCompanies: (companies) => set({ companies }),
      updateCompany: (index, company) =>
        set((s) => {
          const updated = [...s.companies];
          updated[index] = company;
          return { companies: updated };
        }),
      addCompany: (company) => set((s) => ({ companies: [...s.companies, company] })),
      deleteCompany: (index) =>
        set((s) => ({ companies: s.companies.filter((_, i) => i !== index) })),

      testimonials: [...TESTIMONIALS],
      setTestimonials: (testimonials) => set({ testimonials }),
      updateTestimonial: (index, t) =>
        set((s) => {
          const updated = [...s.testimonials];
          updated[index] = t;
          return { testimonials: updated };
        }),
      addTestimonial: (t) => set((s) => ({ testimonials: [...s.testimonials, t] })),
      deleteTestimonial: (index) =>
        set((s) => ({ testimonials: s.testimonials.filter((_, i) => i !== index) })),

      faqs: [...FAQS],
      setFaqs: (faqs) => set({ faqs }),
      updateFaq: (index, faq) =>
        set((s) => {
          const updated = [...s.faqs];
          updated[index] = faq;
          return { faqs: updated };
        }),
      addFaq: (faq) => set((s) => ({ faqs: [...s.faqs, faq] })),
      deleteFaq: (index) =>
        set((s) => ({ faqs: s.faqs.filter((_, i) => i !== index) })),

      navLinks: defaultNavLinks,
      setNavLinks: (links) => set({ navLinks: links }),
      updateNavLink: (index, link) =>
        set((s) => {
          const updated = [...s.navLinks];
          updated[index] = link;
          return { navLinks: updated };
        }),

      // Emergency Claims Settings (7/24 Hasar Masası)
      emergencyClaims: defaultEmergencyClaims,
      setEmergencyClaims: (config) =>
        set((s) => ({
          emergencyClaims: { ...s.emergencyClaims, ...config },
        })),

      // Callback / Quick Call Settings (Sizi Arayalım)
      callbackConfig: defaultCallbackConfig,
      setCallbackConfig: (config) =>
        set((s) => ({
          callbackConfig: { ...s.callbackConfig, ...config },
        })),

      // Official License Seals (Resmi Mühürler & Lisanslar)
      licenseSeals: defaultLicenseSeals,
      setLicenseSeals: (config) =>
        set((s) => ({
          licenseSeals: { ...s.licenseSeals, ...config },
        })),

      // Quotes / Leads Management
      quotes: defaultQuotes,
      setQuotes: (quotes) => set({ quotes }),
      addQuote: (quote) =>
        set((s) => ({
          quotes: [quote, ...s.quotes.filter((q) => q.id !== quote.id)],
        })),
      updateQuoteStatus: (id, status) =>
        set((s) => ({
          quotes: s.quotes.map((q) => (q.id === id ? { ...q, status } : q)),
        })),
      updateQuoteNotes: (id, notes) =>
        set((s) => ({
          quotes: s.quotes.map((q) => (q.id === id ? { ...q, adminNotes: notes } : q)),
        })),
      deleteQuote: (id) =>
        set((s) => ({
          quotes: s.quotes.filter((q) => q.id !== id),
        })),
      clearAllQuotes: () => set({ quotes: [] }),

      // WhatsApp Notification Configuration
      whatsappConfig: defaultWhatsAppConfig,
      setWhatsAppConfig: (config) =>
        set((s) => ({
          whatsappConfig: { ...s.whatsappConfig, ...config },
        })),
    }),
    {
      name: "sigorta-admin-store-v11",
      version: 11,
      migrate: (persistedState: any) => {
        if (persistedState) {
          persistedState.quotes = [];
          persistedState.companies = [...INSURANCE_COMPANIES];
          persistedState.stats = [...STATS];
          persistedState.faqs = [...FAQS];
          persistedState.products = [...INSURANCE_PRODUCTS];
          persistedState.whyUs = defaultWhyUs;
          persistedState.processSteps = defaultProcessSteps;
          if (persistedState.hero) {
            persistedState.hero.badge1 = "6 Anlaşmalı Şirket";
          }
          if (persistedState.agency) {
            persistedState.agency.tobbPlateNo = AGENCY_INFO.tobbPlateNo;
            if (!persistedState.agency.address || persistedState.agency.address.includes("Büyükdere") || persistedState.agency.address.includes("Kanyon")) {
              persistedState.agency.address = AGENCY_INFO.address;
            }
            if (!persistedState.agency.workingHoursWeekdays || persistedState.agency.workingHoursWeekdays.includes("08:30")) {
              persistedState.agency.workingHoursWeekdays = AGENCY_INFO.workingHours.weekdays;
              persistedState.agency.workingHoursSaturday = AGENCY_INFO.workingHours.saturday;
              persistedState.agency.workingHoursEmergency = AGENCY_INFO.workingHours.emergency;
            }
            if (!persistedState.agency.whatsappNumber || persistedState.agency.whatsappNumber.includes("370")) {
              persistedState.agency.whatsapp = AGENCY_INFO.whatsapp;
              persistedState.agency.whatsappNumber = AGENCY_INFO.whatsappNumber;
              persistedState.agency.mobile = AGENCY_INFO.mobile;
            }
          }
          if (persistedState.licenseSeals) {
            persistedState.licenseSeals.tobbPlateNo = AGENCY_INFO.tobbPlateNo;
          }
          if (persistedState.about && (!persistedState.about.paragraph3 || persistedState.about.paragraph1?.includes("2004"))) {
            persistedState.about = defaultAbout;
          }
          if (persistedState.whatsappConfig) {
            persistedState.whatsappConfig.ownerPhone = AGENCY_INFO.whatsappNumber;
          }
        }
        return persistedState;
      },
      merge: (persistedState: unknown, currentState: AdminStore): AdminStore => {
        const p = (persistedState && typeof persistedState === "object" ? persistedState : {}) as Partial<AdminStore>;
        return {
          ...currentState,
          ...p,
          agency: { ...currentState.agency, ...(p.agency || {}) },
          hero: { ...currentState.hero, ...(p.hero || {}) },
          about: { ...currentState.about, ...(p.about || {}) },
          emergencyClaims: { ...currentState.emergencyClaims, ...(p.emergencyClaims || {}) },
          callbackConfig: { ...currentState.callbackConfig, ...(p.callbackConfig || {}) },
          licenseSeals: { ...currentState.licenseSeals, ...(p.licenseSeals || {}) },
          whatsappConfig: { ...currentState.whatsappConfig, ...(p.whatsappConfig || {}) },
        };
      },
    }
  )
);
