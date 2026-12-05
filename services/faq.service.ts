import { apiClient } from "@/lib/api";
import { FaqItem } from "@/types";
import { FAQS } from "@/lib/constants";

export const faqService = {
  async getFaqs(category?: string): Promise<FaqItem[]> {
    try {
      const response = await apiClient.get<FaqItem[]>(`/faq${category ? `?category=${category}` : ""}`);
      return response.data;
    } catch {
      if (!category || category === "all") return FAQS;
      return FAQS.filter((f) => f.category === category);
    }
  },
};
