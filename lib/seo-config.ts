import type { Metadata } from "next";
import { AGENCY_INFO, FAQS } from "@/lib/constants";
import type { InsuranceProduct, CityData, BlogPost } from "@/types";

export const SITE_URL = "https://cmnglobalsigortaa.com";

export const SEO_CONFIG = {
  siteUrl: SITE_URL,
  name: AGENCY_INFO.name,
  shortName: AGENCY_INFO.shortName,
  brandName: AGENCY_INFO.brandName,
  slogan: AGENCY_INFO.slogan,
  defaultTitle: `${AGENCY_INFO.name} | ${AGENCY_INFO.slogan} - Kurumsal & Bireysel Sigorta Çözümleri`,
  defaultDescription:
    "6 akredite sigorta şirketinin Kasko, Trafik, Sağlık, DASK, Konut ve İşyeri poliçe alternatiflerini tarafsızca karşılaştırın. Türkiye'nin 81 iline online teklif ve 7/24 hasar danışmanlığı.",
  defaultKeywords: [
    "CMN Global Sigorta",
    "CMN Sigorta",
    "Güvende Tutar",
    "sigorta teklif al",
    "kasko fiyatları karşılaştırma",
    "zorunlu trafik sigortası",
    "tamamlayıcı sağlık sigortası",
    "DASK deprem sigortası sorgulama",
    "konut eşya sigortası",
    "kurumsal işyeri sigortası",
    "81 il sigorta acentesi",
    "online sigorta brokerliği",
  ],
  authors: [{ name: "CMN Global Sigorta Danışmanlık Kurulu" }],
  creator: AGENCY_INFO.name,
  publisher: AGENCY_INFO.name,
  social: AGENCY_INFO.social,
  contact: {
    phone: AGENCY_INFO.phone,
    phoneRaw: AGENCY_INFO.phoneRaw,
    mobile: AGENCY_INFO.mobile,
    email: AGENCY_INFO.email,
    address: AGENCY_INFO.address,
    tobbPlateNo: AGENCY_INFO.tobbPlateNo,
    licenseNo: AGENCY_INFO.licenseNo,
  },
};

/**
 * Normalizes path to strict canonical URL (https, lowercase, no trailing slash)
 */
export function getCanonicalUrl(path = ""): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const normalized = cleanPath === "/" ? "" : cleanPath.replace(/\/+$/, "").toLowerCase();
  return `${SITE_URL}${normalized}`;
}

/**
 * Constructs standard Next.js Metadata object
 */
export function constructMetadata({
  title,
  description,
  path = "",
  keywords = [],
  image = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=630&auto=format&fit=crop&q=80",
  noIndex = false,
  type = "website",
}: {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
} = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${SEO_CONFIG.shortName}`
    : SEO_CONFIG.defaultTitle;
  const pageDescription = description || SEO_CONFIG.defaultDescription;
  const canonicalUrl = getCanonicalUrl(path);

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [...SEO_CONFIG.defaultKeywords, ...keywords],
    authors: SEO_CONFIG.authors,
    creator: SEO_CONFIG.creator,
    publisher: SEO_CONFIG.publisher,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      locale: "tr_TR",
      url: canonicalUrl,
      title: pageTitle,
      description: pageDescription,
      siteName: SEO_CONFIG.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [image],
      creator: "@cmnglobalsigorta",
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      other: [
        { rel: "mask-icon", url: "/favicon.svg", color: "#00A3E0" },
      ],
    },
    manifest: "/site.webmanifest",
  };
}

/**
 * WebSite Schema JSON-LD (Google Search Site Name & Search Box)
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "CMN Global Sigorta",
    alternateName: ["CMN Sigorta", "CMN Global Sigorta Aracılık Hizmetleri"],
    url: SITE_URL,
    image: `${SITE_URL}/android-chrome-512x512.png`,
    publisher: {
      "@id": `${SITE_URL}/#agency`,
    },
  };
}

/**
 * Global InsuranceAgency Schema JSON-LD
 */
export function getInsuranceAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": `${SITE_URL}/#agency`,
    name: AGENCY_INFO.name,
    alternateName: [AGENCY_INFO.shortName, AGENCY_INFO.brandName, "CMN Sigorta"],
    url: SITE_URL,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    image: `${SITE_URL}/android-chrome-512x512.png`,
    description: AGENCY_INFO.description,
    telephone: AGENCY_INFO.phone,
    email: AGENCY_INFO.email,
    priceRange: "₺₺",
    taxID: "2110594821",
    vatID: "TR2110594821",
    slogan: AGENCY_INFO.slogan,
    areaServed: {
      "@type": "Country",
      name: "Türkiye",
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "TOBB Sigorta Acenteleri Levha Kaydı",
        credentialCategory: "Levha No: T231127-TC4T",
        recognizedBy: {
          "@type": "Organization",
          name: "Türkiye Odalar ve Borsalar Birliği (TOBB)",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "T.C. Hazine ve Maliye Bakanlığı A Grubu Acente Akreditasyonu",
        credentialCategory: "A Grubu Yetkili Acente",
        recognizedBy: {
          "@type": "GovernmentOrganization",
          name: "Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu (SEDDK)",
        },
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: AGENCY_INFO.address,
      addressLocality: "Merkez",
      addressRegion: "Sivas",
      postalCode: "58040",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: AGENCY_INFO.mapCoordinates.lat,
      longitude: AGENCY_INFO.mapCoordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:30",
      },
    ],
    sameAs: [
      AGENCY_INFO.social.instagram,
      AGENCY_INFO.social.linkedin,
      AGENCY_INFO.social.facebook,
      AGENCY_INFO.social.twitter,
    ],
  };
}

/**
 * Product & Service Schema JSON-LD
 */
export function getProductSchema(product: InsuranceProduct) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/sigorta/${product.slug}#service`,
    name: product.title,
    serviceType: product.categoryName,
    description: product.fullDesc,
    provider: {
      "@type": "InsuranceAgency",
      name: AGENCY_INFO.name,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "Türkiye",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${product.title} Teminat Paketleri`,
      itemListElement: product.coverages.map((cov, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: cov.title,
          description: cov.description,
        },
        position: idx + 1,
      })),
    },
  };
}

/**
 * FAQPage Schema JSON-LD
 */
export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * BreadcrumbList Schema JSON-LD
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

/**
 * Article Schema JSON-LD for Blog Posts
 */
export function getArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.shortDesc,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
      description: post.author.credentials,
    },
    publisher: {
      "@type": "Organization",
      name: AGENCY_INFO.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

/**
 * Localized City Insurance Schema JSON-LD
 */
export function getCityInsuranceSchema(city: CityData) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/sigorta-teklifi/${city.slug}#service`,
    name: `${city.name} Sigorta Danışmanlığı & Teklif Karşılaştırma`,
    serviceType: "Bölgesel Sigorta Danışmanlığı",
    description: `${city.name} ili için 6 sigorta şirketinden Kasko, Trafik, Sağlık, DASK ve İşyeri sigortası tekliflerini online karşılaştırın.`,
    provider: {
      "@type": "InsuranceAgency",
      name: AGENCY_INFO.name,
      url: SITE_URL,
      telephone: AGENCY_INFO.phone,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: city.name,
    },
  };
}
