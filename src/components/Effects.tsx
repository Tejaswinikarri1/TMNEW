"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/** Eased wheel scrolling, reveal on scroll and smooth in-page anchors. Everything is off for reduced motion. */
export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -80 }); history.pushState(null, "", url.hash); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); document.removeEventListener("click", onClick); };
  }, []);

  useEffect(() => {
    // Tag the visible building blocks of every page so each one appears as it is scrolled to.
    const main = document.getElementById("main");
    if (main) {
      const SEL = "h2, h3, h4, p, li, .card, figure, [role=region], table, form, .reveal";
      const all = Array.from(main.querySelectorAll<HTMLElement>(SEL));
      const leaf = all.filter((el) => {
        if (el.closest(".enter, [aria-roledescription=carousel], .no-reveal, dialog, nav")) return false;
        const p = el.parentElement?.closest(SEL);
        return !p || !main.contains(p);
      });
      const counters = new Map<Element, number>();
      leaf.forEach((el) => {
        if (el.hasAttribute("data-reveal")) return;
        const par = el.parentElement as Element;
        const n = counters.get(par) ?? 0;
        counters.set(par, n + 1);
        el.setAttribute("data-reveal", "");
        el.style.setProperty("--d", `${Math.min(n, 7) * 70}ms`);
      });
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  return <div className="progress-bar" aria-hidden />;
}
