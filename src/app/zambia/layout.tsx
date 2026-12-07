import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CORPORATE_NAV, MARKETS } from "@/lib/site";
import { zambiaServices } from "@/content/zambia";

const SHORT: Record<string, string> = {
  "Business growth solutions": "Growth solutions",
  "Media and advertising": "Media & ads",
  "Outdoor advertising": "Outdoor",
  "Creative and content": "Creative",
  "Events and activations": "Events",
  "Business growth strategy": "Growth strategy",
};
const sub = [
  { label: "Home", href: "/zambia" },
  ...zambiaServices.map((s) => ({ label: SHORT[s.nav] ?? s.nav, href: `/zambia/${s.slug}` })),
  { label: "Insights", href: "/zambia/insights" },
  { label: "Contact", href: "/zambia/contact" },
];

export default function ZambiaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader market={{ id: "zambia", name: "Zambia" }} links={CORPORATE_NAV} sub={sub} cta={{ label: MARKETS.zambia.ctaShort, href: MARKETS.zambia.contactPath }} />
      <main id="main">{children}</main>
      <SiteFooter market="zambia" />
    </>
  );
}
