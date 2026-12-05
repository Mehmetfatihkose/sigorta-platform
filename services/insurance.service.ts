import { apiClient } from "@/lib/api";
import { InsuranceProduct } from "@/types";
import { INSURANCE_PRODUCTS } from "@/lib/constants";

export const insuranceService = {
  async getProducts(): Promise<InsuranceProduct[]> {
    try {
      const response = await apiClient.get<InsuranceProduct[]>("/insurance");
      return response.data;
    } catch {
      return INSURANCE_PRODUCTS;
    }
  },

  async getProductBySlug(slug: string): Promise<InsuranceProduct | undefined> {
    try {
      const response = await apiClient.get<InsuranceProduct>(`/insurance/${slug}`);
      return response.data;
    } catch {
      return INSURANCE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
    }
  },

  async getProductsByCategory(category: string): Promise<InsuranceProduct[]> {
    try {
      const response = await apiClient.get<InsuranceProduct[]>(`/insurance?category=${category}`);
      return response.data;
    } catch {
      if (category === "all") return INSURANCE_PRODUCTS;
      return INSURANCE_PRODUCTS.filter((p) => p.category === category);
    }
  },
};
