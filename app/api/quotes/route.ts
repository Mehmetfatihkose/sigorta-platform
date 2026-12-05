import { NextResponse } from "next/server";
import { generateQuoteReference } from "@/lib/utils";
import { INSURANCE_PRODUCTS, AGENCY_INFO } from "@/lib/constants";
import { QuoteRecord, QuoteSubmissionResult, WhatsAppConfig } from "@/types";
import {
  formatQuoteForOwnerWhatsApp,
  createWhatsAppLink,
  sendWhatsAppNotification,
} from "@/lib/whatsapp-service";

// In-memory quote store for server runtime
const quotesStore = new Map<string, QuoteRecord>();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      selectedProduct,
      personal,
      vehicle,
      property,
      health,
      business,
      travel,
      additionalNotes,
    } = body;

    if (!selectedProduct || !personal?.fullName || !personal?.phone) {
      return NextResponse.json(
        { message: "Lütfen gerekli alanları eksiksiz doldurunuz." },
        { status: 400 }
      );
    }

    const referenceNumber = generateQuoteReference();
    const product = INSURANCE_PRODUCTS.find(
      (p) => p.id === selectedProduct || p.slug === selectedProduct
    );
    const productTitle = product ? product.title : "Sigorta Teklifi";
    const nowIso = new Date().toISOString();

    const quoteRecord: QuoteRecord = {
      id: `quote-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      referenceNumber,
      createdAt: nowIso,
      status: "new",
      productKey: selectedProduct,
      productTitle,
      personal,
      vehicle,
      property,
      health,
      business,
      travel,
      additionalNotes,
      adminNotes: "",
      whatsappSent: false,
    };

    // Check environment variables or defaults for WhatsApp
    const whatsappConfig: WhatsAppConfig = {
      enabled: process.env.WHATSAPP_ENABLED === "true" || !!process.env.WHATSAPP_API_TOKEN,
      ownerPhone: process.env.WHATSAPP_OWNER_PHONE || AGENCY_INFO.whatsappNumber,
      provider: (process.env.WHATSAPP_PROVIDER as WhatsAppConfig["provider"]) || "manual",
      instanceId: process.env.WHATSAPP_INSTANCE_ID || "",
      apiToken: process.env.WHATSAPP_API_TOKEN || "",
      customWebhookUrl: process.env.WHATSAPP_WEBHOOK_URL || "",
      notifyOnNewQuote: true,
      autoSendTemplate: true,
    };

    let apiDispatchResult: { success: boolean; message: string } | null = null;

    if (whatsappConfig.enabled && whatsappConfig.provider !== "manual") {
      try {
        apiDispatchResult = await sendWhatsAppNotification(quoteRecord, whatsappConfig);
        if (apiDispatchResult.success) {
          quoteRecord.whatsappSent = true;
          quoteRecord.whatsappSentAt = new Date().toISOString();
        }
      } catch (e) {
        console.error("Automated WhatsApp send failed:", e);
      }
    }

    // Save in server store
    quotesStore.set(referenceNumber, quoteRecord);

    // Format pre-filled WhatsApp Direct Links
    const ownerMessageText = formatQuoteForOwnerWhatsApp(quoteRecord);
    const ownerWhatsAppUrl = createWhatsAppLink(whatsappConfig.ownerPhone, ownerMessageText);

    const result: QuoteSubmissionResult & {
      quoteRecord: QuoteRecord;
      ownerWhatsAppUrl: string;
      apiDispatchResult: typeof apiDispatchResult;
    } = {
      success: true,
      referenceNumber,
      productTitle,
      createdAt: nowIso,
      estimatedCallbackMinutes: 15,
      customerName: personal.fullName,
      phone: personal.phone,
      email: personal.email || "",
      status: "received",
      comparedCompanyCount: 6,
      quoteRecord,
      ownerWhatsAppUrl,
      apiDispatchResult,
    };

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Quote API Error:", error);
    return NextResponse.json(
      { message: "Teklif talebi oluşturulurken bir hata oluştu." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const quotes = Array.from(quotesStore.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return NextResponse.json(quotes);
}
