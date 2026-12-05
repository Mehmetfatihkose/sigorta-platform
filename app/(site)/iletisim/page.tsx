import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo-config";
import { ContactContent } from "@/components/contact/contact-content";

export const metadata: Metadata = constructMetadata({
  title: "İletişim & Merkez Ofis | CMN Global Sigorta",
  description:
    "CMN Global Sigorta iletişim bilgileri: Telefon +90 (346) 221 82 82, WhatsApp +90 (505) 863 82 85, Sivas Merkez Ofisi, 7/24 kesintisiz hasar destek masası.",
  path: "/iletisim",
  keywords: [
    "CMN Sigorta iletişim",
    "CMN Global Sigorta telefon",
    "sigorta acentesi adres",
    "hasar masası telefon",
    "sivas sigorta iletişim",
  ],
});

export default function ContactPage() {
  return <ContactContent />;
}
