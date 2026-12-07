import { Band, ItemList, PageHero, SectionHead, Steps } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuditForm } from "@/components/AuditForm";
import { ContactLinks } from "@/components/ContactLinks";
import { pageMeta } from "@/lib/seo";
import { CONTACTS, SOCIALS } from "@/lib/site";
import { zambiaAudit as a } from "@/content/zambia";

export const metadata = pageMeta({
  title: "Contact TM Digital Zambia | Free business growth audit",
  description: "Request a free business growth audit or contact TM Digital Zambia about marketing, advertising, media, creative and events.",
  path: "/zambia/contact",
  market: "zambia",
});

export default function ZambiaContact() {
  const social = SOCIALS.filter((s) => !s.market || s.market === "zambia");
  return (
    <>
      <PageHero
        art="contact"
        crumbs={
          <Breadcrumbs
            items={[
              { name: "TM Digital", path: "/" },
              { name: "Zambia", path: "/zambia" },
              { name: "Contact", path: "/zambia/contact" },
            ]}
          />
        }
        title="Let's start a conversation"
        intro={["Have a business that needs more visibility, customers or growth? Whether you need digital marketing, advertising, media, creative services, business growth strategy or a business audit, we'd like to understand what you're trying to achieve.", "Tell us what you need. We'll help you find the right direction."]}
      />

      <Band>
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <AuditForm market="zambia" />
          <div className="space-y-10">
            <div>
              <p className="t-meta mb-4">Contact</p>
              <ContactLinks market="zambia" />
              {CONTACTS.zambia.location ? <p className="t-small mt-4">{CONTACTS.zambia.location}</p> : null}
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
        <SectionHead title="Looking to grow your business?" intro="Tell us about your business, your current challenge and what you're hoping to achieve. We can discuss:" />
        <ItemList items={a.enquiryTopics} columns={3} />
      </Band>

      <Band>
        <SectionHead index="01" title={"Free business growth audit: " + a.heading.toLowerCase()} intro={a.intro} />
        <ItemList items={a.coverage} columns={1} />
        <p className="mt-6 max-w-2xl text-body-2">{a.note}</p>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {a.recommendations.map((r) => (
            <div key={r.title} className="card p-6">
              <h3 className="t-h3">{r.title}</h3>
              <p className="t-small mt-2">{r.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-body-2">{a.recommendationsNote}</p>
        <p className="t-meta mb-3 mt-10">Who is the audit for</p>
        <ItemList items={a.suitable} columns={1} />
      </Band>

      <Band tone="raised">
        <SectionHead index="02" title="How the audit works" />
        <Steps steps={a.process} cols={3} />
      </Band>
    </>
  );
}
