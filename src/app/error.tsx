"use client";

import { Container } from "@/components/blocks";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="py-24 sm:py-32">
      <Container>
        <h1 className="t-h1">Something went wrong</h1>
        <p className="t-lead mt-6">The page could not load. Try again, and if it keeps happening please contact us.</p>
        <button type="button" onClick={reset} className="btn-primary mt-10">
          Try again
        </button>
      </Container>
    </main>
  );
}
