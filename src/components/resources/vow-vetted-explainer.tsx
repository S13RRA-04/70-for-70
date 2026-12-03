import Image from "next/image";
import Link from "next/link";
import { VOW } from "@/lib/content/veteran-ops-watch";

/**
 * What the "Vetted by Veteran Ops Watch" card badge means. Every badge links
 * to `#vow-vetted`, so any page that renders badged DirectoryCards renders
 * this too. No hooks — server and client safe.
 */
export function VowVettedExplainer({ className = "" }: { className?: string }) {
  return (
    <aside
      id={VOW.explainerId}
      aria-labelledby={`${VOW.explainerId}-h`}
      className={`flex scroll-mt-24 flex-col items-start gap-5 rounded-xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8 ${className}`}
    >
      <a href={VOW.url} target="_blank" rel="noopener noreferrer" className="shrink-0" aria-label={`${VOW.name} (opens in a new tab)`}>
        <Image src={VOW.logoSrc} alt={`${VOW.name} logo`} width={112} height={112} className="h-28 w-28 rounded-full" />
      </a>
      <div className="flex flex-col gap-2">
        <h2 id={`${VOW.explainerId}-h`} className="font-display text-2xl uppercase text-navy">
          Vetted by {VOW.name}
        </h2>
        <p className="max-w-3xl text-base text-copy">
          Listings with the {VOW.name} badge are organizations VOW also lists. VOW&apos;s founder, {VOW.founder}, personally vets every
          organization VOW lists, by taking part in the organization&apos;s program, through a direct relationship with its leadership, or both.
        </p>
        <p className="max-w-3xl text-sm text-muted">
          {VOW.name} is an independent, veteran-owned directory. The badge reflects VOW&apos;s first-hand vetting, not a guarantee of
          services, eligibility, or availability. Every listing here, badged or not, also goes through{" "}
          <Link href="/standards" className="text-help underline underline-offset-2 hover:text-help-dark">For The 22&apos;s own review</Link>.{" "}
          <a href={VOW.url} target="_blank" rel="noopener noreferrer" className="text-help underline underline-offset-2 hover:text-help-dark">
            Visit {VOW.name}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </aside>
  );
}
