import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbLd(items)} />
      <nav aria-label="Breadcrumb" className="t-small">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-body">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="link-quiet no-underline">
                    {c.name}
                  </Link>
                )}
                {!last && <ChevronRight size={14} strokeWidth={1.5} aria-hidden className="text-gold-muted" />}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
