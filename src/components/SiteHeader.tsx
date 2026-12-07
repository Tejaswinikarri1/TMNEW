"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

type Props = {
  links: NavLink[];
  cta: { label: string; href: string };
  /** Shown beside the logo on market pages. */
  market?: { id: "zambia" | "india"; name: string };
  /** Second row of links for the current market. Shown inside the same rounded box. */
  sub?: { label: string; href: string }[];
};

const isActive = (pathname: string, href: string, kids?: { href: string }[]) =>
  (kids ? kids.some((k) => pathname === k.href || pathname.startsWith(k.href + "/")) : false) || (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

/** A floating, rounded header. The menu sits in its own rounded box. Dropdowns open on hover, focus or click. */
export function SiteHeader({ links, cta, market, sub }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(null);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setMenuOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen, mobileOpen]);

  const open = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(label);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuOpen(null), 140);
  };

  const homeHref = market ? `/${market.id}` : "/";
  const itemCls = (active: boolean) =>
    `flex h-10 items-center gap-1.5 rounded-full px-4 text-[0.9375rem] transition-colors duration-150 ${
      active ? "bg-soft text-gold" : "text-body hover:bg-soft hover:text-gold-bright"
    }`;

  return (
    <header ref={barRef} className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-10 2xl:px-16">
      <div className="mx-auto w-full rounded-[22px] border border-line-strong bg-bg/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-3 sm:px-5">
        <div className="flex items-center gap-4">
          <Link href={homeHref} className="flex items-center gap-2.5 pl-0.5 text-gold" aria-label={market ? `TM Digital ${market.name} home` : "TM Digital home"}>
            <span aria-hidden className="grid h-10 w-12 shrink-0 place-items-center rounded-[10px] bg-black">
              <Image src="/images/logo-mark.webp" alt="" width={555} height={400} priority className="h-auto w-9" />
            </span>
            <span className="font-display text-[1.375rem] font-semibold leading-none tracking-[-0.01em]">TM Digital</span>
            {market ? <span className="t-meta">{market.name}</span> : null}
          </Link>
          {market ? (
            <Link href="/" className="t-small hidden border-l border-line pl-4 hover:text-gold-bright sm:inline">
              All markets
            </Link>
          ) : null}
        </div>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-line bg-elevated/70 p-1 lg:flex">
          {links.map((l) =>
            l.children ? (
              <div key={l.label} className="relative" onMouseEnter={() => open(l.label)} onMouseLeave={closeSoon}>
                <div className="flex items-center">
                  <Link href={l.href} aria-current={isActive(pathname, l.href, l.children) ? "page" : undefined} className={`${itemCls(isActive(pathname, l.href, l.children))} pr-1`}>
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${l.label} menu`}
                    aria-expanded={menuOpen === l.label}
                    aria-controls={`menu-${l.label}`}
                    onClick={() => setMenuOpen(menuOpen === l.label ? null : l.label)}
                    className="-ml-1 flex h-10 w-8 items-center justify-center rounded-full text-body hover:text-gold-bright"
                  >
                    <ChevronDown size={16} strokeWidth={1.75} aria-hidden className={`transition-transform duration-200 ${menuOpen === l.label ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {menuOpen === l.label ? (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                    <ul id={`menu-${l.label}`} className="w-72 rounded-[18px] border border-line-strong bg-elevated p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className={`block rounded-[12px] px-4 py-2.5 text-[0.9375rem] transition-colors duration-150 hover:bg-soft hover:text-gold-bright ${
                              pathname === c.href ? "bg-soft text-gold" : "text-body"
                            }`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link key={l.href} href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined} className={itemCls(isActive(pathname, l.href))}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href={cta.href} className="btn-primary btn-sm hidden !rounded-full sm:inline-flex">
            {cta.label}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-gold lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      {sub && sub.length > 0 ? (
        <nav aria-label={`${market?.name ?? "Section"} pages`} className="hidden border-t border-line px-3 py-2 sm:px-5 lg:block">
          <ul className="flex flex-nowrap items-center justify-between gap-x-0.5 overflow-x-auto [scrollbar-width:none]">
            {sub.map((l) => (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.78rem] transition-colors xl:px-3 xl:text-[0.8125rem] ${pathname === l.href ? "bg-soft text-gold" : "text-body-2 hover:bg-soft hover:text-gold-bright"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      </div>

      {mobileOpen ? (
        <nav id="mobile-nav" aria-label="Main" className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[22px] border border-line-strong bg-bg px-5 pb-6 pt-2 lg:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <Link href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined} className={`flex min-h-12 items-center ${isActive(pathname, l.href) ? "text-gold" : "text-body"}`}>
                  {l.label}
                </Link>
                {l.children ? (
                  <ul className="pb-3 pl-4">
                    {l.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="flex min-h-11 items-center text-body-2 hover:text-gold-bright">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            {sub && sub.length > 0 ? (
              <li className="border-b border-line">
                <p className="t-meta pb-1 pt-4">{market?.name}</p>
                <ul className="pb-3 pl-4">
                  {sub.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="flex min-h-11 items-center text-body-2 hover:text-gold-bright">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : null}
          </ul>
          <Link href={cta.href} className="btn-primary mt-5 w-full !rounded-full">
            {cta.label}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
