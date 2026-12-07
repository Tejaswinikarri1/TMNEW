import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Container } from "@/components/blocks";
import { CORPORATE_NAV } from "@/lib/site";

export const metadata = { title: "Page not found | TM Digital", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader links={CORPORATE_NAV} cta={{ label: "Request an Audit", href: "/contact" }} />
      <main id="main" className="py-24 sm:py-32">
        <Container>
          <p className="t-meta">404</p>
          <h1 className="t-h1 mt-4">This page does not exist</h1>
          <p className="t-lead mt-6">The link may be old or mistyped. Start from the home page or pick a market.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              TM Digital home
            </Link>
            <Link href="/zambia" className="btn-secondary">
              Zambia
            </Link>
            <Link href="/india" className="btn-secondary">
              India
            </Link>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
