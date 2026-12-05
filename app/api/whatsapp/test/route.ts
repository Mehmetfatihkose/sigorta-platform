import { NextResponse } from "next/server";
import { WhatsAppConfig, QuoteRecord } from "@/types";
import { sendWhatsAppNotification } from "@/lib/whatsapp-service";
import { AGENCY_INFO } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const config: WhatsAppConfig = await request.json();

    if (!config.ownerPhone) {
      return NextResponse.json(
        { success: false, message: "Lütfen bir alıcı WhatsApp telefon numarası giriniz." },
        { status: 400 }
      );
    }

    // Create a mock quote for testing
    const testQuote: QuoteRecord = {
      id: "test-quote-0",
      referenceNumber: `TEST-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: "new",
      productKey: "kasko",
      productTitle: "Test Kasko Sigortası Bildirimi",
      personal: {
        fullName: "Test Müşteri (Sistem Doğrulama)",
        phone: "0555 000 00 00",
        tcOrVkn: "11111111110",
        email: "test@sigorta.com",
        city: "İstanbul",
        district: "Kadıköy",
        kvkkConsent: true,
      },
      vehicle: {
        plateNumber: "34 TST 99",
        licenseSerial: "TS123456",
        brand: "Test Araç",
        modelYear: 2024,
      },
      additionalNotes: "Bu bir test bildirimidir. Sistem entegrasyonu başarıyla doğrulanmıştır.",
      whatsappSent: false,
    };

    const result = await sendWhatsAppNotification(testQuote, {
      ...config,
      enabled: true,
    });

    return NextResponse.json(result);
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Bilinmeyen hata";
    return NextResponse.json(
      { success: false, message: `Test gönderim hatası: ${errMessage}` },
      { status: 500 }
    );
  }
}
