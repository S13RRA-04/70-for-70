"use client";

import { ROOTS_INQUIRY_INTERESTS, inquirySchema } from "@/lib/validation/inquiry";
import {
  controlClassName,
  fieldA11yProps,
  FormError,
  FormSubmitButton,
  HoneypotField,
  FORM_CONTROL_CLASS_COMPACT,
} from "@/components/forms/form-parts";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { useFormSubmit } from "@/components/forms/use-form-submit";

export type RootsInterest = (typeof ROOTS_INQUIRY_INTERESTS)[number];

/** Option text without the "ROOTS: " prefix the database stores for triage. */
const optionLabel = (interest: RootsInterest) => interest.replace(/^ROOTS: /, "");

/**
 * ROOTS inquiry form. Posts to the shared /api/inquiries pipeline (rate
 * limit, zod, honeypot, Turnstile, service-role insert). Collects only what
 * an adult needs to be contacted, never anything about a child.
 */
export function RootsInquiryForm({ defaultInterest }: { defaultInterest?: RootsInterest }) {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } = useFormSubmit({
    endpoint: "/api/inquiries",
    schema: inquirySchema,
    buildPayload: (data) => ({
      name: String(data.get("name") ?? ""),
      organization: String(data.get("organization") ?? ""),
      email: String(data.get("email") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
    }),
  });

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-roots bg-roots-tint p-6 text-navy">
        <p className="font-display text-xl uppercase">Thank you</p>
        <p className="mt-1 text-sm text-copy">We received your message and will follow up soon.</p>
      </div>
    );
  }

  const label = "text-sm font-semibold text-navy";
  const error = (id: string, message?: string) =>
    message ? (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-700">
        {message}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-busy={status === "submitting"}>
      <HoneypotField id="companyWebsite" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="roots-name" className={label}>
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="roots-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.name)}
            {...fieldA11yProps("roots-name", fieldErrors.name)}
          />
          {error("roots-name", fieldErrors.name)}
        </div>

        <div>
          <label htmlFor="roots-email" className={label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="roots-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.email)}
            {...fieldA11yProps("roots-email", fieldErrors.email)}
          />
          {error("roots-email", fieldErrors.email)}
        </div>

        <div>
          <label htmlFor="roots-organization" className={label}>
            School or organization <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="roots-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.organization)}
            {...fieldA11yProps("roots-organization", fieldErrors.organization)}
          />
          {error("roots-organization", fieldErrors.organization)}
        </div>

        <div>
          <label htmlFor="roots-interest" className={label}>
            I&apos;m reaching out as <span aria-hidden="true">*</span>
          </label>
          <select
            id="roots-interest"
            name="interest"
            required
            defaultValue={defaultInterest ?? ""}
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.interest)}
            {...fieldA11yProps("roots-interest", fieldErrors.interest)}
          >
            <option value="" disabled>
              Select one
            </option>
            {ROOTS_INQUIRY_INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {optionLabel(interest)}
              </option>
            ))}
          </select>
          {error("roots-interest", fieldErrors.interest)}
        </div>
      </div>

      <div>
        <label htmlFor="roots-message" className={label}>
          Message <span aria-hidden="true">*</span>
        </label>
        <p id="roots-message-hint" className="mt-0.5 text-xs text-muted">
          Please don&apos;t include students&apos; or children&apos;s names, health information, or other personal details.
        </p>
        <textarea
          id="roots-message"
          name="message"
          required
          rows={5}
          aria-describedby={fieldErrors.message ? "roots-message-hint roots-message-error" : "roots-message-hint"}
          aria-invalid={fieldErrors.message ? true : undefined}
          className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.message)}
        />
        {error("roots-message", fieldErrors.message)}
      </div>

      <TurnstileWidget ref={turnstileRef} action="inquiry" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton
        disabled={submitDisabled}
        submitting={status === "submitting"}
        idleLabel="Send to ROOTS"
        data-analytics-event="roots_inquiry"
      />
    </form>
  );
}
