import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CORPORATE_NAV } from "@/lib/site";

export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader links={CORPORATE_NAV} cta={{ label: "Request an Audit", href: "/contact" }} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
