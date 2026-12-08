"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CHECK_IN_AUDIENCES,
  CHECK_IN_DIRECTORY_WHO,
  CHECK_IN_RECOMMENDATIONS,
  PHQ9_ATTRIBUTION,
  PHQ9_ITEMS,
  PHQ9_OPTIONS,
  PHQ9_PROMPT,
  PHQ9_SAFETY_ITEM,
  phq9Band,
  phq9Score,
  type CheckInAudience,
} from "@/lib/content/depression-check-in";

/** The public fields a suggestion card needs — built server-side from the published directory. */
export interface CheckInResource {
  id: string;
  name: string;
  summary: string;
  url: string;
  startLabel?: string;
}

const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border-[1.5px] px-[18px] text-sm font-bold";
const crisisBtn = `${btn} border-purpose bg-purpose text-white`;

function CrisisPanel({ urgent }: { urgent: boolean }) {
  return (
    <div
      role={urgent ? "alert" : undefined}
      className={urgent ? "flex flex-col gap-3 rounded-xl border-2 border-purpose bg-white p-6" : "flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg bg-[#efeaf5] px-5 py-3 text-sm"}
    >
      {urgent ? (
        <>
          <h2 className="font-display text-2xl uppercase text-navy">You don&apos;t have to carry this alone</h2>
          <p className="text-base text-copy">
            You said you&apos;ve had thoughts of being better off dead or of hurting yourself. Please talk to someone now. It&apos;s free,
            confidential, and open 24/7. Veterans, service members, and their families can press 1 for responders who understand service.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href="tel:988" className={crisisBtn}>Call 988, press 1</a>
            <a href="sms:838255" className={`${btn} border-purpose bg-white text-purpose`}>Text 838255</a>
            <a href="tel:911" className={`${btn} border-navy bg-white text-navy`}>In danger now? Call 911</a>
          </div>
          <Link href="/crisis" className="text-sm font-bold text-help underline underline-offset-2 hover:text-help-dark">
            More crisis lines, including first responder lines
          </Link>
        </>
      ) : (
        <>
          <strong className="text-navy">In crisis right now?</strong>
          <span>
            Call <a href="tel:988" className="font-bold text-purpose underline underline-offset-2">988, press 1</a>, text{" "}
            <a href="sms:838255" className="font-bold text-purpose underline underline-offset-2">838255</a>, or call 911.
          </span>
        </>
      )}
    </div>
  );
}

function SuggestionCard({ resource }: { resource: CheckInResource }) {
  return (
    <li className="flex flex-col gap-2 rounded-lg border border-line bg-white p-5">
      <strong className="text-[17px] leading-tight text-navy">{resource.name}</strong>
      <span className="text-[15px] text-copy">{resource.summary}</span>
      {resource.startLabel && <span className="text-sm font-semibold text-navy">{resource.startLabel}</span>}
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm font-bold">
        <Link href={`/resources/${resource.id}`} className="text-help underline underline-offset-2 hover:text-help-dark">
          Learn more<span className="sr-only"> about {resource.name}</span>
        </Link>
        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="text-help underline underline-offset-2 hover:text-help-dark">
          Visit site<span className="sr-only"> for {resource.name} (opens in a new tab)</span>
          <span aria-hidden="true"> ↗</span>
        </a>
      </div>
    </li>
  );
}

/**
 * Private PHQ-9 check-in. Everything stays in component state: nothing is
 * sent, stored, or tracked, so closing the tab erases it.
 */
export function DepressionCheckIn({ resources }: { resources: Record<string, CheckInResource> }) {
  const [audience, setAudience] = useState<CheckInAudience | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() => PHQ9_ITEMS.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const resultsRef = useRef<HTMLElement>(null);

  const answeredCount = answers.filter((value) => value !== null).length;
  const complete = answeredCount === PHQ9_ITEMS.length;
  const safetyFlag = (answers[PHQ9_SAFETY_ITEM] ?? 0) > 0;

  useEffect(() => {
    if (submitted) resultsRef.current?.focus();
  }, [submitted]);

  function answer(index: number, value: number) {
    setAnswers((current) => current.map((existing, i) => (i === index ? value : existing)));
  }

  function reset() {
    setAnswers(PHQ9_ITEMS.map(() => null));
    setAudience(null);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const score = complete ? phq9Score(answers as number[]) : null;
  const band = score !== null ? phq9Band(score) : null;
  const recs = CHECK_IN_RECOMMENDATIONS[audience ?? "other"];
  const pick = (ids: readonly string[]) => ids.map((id) => resources[id]).filter((r): r is CheckInResource => Boolean(r));
  const talk = pick(recs.talk);
  const care = pick(recs.care);
  const groups = band?.leadWithCare
    ? [{ title: "Counseling and care", items: care }, { title: "Someone to talk to", items: talk }]
    : [{ title: "Someone to talk to", items: talk }, { title: "Counseling and care", items: care }];
  const who = CHECK_IN_DIRECTORY_WHO[audience ?? "other"];
  const directoryHref = `/resources?need=mental${who ? `&who=${who}` : ""}`;

  if (submitted && score !== null && band) {
    return (
      <section ref={resultsRef} tabIndex={-1} aria-labelledby="check-in-results-h" className="flex flex-col gap-6 outline-none">
        {safetyFlag && <CrisisPanel urgent />}

        <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-impact">Your check-in</p>
          <h2 id="check-in-results-h" className="font-display text-[clamp(30px,4vw,44px)] uppercase leading-none text-navy">
            {band.label}
          </h2>
          <p className="text-sm font-semibold text-muted">Score: {score} of 27</p>
          <p className="max-w-3xl text-lg text-copy">{band.meaning}</p>
          <p className="max-w-3xl text-base text-copy">{band.nextStep}</p>
          <p className="max-w-3xl text-sm text-muted">
            This is a screening, not a diagnosis. Only a doctor or mental health professional can diagnose depression. Consider sharing
            your answers with one.
          </p>
        </div>

        {groups.map((group) =>
          group.items.length > 0 ? (
            <section key={group.title} aria-label={group.title} className="flex flex-col gap-3">
              <h3 className="font-display text-2xl uppercase text-navy">{group.title}</h3>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-4">
                {group.items.map((resource) => <SuggestionCard key={resource.id} resource={resource} />)}
              </ul>
            </section>
          ) : null,
        )}

        <div className="flex flex-wrap gap-2.5">
          <Link href={directoryHref} className={`${btn} border-navy bg-navy text-white hover:bg-navy-hover`}>
            See all mental health programs <span aria-hidden="true">→</span>
          </Link>
          <button type="button" onClick={reset} className={`${btn} border-navy bg-white text-navy hover:bg-paper`}>
            Start over
          </button>
        </div>

        {!safetyFlag && <CrisisPanel urgent={false} />}
      </section>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (complete) setSubmitted(true);
      }}
      className="flex flex-col gap-6"
    >
      <CrisisPanel urgent={false} />

      <fieldset className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6">
        <legend className="px-1 font-bold text-navy">Who is this check-in for? <span className="font-normal text-muted">(optional, for better suggestions)</span></legend>
        <div className="flex flex-wrap gap-2">
          {CHECK_IN_AUDIENCES.map((option) => (
            <label
              key={option.id}
              className={`cursor-pointer rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-help ${
                audience === option.id ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              <input
                type="radio"
                name="audience"
                value={option.id}
                checked={audience === option.id}
                onChange={() => setAudience(option.id)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-4">
        <p className="text-lg font-bold text-navy">{PHQ9_PROMPT}</p>
        <ol className="flex flex-col gap-4">
          {PHQ9_ITEMS.map((item, index) => (
            <li key={item}>
              <fieldset className="flex flex-col gap-3 rounded-xl border border-line bg-white p-5">
                <legend className="sr-only">
                  Question {index + 1} of {PHQ9_ITEMS.length}: {item}
                </legend>
                <p aria-hidden="true" className="text-base font-semibold text-navy">
                  <span className="text-muted">{index + 1}.</span> {item}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PHQ9_OPTIONS.map((option) => {
                    const selected = answers[index] === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex min-h-11 cursor-pointer items-center justify-center rounded-[4px] border-[1.5px] px-3 py-2 text-center text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-help ${
                          selected ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`phq9-${index}`}
                          value={option.value}
                          checked={selected}
                          onChange={() => answer(index, option.value)}
                          className="sr-only"
                        />
                        {option.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {index === PHQ9_SAFETY_ITEM && safetyFlag && (
                <div className="mt-4">
                  <CrisisPanel urgent />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={!complete}
          className={`${btn} border-navy bg-navy text-white hover:bg-navy-hover disabled:cursor-not-allowed disabled:opacity-50`}
        >
          See my results
        </button>
        <span className="text-sm text-muted" aria-live="polite">
          {complete ? "All 9 answered." : `${answeredCount} of ${PHQ9_ITEMS.length} answered`}
        </span>
      </div>

      <p className="text-xs text-muted">{PHQ9_ATTRIBUTION}</p>
    </form>
  );
}
