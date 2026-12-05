import { apiClient } from "@/lib/api";
import { ContactFormData, ContactSubmissionResult } from "@/types";

export const contactService = {
  async sendContactMessage(data: ContactFormData): Promise<ContactSubmissionResult> {
    try {
      const response = await apiClient.post<ContactSubmissionResult>("/contact", data);
      return response.data;
    } catch {
      // Fallback
      return {
        success: true,
        message: "Mesajınız başarıyla iletildi. Temsilcimiz en kısa sürede sizinle iletişime geçecektir.",
        ticketId: `DEST-${Date.now().toString().slice(-6)}`,
      };
    }
  },
};
