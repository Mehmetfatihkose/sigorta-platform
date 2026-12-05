import { apiClient } from "@/lib/api";
import { InsuranceCompany } from "@/types";
import { INSURANCE_COMPANIES } from "@/lib/constants";

export const companyService = {
  async getCompanies(): Promise<InsuranceCompany[]> {
    try {
      const response = await apiClient.get<InsuranceCompany[]>("/companies");
      return response.data;
    } catch {
      return INSURANCE_COMPANIES;
    }
  },

  async getCompanyBySlug(slug: string): Promise<InsuranceCompany | undefined> {
    try {
      const response = await apiClient.get<InsuranceCompany>(`/companies/${slug}`);
      return response.data;
    } catch {
      return INSURANCE_COMPANIES.find((c) => c.slug === slug || c.id === slug);
    }
  },
};
