import { ArrowRight } from "lucide-react";

const STEPS = [
  { t: "Attention", d: "Customers find and notice your business." },
  { t: "Leads", d: "Interest becomes enquiries, calls and messages." },
  { t: "Conversion", d: "Enquiries become paying customers." },
  { t: "Growth", d: "Repeat customers and a stronger business." },
];

/** The growth journey as four connected steps. Reads left to right on wide screens and as a 2 by 2 grid on phones. */
export function Journey() {
  return (
    <ol aria-label="The growth journey" className="grid grid-cols-2 gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-4">
      {STEPS.map((s, i) => (
        <li key={s.t} className="contents">
          <div className="card flex flex-col p-5 sm:p-6">
            <span className="ledger-index">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-gold sm:text-xl">{s.t}</span>
            <span className="t-small mt-2">{s.d}</span>
          </div>
          {i < STEPS.length - 1 ? (
            <span aria-hidden className="hidden items-center text-gold-muted lg:flex">
              <ArrowRight size={22} strokeWidth={1.5} />
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
