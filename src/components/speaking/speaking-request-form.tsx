"use client";

import { z } from "zod";
import { AUDIENCE_SIZES, SPEAKING_FORMATS, TALKS } from "@/lib/content/speaking";
import { inquirySchema } from "@/lib/validation/inquiry";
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

/** The server validates with inquirySchema (ignoring extra keys); the client also requires the organization and event date. */
const speakingSchema = inquirySchema.extend({
  organization: z.string().trim().min(1, "Organization is required").max(200),
  eventDate: z.string().trim().min(1, "Give a date, or a rough timeframe"),
});

/**
 * Speaking request. Posts to /api/inquiries as "Other" with a "Speaking
 * request" header (event, date, place, audience, format, talk) at the top of
 * the message, so requests stand out in the inbox and admin inquiries list.
 */
export function SpeakingRequestForm() {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } = useFormSubmit({
    endpoint: "/api/inquiries",
    schema: speakingSchema,
    buildPayload: (data) => {
      const get = (name: string) => String(data.get(name) ?? "").trim();
      const talk = TALKS.find((t) => t.id === get("talk"))?.title ?? "Open to suggestions";
      const header = [
        "Speaking request",
        get("eventName") && `Event: ${get("eventName")}`,
        `Date: ${get("eventDate") || "Not given"}`,
        get("location") && `Location: ${get("location")}`,
        get("format") && `Format: ${get("format")}`,
        get("audienceSize") && `Audience size: ${get("audienceSize")}`,
        `Talk: ${talk}`,
      ]
        .filter(Boolean)
        .join("\n");
      const notes = get("notes");
      return {
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        website: get("website"),
        organization: get("organization"),
        eventDate: get("eventDate"),
        interest: "Other" as const,
        message: notes ? `${header}\n\n${notes}` : header,
      };
    },
  });

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-navy/20 bg-navy/5 p-6 text-navy">
        <p className="font-display text-xl uppercase">Request received</p>
        <p className="mt-1 text-sm text-copy">Thank you for the invitation. I&apos;ll reply personally about availability. — Cody</p>
      </div>
    );
  }

  const label = "text-sm font-semibold text-navy";
  const optional = <span className="font-normal text-muted">(optional)</span>;
  const required = <span aria-hidden="true">*</span>;
  const control = (error?: string) => controlClassName(FORM_CONTROL_CLASS_COMPACT, error);
  const error = (id: string, message?: string) =>
    message ? (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-700">
        {message}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-busy={status === "submitting"}>
      <HoneypotField id="spk-companyWebsite" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="spk-name" className={label}>
            Your name {required}
          </label>
          <input id="spk-name" name="name" type="text" autoComplete="name" required className={control(fieldErrors.name)} {...fieldA11yProps("spk-name", fieldErrors.name)} />
          {error("spk-name", fieldErrors.name)}
        </div>
        <div>
          <label htmlFor="spk-email" className={label}>
            Email {required}
          </label>
          <input id="spk-email" name="email" type="email" autoComplete="email" required className={control(fieldErrors.email)} {...fieldA11yProps("spk-email", fieldErrors.email)} />
          {error("spk-email", fieldErrors.email)}
        </div>
        <div>
          <label htmlFor="spk-org" className={label}>
            Organization {required}
          </label>
          <input id="spk-org" name="organization" type="text" autoComplete="organization" required maxLength={200} className={control(fieldErrors.organization)} {...fieldA11yProps("spk-org", fieldErrors.organization)} />
          {error("spk-org", fieldErrors.organization)}
        </div>
        <div>
          <label htmlFor="spk-phone" className={label}>
            Phone {optional}
          </label>
          <input id="spk-phone" name="phone" type="tel" autoComplete="tel" className={control(fieldErrors.phone)} {...fieldA11yProps("spk-phone", fieldErrors.phone)} />
          {error("spk-phone", fieldErrors.phone)}
        </div>
        <div>
          <label htmlFor="spk-event" className={label}>
            Event name {optional}
          </label>
          <input id="spk-event" name="eventName" type="text" maxLength={200} className={control()} />
        </div>
        <div>
          <label htmlFor="spk-date" className={label}>
            Date or timeframe {required}
          </label>
          <input id="spk-date" name="eventDate" type="text" required maxLength={120} placeholder="March 12, or spring 2027" className={control(fieldErrors.eventDate)} {...fieldA11yProps("spk-date", fieldErrors.eventDate)} />
          {error("spk-date", fieldErrors.eventDate)}
        </div>
        <div>
          <label htmlFor="spk-location" className={label}>
            Location {optional}
          </label>
          <input id="spk-location" name="location" type="text" maxLength={200} placeholder="Huntsville, AL, or virtual" className={control()} />
        </div>
        <div>
          <label htmlFor="spk-size" className={label}>
            Expected audience {optional}
          </label>
          <select id="spk-size" name="audienceSize" defaultValue="" className={control()}>
            <option value="">Choose one</option>
            {AUDIENCE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="spk-format" className={label}>
            Format {optional}
          </label>
          <select id="spk-format" name="format" defaultValue="" className={control()}>
            <option value="">Choose one</option>
            {SPEAKING_FORMATS.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="spk-talk" className={label}>
            Talk {optional}
          </label>
          <select id="spk-talk" name="talk" defaultValue="" className={control()}>
            <option value="">Open to suggestions</option>
            {TALKS.map((talk) => (
              <option key={talk.id} value={talk.id}>
                {talk.title}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="spk-website" className={label}>
            Event or organization website {optional}
          </label>
          <input id="spk-website" name="website" type="text" inputMode="url" maxLength={300} placeholder="https://" className={control(fieldErrors.website)} {...fieldA11yProps("spk-website", fieldErrors.website)} />
          {error("spk-website", fieldErrors.website)}
        </div>
      </div>

      <div>
        <label htmlFor="spk-notes" className={label}>
          Tell us about your audience {optional}
        </label>
        <textarea id="spk-notes" name="notes" rows={4} maxLength={3000} placeholder="Who they are, what you hope they take away, anything we should know." className={control()} />
      </div>

      <TurnstileWidget ref={turnstileRef} action="inquiry" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton disabled={submitDisabled} submitting={status === "submitting"} idleLabel="Request Cody as a speaker" data-analytics-event="speaking_request" />
    </form>
  );
}
