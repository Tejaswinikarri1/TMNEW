import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CORPORATE_NAV, MARKETS } from "@/lib/site";
import { indiaServices } from "@/content/india";

const SHORT: Record<string, string> = {
  "Marketplace management": "Marketplace",
  "Menu optimisation": "Menu",
  "Customer experience": "Customer experience",
  "Marketplace advertising": "Advertising",
  "Restaurant growth": "Growth",
  "Analytics and reporting": "Analytics",
};
const sub = [
  { label: "Home", href: "/india" },
  ...indiaServices.map((s) => ({ label: SHORT[s.nav] ?? s.nav, href: `/india/${s.slug}` })),
  { label: "About", href: "/india/about" },
  { label: "Portfolio", href: "/india/portfolio" },
  { label: "Contact", href: "/india/contact" },
];

export default function IndiaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader market={{ id: "india", name: "India" }} links={CORPORATE_NAV} sub={sub} cta={{ label: MARKETS.india.ctaShort, href: MARKETS.india.contactPath }} />
      <main id="main">{children}</main>
      <SiteFooter market="india" />
    </>
  );
}
