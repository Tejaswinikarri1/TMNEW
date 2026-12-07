import { Band, PageHero } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MarketContact } from "@/components/MarketContact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact TM Digital | Zambia and India",
  description: "Choose Zambia or India and send your enquiry to the TM Digital team that handles it.",
  path: "/contact",
});

export default async function Contact({ searchParams }: { searchParams: Promise<{ market?: string }> }) {
  const { market } = await searchParams;
  const initial = market === "zambia" || market === "india" ? market : null;
  return (
    <>
      <PageHero
        art="contact"
        crumbs={<Breadcrumbs items={[{ name: "TM Digital", path: "/" }, { name: "Contact", path: "/contact" }]} />}
        title="Contact TM Digital"
        intro={["Zambia and India enquiries go to different teams. Tell us which one you are writing to and we will show the right form."]}
      />
      <Band>
        <MarketContact initial={initial} />
      </Band>
    </>
  );
}
