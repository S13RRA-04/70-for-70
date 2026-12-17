"use client";

import { AMBASSADOR_CONNECTIONS } from "@/lib/content/ambassadors";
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
 * Ambassador application. Posts to /api/inquiries as "Volunteer" with an
 * "Ambassador application" header in the message (location, connection to
 * the mission, who referred them), so these stand out in the inbox and the
 * admin inquiries list, as Founding Team interest does.
 */
export function AmbassadorForm() {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } = useFormSubmit({
    endpoint: "/api/inquiries",
    schema: inquirySchema,
    buildPayload: (data) => {
      const location = String(data.get("location") ?? "").trim();
      const connection = String(data.get("connection") ?? "");
      const referredBy = String(data.get("referredBy") ?? "").trim();
      const note = String(data.get("message") ?? "").trim();
      const header = [
        "Ambassador application",
        location && `Based in: ${location}`,
        connection && `Connection: ${connection}`,
        referredBy && `Referred by: ${referredBy}`,
      ]
        .filter(Boolean)
        .join("\n");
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
        <p className="font-display text-xl uppercase">Thank you for stepping up</p>
        <p className="mt-1 text-sm text-copy">I read every application personally and will reach out to talk next steps. — Cody</p>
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
          <label htmlFor="amb-name" className={label}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input id="amb-name" name="name" type="text" autoComplete="name" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.name)} {...fieldA11yProps("amb-name", fieldErrors.name)} />
          {error("amb-name", fieldErrors.name)}
        </div>
        <div>
          <label htmlFor="amb-email" className={label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="amb-email" name="email" type="email" autoComplete="email" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.email)} {...fieldA11yProps("amb-email", fieldErrors.email)} />
          {error("amb-email", fieldErrors.email)}
        </div>
        <div>
          <label htmlFor="amb-phone" className={label}>
            Phone {optional}
          </label>
          <input id="amb-phone" name="phone" type="tel" autoComplete="tel" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.phone)} {...fieldA11yProps("amb-phone", fieldErrors.phone)} />
          {error("amb-phone", fieldErrors.phone)}
        </div>
        <div>
          <label htmlFor="amb-location" className={label}>
            City and state
          </label>
          <input id="amb-location" name="location" type="text" autoComplete="address-level2" maxLength={120} placeholder="Huntsville, AL" className={controlClassName(FORM_CONTROL_CLASS_COMPACT)} />
        </div>
        <div>
          <label htmlFor="amb-connection" className={label}>
            Your connection to the mission
          </label>
          <select id="amb-connection" name="connection" defaultValue="" className={controlClassName(FORM_CONTROL_CLASS_COMPACT)}>
            <option value="">Choose one</option>
            {AMBASSADOR_CONNECTIONS.map((connection) => (
              <option key={connection} value={connection}>
                {connection}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="amb-website" className={label}>
            Social media or website {optional}
          </label>
          <input id="amb-website" name="website" type="text" inputMode="url" maxLength={300} placeholder="@handle or https://" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.website)} {...fieldA11yProps("amb-website", fieldErrors.website)} />
          {error("amb-website", fieldErrors.website)}
        </div>
        <div className="sm:col-span-2 sm:max-w-[calc(50%-10px)]">
          <label htmlFor="amb-referred" className={label}>
            Referred by {optional}
          </label>
          <input id="amb-referred" name="referredBy" type="text" maxLength={200} placeholder="A person or organization" className={controlClassName(FORM_CONTROL_CLASS_COMPACT)} />
        </div>
      </div>

      <div>
        <label htmlFor="amb-message" className={label}>
          Why do you want to be an ambassador? <span aria-hidden="true">*</span>
        </label>
        <p id="amb-message-hint" className="mt-0.5 text-xs text-muted">
          What draws you to the mission, and the groups or places in your community you could reach.
        </p>
        <textarea
          id="amb-message"
          name="message"
          required
          rows={5}
          aria-describedby={fieldErrors.message ? "amb-message-hint amb-message-error" : "amb-message-hint"}
          aria-invalid={fieldErrors.message ? true : undefined}
          className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.message)}
        />
        {error("amb-message", fieldErrors.message)}
      </div>

      <TurnstileWidget ref={turnstileRef} action="inquiry" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton disabled={submitDisabled} submitting={status === "submitting"} idleLabel="Apply to be an ambassador" data-analytics-event="ambassador_application" />
    </form>
  );
}
