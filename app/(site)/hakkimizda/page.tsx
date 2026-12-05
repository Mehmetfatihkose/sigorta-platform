import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo-config";
import { AboutContent } from "@/components/about/about-content";

export const metadata: Metadata = constructMetadata({
  title: "Hakkımızda & Kurumsal Profil | CMN Global Sigorta",
  description:
    "6 anlaşmalı sigorta şirketiyle Türkiye genelinde bireysel ve kurumsal müşterilere bağımsız, şeffaf ve profesyonel sigorta danışmanlığı sunuyoruz.",
  path: "/hakkimizda",
  keywords: [
    "CMN Global Sigorta hakkında",
    "sigorta acentesi kurumsal profil",
    "TOBB kayıtlı sigorta acentesi",
    "SEDDK lisanslı acente",
    "sigorta brokerliği",
  ],
});

export default function AboutPage() {
  return <AboutContent />;
}
