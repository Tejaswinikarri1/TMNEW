import Image from "next/image";
import { FOUNDER } from "@/lib/site";
import { Band, SectionHead } from "./blocks";

/** Renders only after the owner sets FOUNDER.approved to true in src/lib/site.ts. */
export function FounderProfile() {
  if (!FOUNDER.approved || FOUNDER.bio.length === 0) return null;
  return (
    <Band>
      <SectionHead title={FOUNDER.title || "Leadership"} />
      <div className="grid items-start gap-10 md:grid-cols-[240px_1fr]">
        {FOUNDER.portrait ? (
          <Image
            src={FOUNDER.portrait.src}
            alt={FOUNDER.portrait.alt}
            width={FOUNDER.portrait.width}
            height={FOUNDER.portrait.height}
            className="aspect-[4/5] w-full rounded-[12px] border border-line object-cover"
          />
        ) : null}
        <div className="max-w-xl space-y-4">
          <h3 className="t-h3">{FOUNDER.name}</h3>
          {FOUNDER.bio.map((p) => (
            <p key={p} className="text-body">
              {p}
            </p>
          ))}
        </div>
      </div>
    </Band>
  );
}
