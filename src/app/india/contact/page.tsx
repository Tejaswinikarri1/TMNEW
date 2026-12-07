import { Band, ItemList, PageHero, SectionHead } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuditForm } from "@/components/AuditForm";
import { ContactLinks } from "@/components/ContactLinks";
import { pageMeta } from "@/lib/seo";
import { CONTACTS, SOCIALS } from "@/lib/site";
import { indiaBoundaries, indiaContact as ic } from "@/content/india";

export const metadata = pageMeta({
  title: "Contact TM Digital India | Restaurant marketplace audit",
  description: "Request a restaurant marketplace audit or contact TM Digital India about Swiggy and Zomato management.",
  path: "/india/contact",
  market: "india",
});

export default function IndiaContact() {
  const social = SOCIALS.filter((s) => !s.market || s.market === "india");
  const hasDirect = Boolean(CONTACTS.india.email || CONTACTS.india.phone || CONTACTS.india.whatsapp);
  return (
    <>
      <PageHero
        art="contact"
        crumbs={
          <Breadcrumbs
            items={[
              { name: "TM Digital", path: "/" },
              { name: "India", path: "/india" },
              { name: "Contact", path: "/india/contact" },
            ]}
          />
        }
        title={ic.title}
        intro={ic.intro}
      />

      <Band>
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <AuditForm market="india" />
          <div className="space-y-10">
            <div>
              <p className="t-meta mb-4">Contact</p>
              {hasDirect ? <ContactLinks market="india" /> : <p className="t-small">Use the form and we will reply by email or phone.</p>}
              {CONTACTS.india.location ? <p className="t-small mt-4">{CONTACTS.india.location}</p> : null}
            </div>
            {social.length > 0 ? (
              <div>
                <p className="t-meta mb-4">Follow</p>
                <ul className="space-y-2">
                  {social.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-quiet">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </Band>

      <Band tone="raised">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHead index="01" title={ic.auditHeading} intro="To review your restaurant, it helps to have:" />
            <ItemList items={ic.wouldLike} columns={1} />
          </div>
          <p className="max-w-md self-center text-body-2">{ic.closing}</p>
        </div>
      </Band>
      <Band>
        <SectionHead title="Before you send" intro="Please note how the service works." />
        <ItemList items={indiaBoundaries} columns={1} />
      </Band>
    </>
  );
}
