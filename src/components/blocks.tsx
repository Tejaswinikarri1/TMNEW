import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** Standard page width and vertical rhythm. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full px-5 sm:px-8 lg:px-12 2xl:px-20 ${className}`}>{children}</div>;
}

export function Band({ children, id, className = "", tone = "plain" }: { children: ReactNode; id?: string; className?: string; tone?: "plain" | "raised" | "tint" }) {
  return (
    <section id={id} className={`${tone === "raised" ? "border-y border-line bg-tint-a" : tone === "tint" ? "border-y border-line bg-tint-b" : ""} py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** A numbered section opener. The index numeral with a hairline is the site's signature detail. */
export function SectionHead({ index, title, intro, as: Tag = "h2" }: { index?: string; title: string; intro?: string; as?: "h1" | "h2" }) {
  return (
    <div className="mb-10 max-w-2xl">
      {index ? (
        <div className="mb-5 flex items-center gap-4">
          <span className="ledger-index">{index}</span>
          <span className="h-px w-16 bg-line-strong" aria-hidden />
        </div>
      ) : null}
      <Tag className="t-h2">{title}</Tag>
      {intro ? <p className="mt-4 text-body-2">{intro}</p> : null}
    </div>
  );
}

export function ItemList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 | 3 }) {
  const cols = columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <ul className={`grid gap-x-10 ${cols}`}>
      {items.map((it) => (
        <li key={it} className="flex items-baseline gap-3 border-t border-line py-3 text-body">
          <span className="h-px w-3 shrink-0 translate-y-[-4px] bg-gold-muted" aria-hidden />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ steps, cols }: { steps: { title: string; text: string }[]; cols?: number }) {
  const grid = cols === 3 ? "lg:grid-cols-3" : steps.length >= 5 ? "lg:grid-cols-3" : steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ol className={`grid gap-x-8 gap-y-8 sm:grid-cols-2 ${grid}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="border-t border-line-strong pt-4">
          <span className="ledger-index">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="t-h3 mt-3">{s.title}</h3>
          <p className="t-small mt-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function LinkCard({ href, title, text, meta }: { href: string; title: string; text: string; meta?: string }) {
  return (
    <Link
      href={href}
      className="card card-lift group flex h-full flex-col p-6 hover:bg-soft"
    >
      {meta ? <span className="ledger-index mb-4">{meta}</span> : null}
      <span className="t-h3">{title}</span>
      <span className="t-small mt-2 flex-1">{text}</span>
      <span className="mt-5 flex items-center gap-2 text-sm text-gold-muted transition-colors duration-150 group-hover:text-gold-bright">
        Read more <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
      </span>
    </Link>
  );
}

export function CtaBand({ heading, text, cta, href, secondary }: { heading: string; text: string; cta: string; href: string; secondary?: { label: string; href: string } }) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="card flex flex-col gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="t-h2">{heading}</h2>
            <p className="mt-4 text-body-2">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={href} className="btn-primary">
              {cta}
            </Link>
            {secondary ? (
              <Link href={secondary.href} className="btn-secondary">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

export type ArtKey = "growth" | "marketing" | "media" | "restaurant" | "analytics" | "contact" | "insights" | "markets";

export function PageHero({ crumbs, title, intro, children, art }: { crumbs?: ReactNode; title: string; intro?: string[]; children?: ReactNode; art?: ArtKey }) {
  const text = (
    <div>
      {crumbs}
      <h1 className="t-h1 enter mt-10 max-w-3xl">{title}</h1>
      {intro?.map((p, i) => (
        <p key={i} className="enter enter-2 mt-6 max-w-2xl text-lg leading-[1.7] text-body-2">
          {p}
        </p>
      ))}
      {children}
    </div>
  );
  return (
    <section className="border-b border-line pb-14 pt-10 sm:pb-20">
      <Container>
        {art ? (
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            {text}
            <div className="enter enter-2 hidden overflow-hidden rounded-[22px] border border-line-strong lg:block">
              <Image src={`/images/art/${art}.webp`} alt="" aria-hidden width={1536} height={1024} sizes="40vw" className="h-auto w-full" />
            </div>
          </div>
        ) : (
          text
        )}
      </Container>
    </section>
  );
}

/** Text on the left, a decorative brand graphic on the right, so wide screens are not left empty. */
export function Split({ children, art, flip = false }: { children: ReactNode; art: ArtKey; flip?: boolean }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-2" : ""}>{children}</div>
      <div className={`overflow-hidden rounded-[22px] border border-line-strong ${flip ? "lg:order-1" : ""}`}>
        <Image src={`/images/art/${art}.webp`} alt="" aria-hidden width={1536} height={1024} sizes="(min-width:1024px) 45vw, 100vw" className="h-auto w-full" />
      </div>
    </div>
  );
}
