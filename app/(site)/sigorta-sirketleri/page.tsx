import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo-config";
import { CompaniesContent } from "@/components/companies/companies-content";

export const metadata: Metadata = constructMetadata({
  title: "Anlaşmalı 6 Sigorta Şirketi | Resmi Temsilcilik ve Yetkili Acente",
  description:
    "Quick Sigorta, Hepiyi Sigorta, Referans Sigorta, Koru Sigorta, Mapfre Sigorta ve Doğa Sigorta yetkili acentesiyiz. Fiyat ve teminatları tek çatı altında karşılaştırın.",
  path: "/sigorta-sirketleri",
  keywords: [
    "anlaşmalı sigorta şirketleri",
    "quick sigorta teklif",
    "hepiyi sigorta",
    "referans sigorta",
    "koru sigorta acentesi",
    "mapfre sigorta teklif",
    "doğa sigorta",
  ],
});

export default function CompaniesPage() {
  return <CompaniesContent />;
}
