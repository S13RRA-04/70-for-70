"use client";

import Link from "next/link";
import { z } from "zod";
import {
  DISTRIBUTION_METHODS,
  PARTICIPATION_LEVELS,
  POPULATIONS_SERVED,
  RESOURCE_NETWORK_NAME,
  RESOURCE_PARTNER_ORG_TYPES,
} from "@/lib/content/resource-partners";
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

/** "Mission Partnership" is the closest existing inquiry topic; the message header marks these as network enrollments. */
const ENROLLMENT_INTEREST = "Mission Partnership" as const;

/**
 * The server validates with inquirySchema (and ignores the extra keys); this
 * stricter client schema adds the enrollment's own required fields, so a
 * missing organization or service area is caught before the round trip.
 */
const enrollmentSchema = inquirySchema.extend({
  organization: z.string().trim().min(1, "Organization name is required").max(200),
  orgType: z.string().trim().min(1, "Choose an organization type"),
  serviceArea: z.string().trim().min(1, "Tell us the area you serve").max(200),
});

function list(data: FormData, name: string): string[] {
  return data.getAll(name).map((value) => String(value)).filter(Boolean);
}

/**
 * Resource Access Network enrollment. Posts to /api/inquiries as "Mission
 * Partnership" with a "Resource Access Network enrollment" header in the
 * message, so enrollments stand out in the inbox and admin inquiries list.
 */
export function ResourcePartnerEnrollmentForm() {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } = useFormSubmit({
    endpoint: "/api/inquiries",
    schema: enrollmentSchema,
    buildPayload: (data) => {
      const orgType = String(data.get("orgType") ?? "");
      const serviceArea = String(data.get("serviceArea") ?? "").trim();
      const title = String(data.get("contactTitle") ?? "").trim();
      const levelId = String(data.get("level") ?? "");
      const level = PARTICIPATION_LEVELS.find((l) => l.id === levelId)?.name ?? "Not sure yet";
      const populations = list(data, "populations");
      const methods = list(data, "methods");
      const listPublicly = data.get("listPublicly") === "yes";
      const notes = String(data.get("notes") ?? "").trim();
      const header = [
        `${RESOURCE_NETWORK_NAME} enrollment`,
        `Organization type: ${orgType || "Not given"}`,
        `Service area: ${serviceArea || "Not given"}`,
        title && `Contact title: ${title}`,
        `Participation level: ${level}`,
        populations.length > 0 && `Populations served: ${populations.join(", ")}`,
        methods.length > 0 && `Distribution methods: ${methods.join(", ")}`,
        `May list publicly as a participant: ${listPublicly ? "Yes" : "No"}`,
      ]
        .filter(Boolean)
        .join("\n");
      return {
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        website: String(data.get("website") ?? ""),
        organization: String(data.get("organization") ?? ""),
        orgType,
        serviceArea,
        interest: ENROLLMENT_INTEREST,
        message: notes ? `${header}\n\n${notes}` : header,
      };
    },
  });

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-olive/30 bg-olive/10 p-6 text-navy">
        <p className="font-display text-xl uppercase">Welcome to the network</p>
        <p className="mt-1 text-sm text-copy">
          Thank you. We&apos;ll be in touch about printed materials and anything tailored to your organization. You can start with the digital kit right away.
        </p>
        <Link href="/resource-partners/kit" className="mt-4 inline-flex font-semibold text-help underline underline-offset-2 hover:text-help-dark">
          Open the distribution kit →
        </Link>
      </div>
    );
  }

  const label = "text-sm font-semibold text-navy";
  const optional = <span className="font-normal text-muted">(optional)</span>;
  const required = <span aria-hidden="true">*</span>;
  const error = (id: string, message?: string) =>
    message ? (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-700">
        {message}
      </p>
    ) : null;
  const legend = "text-sm font-semibold text-navy";
  const check = "flex items-start gap-2 text-sm text-copy";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-busy={status === "submitting"}>
      <HoneypotField id="companyWebsite" />

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-3 font-display text-lg uppercase text-navy">Your organization</legend>
        <div className="sm:col-span-2">
          <label htmlFor="rp-org" className={label}>
            Organization name {required}
          </label>
          <input id="rp-org" name="organization" type="text" autoComplete="organization" required maxLength={200} className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.organization)} {...fieldA11yProps("rp-org", fieldErrors.organization)} />
          {error("rp-org", fieldErrors.organization)}
        </div>
        <div>
          <label htmlFor="rp-type" className={label}>
            Organization type {required}
          </label>
          <select id="rp-type" name="orgType" defaultValue="" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.orgType)} {...fieldA11yProps("rp-type", fieldErrors.orgType)}>
            <option value="">Choose one</option>
            {RESOURCE_PARTNER_ORG_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {error("rp-type", fieldErrors.orgType)}
        </div>
        <div>
          <label htmlFor="rp-area" className={label}>
            Area you serve {required}
          </label>
          <input id="rp-area" name="serviceArea" type="text" required maxLength={200} placeholder="Madison County, AL" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.serviceArea)} {...fieldA11yProps("rp-area", fieldErrors.serviceArea)} />
          {error("rp-area", fieldErrors.serviceArea)}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="rp-website" className={label}>
            Website {optional}
          </label>
          <input id="rp-website" name="website" type="text" inputMode="url" maxLength={300} placeholder="https://" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.website)} {...fieldA11yProps("rp-website", fieldErrors.website)} />
          {error("rp-website", fieldErrors.website)}
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-3 font-display text-lg uppercase text-navy">Primary contact</legend>
        <div>
          <label htmlFor="rp-name" className={label}>
            Name {required}
          </label>
          <input id="rp-name" name="name" type="text" autoComplete="name" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.name)} {...fieldA11yProps("rp-name", fieldErrors.name)} />
          {error("rp-name", fieldErrors.name)}
        </div>
        <div>
          <label htmlFor="rp-title" className={label}>
            Title or role {optional}
          </label>
          <input id="rp-title" name="contactTitle" type="text" autoComplete="organization-title" maxLength={120} placeholder="Wellness coordinator" className={controlClassName(FORM_CONTROL_CLASS_COMPACT)} />
        </div>
        <div>
          <label htmlFor="rp-email" className={label}>
            Email {required}
          </label>
          <input id="rp-email" name="email" type="email" autoComplete="email" required className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.email)} {...fieldA11yProps("rp-email", fieldErrors.email)} />
          {error("rp-email", fieldErrors.email)}
        </div>
        <div>
          <label htmlFor="rp-phone" className={label}>
            Phone {optional}
          </label>
          <input id="rp-phone" name="phone" type="tel" autoComplete="tel" className={controlClassName(FORM_CONTROL_CLASS_COMPACT, fieldErrors.phone)} {...fieldA11yProps("rp-phone", fieldErrors.phone)} />
          {error("rp-phone", fieldErrors.phone)}
        </div>
      </fieldset>

      <fieldset>
        <legend className={legend}>Participation level</legend>
        <div className="mt-2 grid gap-2">
          {PARTICIPATION_LEVELS.map((level) => (
            <label key={level.id} className={check}>
              <input type="radio" name="level" value={level.id} className="mt-1 accent-olive" />
              <span>
                <span className="font-semibold text-navy">{level.name}</span> · {level.commitment}
              </span>
            </label>
          ))}
          <label className={check}>
            <input type="radio" name="level" value="" defaultChecked className="mt-1 accent-olive" />
            <span>Not sure yet</span>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className={legend}>Who you serve {optional}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {POPULATIONS_SERVED.map((population) => (
            <label key={population} className={check}>
              <input type="checkbox" name="populations" value={population} className="mt-1 accent-olive" />
              <span>{population}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={legend}>How you&apos;d share it {optional}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {DISTRIBUTION_METHODS.map((method) => (
            <label key={method} className={check}>
              <input type="checkbox" name="methods" value={method} className="mt-1 accent-olive" />
              <span>{method}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="rp-notes" className={label}>
          Anything else? {optional}
        </label>
        <p id="rp-notes-hint" className="mt-0.5 text-xs text-muted">
          Quantities of printed cards, an audience we don&apos;t list, or resources you think are missing.
        </p>
        <textarea id="rp-notes" name="notes" rows={4} maxLength={3000} aria-describedby="rp-notes-hint" className={controlClassName(FORM_CONTROL_CLASS_COMPACT)} />
      </div>

      <label className={check}>
        <input type="checkbox" name="listPublicly" value="yes" className="mt-1 accent-olive" />
        <span>For The 22 may name our organization publicly as a network participant. We never list anyone without this permission.</span>
      </label>

      <TurnstileWidget ref={turnstileRef} action="inquiry" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton disabled={submitDisabled} submitting={status === "submitting"} idleLabel="Join the network" data-analytics-event="resource_partner_enrollment" />
    </form>
  );
}
