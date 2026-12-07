import type { ReactNode } from "react";
import { Band, PageHero } from "./blocks";
import { Breadcrumbs } from "./Breadcrumbs";

/** Shared frame for legal pages. The draft notice must stay until counsel approves the text. */
export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={<Breadcrumbs items={[{ name: "TM Digital", path: "/" }, { name: title, path }]} />} title={title} />
      <Band>
        <div className="prose-tm">
          <p className="rounded-[8px] border border-line-strong p-4 text-sm text-body-2">
            Draft for review. This text is a starting point and has not been reviewed by a lawyer. The business must have it checked and approved before launch.
          </p>
          {children}
        </div>
      </Band>
    </>
  );
}
