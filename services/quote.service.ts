import { apiClient } from "@/lib/api";
import { QuoteFormData, QuoteSubmissionResult, QuoteRecord } from "@/types";
import { INSURANCE_PRODUCTS, AGENCY_INFO } from "@/lib/constants";
import { generateQuoteReference } from "@/lib/utils";
import { useAdminStore } from "@/lib/admin-store";
import {
  formatQuoteForOwnerWhatsApp,
  createWhatsAppLink,
  sendWhatsAppNotification,
} from "@/lib/whatsapp-service";

export const quoteService = {
  async submitQuote(data: QuoteFormData): Promise<QuoteSubmissionResult & { ownerWhatsAppUrl?: string; quoteRecord?: QuoteRecord }> {
    const product = INSURANCE_PRODUCTS.find(
      (p) => p.id === data.selectedProduct || p.slug === data.selectedProduct
    );
    const productTitle = product ? product.title : "Sigorta Teklifi";
    const referenceNumber = generateQuoteReference();
    const nowIso = new Date().toISOString();

    const localRecord: QuoteRecord = {
      id: `quote-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      referenceNumber,
      createdAt: nowIso,
      status: "new",
      productKey: data.selectedProduct,
      productTitle,
      personal: data.personal,
      vehicle: data.vehicle,
      property: data.property,
      health: data.health,
      business: data.business,
      travel: data.travel,
      additionalNotes: data.additionalNotes,
      adminNotes: "",
      whatsappSent: false,
    };

    // Save to local admin store immediately so admin sees it without refresh
    try {
      useAdminStore.getState().addQuote(localRecord);
    } catch (e) {
      console.warn("Could not save quote to admin store:", e);
    }

    // Auto-dispatch WhatsApp to owner if enabled in settings
    try {
      const config = useAdminStore.getState().whatsappConfig;
      if (config?.enabled && config.provider !== "manual") {
        sendWhatsAppNotification(localRecord, config)
          .then((res: { success: boolean; message: string }) => {
            if (res.success) {
              localRecord.whatsappSent = true;
              localRecord.whatsappSentAt = new Date().toISOString();
            }
          })
          .catch((err: unknown) => {
            console.error("WhatsApp notification dispatch error:", err);
          });
      }
    } catch (e) {
      console.warn("Auto WhatsApp dispatch skipped:", e);
    }

    try {
      const response = await apiClient.post<
        QuoteSubmissionResult & { quoteRecord?: QuoteRecord; ownerWhatsAppUrl?: string }
      >("/quotes", data);

      if (response.data?.quoteRecord) {
        useAdminStore.getState().addQuote(response.data.quoteRecord);
      }

      return {
        ...response.data,
        quoteRecord: response.data?.quoteRecord || localRecord,
      };
    } catch {
      // Robust client-side fallback
      const ownerWhatsAppText = formatQuoteForOwnerWhatsApp(localRecord);
      const ownerPhone = useAdminStore.getState().whatsappConfig.ownerPhone || AGENCY_INFO.whatsappNumber;
      const ownerWhatsAppUrl = createWhatsAppLink(ownerPhone, ownerWhatsAppText);

      const fallbackResult: QuoteSubmissionResult & { ownerWhatsAppUrl: string; quoteRecord: QuoteRecord } = {
        success: true,
        referenceNumber,
        productTitle,
        createdAt: nowIso,
        estimatedCallbackMinutes: 15,
        customerName: data.personal.fullName,
        phone: data.personal.phone,
        email: data.personal.email,
        status: "received",
        comparedCompanyCount: 6,
        quoteRecord: localRecord,
        ownerWhatsAppUrl,
      };

      return fallbackResult;
    }
  },

  async getQuoteByReference(referenceNumber: string): Promise<QuoteSubmissionResult | null> {
    try {
      const response = await apiClient.get<QuoteSubmissionResult>(`/quotes/${referenceNumber}`);
      return response.data;
    } catch {
      return null;
    }
  },
};
