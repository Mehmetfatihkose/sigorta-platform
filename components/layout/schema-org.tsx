import { FAQS } from "@/lib/constants";
import { getInsuranceAgencySchema, getFaqSchema } from "@/lib/seo-config";

export function SchemaOrg() {
  const agencySchema = getInsuranceAgencySchema();
  const faqSchema = getFaqSchema(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
