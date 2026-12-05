import type { MetadataRoute } from "next";
import { INSURANCE_PRODUCTS, TURKEY_CITIES, BLOG_POSTS } from "@/lib/constants";
import { SITE_URL } from "@/lib/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString();

  // 1. Static Core Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/sigorta`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sehirler`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/sigorta-sirketleri`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/hakkimizda`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/teklif-al`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/iletisim`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/kvkk`,
      lastModified: "2026-01-01",
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/gizlilik`,
      lastModified: "2026-01-01",
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  // 2. Dynamic Insurance Product Pages
  const productRoutes: MetadataRoute.Sitemap = INSURANCE_PRODUCTS.map((product) => ({
    url: `${SITE_URL}/sigorta/${product.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // 3. Dynamic 81 City Landing Pages
  const cityRoutes: MetadataRoute.Sitemap = TURKEY_CITIES.map((city) => ({
    url: `${SITE_URL}/sigorta-teklifi/${city.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: city.trafficDensity === "Çok Yüksek" ? 0.85 : 0.75,
  }));

  // 4. Dynamic Blog Post Pages
  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt || post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes, ...cityRoutes, ...blogRoutes];
}
