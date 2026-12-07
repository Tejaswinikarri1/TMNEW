"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { track } from "@/lib/analytics";

export type GridItem = {
  slug: string;
  title: string;
  category: string;
  description: string;
  clientName?: string;
  projectDate?: string;
  verifiedOutcome?: string;
  image: { src: string; alt: string; width: number; height: number; fit: "contain" | "cover" };
  imageCount: number;
};

/**
 * Responsive grid with a lightbox built on the native dialog element.
 * showModal() traps focus, Escape closes it, and focus returns to the button that opened it.
 */
export function PortfolioGrid({ items, categories }: { items: GridItem[]; categories: string[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<GridItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <div>
      {categories.length > 1 ? (
        <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`inline-flex min-h-9 items-center rounded-[8px] border px-3 text-sm transition-colors duration-150 ${
                filter === c ? "border-gold-muted bg-soft text-gold" : "border-line text-body-2 hover:border-line-strong hover:text-gold-bright"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((it, idx) => (
          <li key={it.slug} className="card overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setOpen(it);
                track("portfolio_item_open", { slug: it.slug, category: it.category });
              }}
              className="block w-full text-left"
              aria-label={`Open ${it.title}`}
            >
              <div className="flex aspect-[4/3] items-center justify-center border-b border-line bg-soft">
                <Image
                  src={it.image.src}
                  alt={it.image.alt}
                  width={it.image.width}
                  height={it.image.height}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  loading={idx < 3 ? "eager" : "lazy"}
                  className={`h-full w-full ${it.image.fit === "cover" ? "object-cover" : "object-contain"}`}
                />
              </div>
              <div className="p-5">
                <p className="t-meta">{it.category}</p>
                <h2 className="t-h2 mt-2">{it.title}</h2>
                <p className="t-small mt-2">{it.description}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(null);
        }}
        aria-labelledby="lightbox-title"
        className="m-auto max-h-[92dvh] w-[min(96vw,1100px)] overflow-auto rounded-[16px] border border-line-strong bg-elevated p-0 text-body backdrop:bg-black/80"
      >
        {open ? (
          <div className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="t-meta">{open.category}</p>
                <h2 id="lightbox-title" className="t-h2 mt-2">
                  {open.title}
                </h2>
              </div>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-line text-gold hover:border-line-strong">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            <div className="mt-6 flex items-center justify-center rounded-[12px] border border-line bg-soft">
              <Image
                src={open.image.src}
                alt={open.image.alt}
                width={open.image.width}
                height={open.image.height}
                sizes="96vw"
                className={`max-h-[60dvh] w-full ${open.image.fit === "cover" ? "object-cover" : "object-contain"}`}
              />
            </div>
            <p className="mt-6 max-w-2xl text-body">{open.description}</p>
            <dl className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              {open.clientName ? (
                <div>
                  <dt className="t-meta">Client</dt>
                  <dd>{open.clientName}</dd>
                </div>
              ) : null}
              {open.projectDate ? (
                <div>
                  <dt className="t-meta">Date</dt>
                  <dd>{open.projectDate}</dd>
                </div>
              ) : null}
              {open.verifiedOutcome ? (
                <div className="sm:col-span-2">
                  <dt className="t-meta">Outcome</dt>
                  <dd>{open.verifiedOutcome}</dd>
                </div>
              ) : null}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {open.imageCount > 1 ? (
                <Link href={`/india/portfolio/${open.slug}`} className="btn-secondary">
                  View all {open.imageCount} images
                </Link>
              ) : null}
              <Link href="/india/contact" className="btn-primary">
                Request a Restaurant Marketplace Audit
              </Link>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
