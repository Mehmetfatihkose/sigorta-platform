import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { MobileStickyBar } from "@/components/layout/mobile-sticky-bar";
import { SchemaOrg } from "@/components/layout/schema-org";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[100px]">{children}</main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyBar />
      <SchemaOrg />
    </div>
  );
}
