"use client";

import { VOLUNTEER_WAYS } from "@/lib/content/volunteer";
import { VOLUNTEER_INQUIRY_INTEREST, inquirySchema } from "@/lib/validation/inquiry";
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

/**
 * Volunteer sign-up. Posts to the shared /api/inquiries pipeline with
 * interest "Volunteer"; the areas ticked are prepended to the message so
 * they arrive with it in the inbox and the admin inquiries list.
 */
export function VolunteerForm() {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } = useFormSubmit({
    endpoint: "/api/inquiries",
    schema: inquirySchema,
    buildPayload: (data) => {
      const areas = data.getAll("areas").map(String);
      const note = String(data.get("message") ?? "").trim();
      return {
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        organization: "",
        interest: VOLUNTEER_INQUIRY_INTEREST,
        message: note ? `${areas.length ? `Areas: ${areas.join("; ")}\n\n` : ""}${note}` : "",
      };
    },
  });

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-olive/30 bg-olive/10 p-6 text-navy">
        <p className="font-display text-xl uppercase">Thank you for raising your hand</p>
        <p className="mt-1 text-sm text-copy">I read every one of these and will be in touch soon. — Cody</p>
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
          <label htmlFor="volunteer-name" className={label}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="volunteer-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.name)}
            {...fieldA11yProps("volunteer-name", fieldErrors.name)}
          />
          {error("volunteer-name", fieldErrors.name)}
        </div>
        <div>
          <label htmlFor="volunteer-email" className={label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="volunteer-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.email)}
            {...fieldA11yProps("volunteer-email", fieldErrors.email)}
          />
          {error("volunteer-email", fieldErrors.email)}
        </div>
        <div className="sm:col-span-2 sm:max-w-[calc(50%-10px)]">
          <label htmlFor="volunteer-phone" className={label}>
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="volunteer-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.phone)}
            {...fieldA11yProps("volunteer-phone", fieldErrors.phone)}
          />
          {error("volunteer-phone", fieldErrors.phone)}
        </div>
      </div>

      <fieldset>
        <legend className={label}>
          How would you like to help? <span className="font-normal text-muted">(pick any)</span>
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {VOLUNTEER_WAYS.map(({ title: area }) => (
            <label
              key={area}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[4px] border border-line bg-white px-3 py-2 text-sm text-navy has-[:checked]:border-navy has-[:checked]:bg-paper"
            >
              <input type="checkbox" name="areas" value={area} className="h-4 w-4 accent-navy" />
              {area}
            </label>
          ))}
          <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[4px] border border-line bg-white px-3 py-2 text-sm text-navy has-[:checked]:border-navy has-[:checked]:bg-paper">
            <input type="checkbox" name="areas" value="Something else" className="h-4 w-4 accent-navy" />
            Something else
          </label>
        </div>
      </fieldset>

      <div>
        <label htmlFor="volunteer-message" className={label}>
          Tell me a little about yourself <span aria-hidden="true">*</span>
        </label>
        <p id="volunteer-message-hint" className="mt-0.5 text-xs text-muted">
          Your experience, what draws you to the mission, and when you&apos;re usually available.
        </p>
        <textarea
          id="volunteer-message"
          name="message"
          required
          rows={5}
          aria-describedby={fieldErrors.message ? "volunteer-message-hint volunteer-message-error" : "volunteer-message-hint"}
          aria-invalid={fieldErrors.message ? true : undefined}
          className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.message)}
        />
        {error("volunteer-message", fieldErrors.message)}
      </div>

      <TurnstileWidget ref={turnstileRef} action="inquiry" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton
        disabled={submitDisabled}
        submitting={status === "submitting"}
        idleLabel="I want to help"
        data-analytics-event="volunteer_signup"
      />
    </form>
  );
}
