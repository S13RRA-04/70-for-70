"use client";

import { DIRECTOR_ROLES, FIRST_POSITIONS } from "@/lib/content/founding-team";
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

const ROLE_OPTIONS = [
  ...FIRST_POSITIONS.map((p) => p.title),
  ...DIRECTOR_ROLES.map((r) => r.title),
  "Not sure yet",
];

/**
 * Founding team interest form. Posts to /api/inquiries as "Volunteer" with
 * a "Founding team:" header in the message (role, and who referred them),
 * so these stand out in the inbox and the admin inquiries list.
 */
export function FoundingTeamForm({ defaultRole }: { defaultRole?: string }) {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } = useFormSubmit({
    endpoint: "/api/inquiries",
    schema: inquirySchema,
    buildPayload: (data) => {
      const role = String(data.get("role") ?? "");
      const referredBy = String(data.get("referredBy") ?? "").trim();
      const note = String(data.get("message") ?? "").trim();
      const header = [`Founding team: ${role || "Not sure yet"}`, referredBy && `Referred by: ${referredBy}`].filter(Boolean).join("\n");
      return {
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        website: String(data.get("website") ?? ""),
        organization: "",
        interest: VOLUNTEER_INQUIRY_INTEREST,
        message: note ? `${header}\n\n${note}` : "",
      };
    },
  });

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-olive/30 bg-olive/10 p-6 text-navy">
        <p className="font-display text-xl uppercase">Thank you</p>
        <p className="mt-1 text-sm text-copy">I&apos;ll read this personally and reach out to set up a conversation. — Cody</p>
      </div>
    );
  }

  const label = "text-sm font-semibold text-navy";
  const optional = <span className="font-normal text-muted">(optional)</span>;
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
          <label htmlFor="ft-name" className={label}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input id="ft-name" name="name" type="text" autoComplete="name" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.name)} {...fieldA11yProps("ft-name", fieldErrors.name)} />
          {error("ft-name", fieldErrors.name)}
        </div>
        <div>
          <label htmlFor="ft-email" className={label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="ft-email" name="email" type="email" autoComplete="email" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.email)} {...fieldA11yProps("ft-email", fieldErrors.email)} />
          {error("ft-email", fieldErrors.email)}
        </div>
        <div>
          <label htmlFor="ft-phone" className={label}>
            Phone {optional}
          </label>
          <input id="ft-phone" name="phone" type="tel" autoComplete="tel" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.phone)} {...fieldA11yProps("ft-phone", fieldErrors.phone)} />
          {error("ft-phone", fieldErrors.phone)}
        </div>
        <div>
          <label htmlFor="ft-website" className={label}>
            LinkedIn or website {optional}
          </label>
          <input id="ft-website" name="website" type="url" inputMode="url" placeholder="https://" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.website)} {...fieldA11yProps("ft-website", fieldErrors.website)} />
          {error("ft-website", fieldErrors.website)}
        </div>
        <div>
          <label htmlFor="ft-role" className={label}>
            Role you&apos;re interested in
          </label>
          <select id="ft-role" name="role" defaultValue={defaultRole && ROLE_OPTIONS.includes(defaultRole) ? defaultRole : "Not sure yet"} className={controlClassName(FORM_CONTROL_CLASS_COMPACT)}>
            {ROLE_OPTIONS.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ft-referred" className={label}>
            Referred by {optional}
          </label>
          <input id="ft-referred" name="referredBy" type="text" maxLength={200} placeholder="A person or organization" className={controlClassName(FORM_CONTROL_CLASS_COMPACT)} />
        </div>
      </div>

      <div>
        <label htmlFor="ft-message" className={label}>
          Tell me about yourself <span aria-hidden="true">*</span>
        </label>
        <p id="ft-message-hint" className="mt-0.5 text-xs text-muted">
          Relevant experience, why this mission matters to you, and how much time you can give.
        </p>
        <textarea
          id="ft-message"
          name="message"
          required
          rows={6}
          aria-describedby={fieldErrors.message ? "ft-message-hint ft-message-error" : "ft-message-hint"}
          aria-invalid={fieldErrors.message ? true : undefined}
          className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.message)}
        />
        {error("ft-message", fieldErrors.message)}
      </div>

      <TurnstileWidget ref={turnstileRef} action="inquiry" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton disabled={submitDisabled} submitting={status === "submitting"} idleLabel="Express interest" data-analytics-event="founding_team_interest" />
    </form>
  );
}
