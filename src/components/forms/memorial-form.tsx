"use client";

import {
  controlClassName,
  Field,
  fieldA11yProps,
  FORM_CONTROL_CLASS,
  FormError,
  FormSubmitButton,
  FormSuccess,
  HoneypotField,
} from "@/components/forms/form-parts";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { useFormSubmit } from "@/components/forms/use-form-submit";
import {
  MEMORIAL_BIO_MAX,
  MEMORIAL_SERVICE_LABELS,
  MEMORIAL_SERVICE_TYPES,
  memorialSchema,
} from "@/lib/validation/memorial";

function yearOrUndefined(value: FormDataEntryValue | null): number | undefined {
  const text = String(value ?? "").trim();
  return text === "" ? undefined : Number(text);
}

/**
 * The /memorial submission form. Posts to /api/memorials, which stores the
 * entry unapproved — it only appears on the wall once reviewed at
 * /admin/memorials. Same anti-spam stack (honeypot, minimum fill time,
 * per-IP rate limit, Turnstile) as every other public form.
 */
export function MemorialForm() {
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } =
    useFormSubmit({
      endpoint: "/api/memorials",
      schema: memorialSchema,
      buildPayload: (data) => ({
        honoreeName: String(data.get("honoreeName") ?? ""),
        serviceType: String(data.get("serviceType") ?? ""),
        serviceDetail: String(data.get("serviceDetail") ?? ""),
        hometown: String(data.get("hometown") ?? ""),
        birthYear: yearOrUndefined(data.get("birthYear")),
        deathYear: yearOrUndefined(data.get("deathYear")),
        bio: String(data.get("bio") ?? ""),
        rememberedBy: String(data.get("rememberedBy") ?? ""),
        submitterName: String(data.get("submitterName") ?? ""),
        submitterEmail: String(data.get("submitterEmail") ?? ""),
        consent: data.get("consent") === "on",
      }),
    });

  if (status === "success") {
    return (
      <FormSuccess title="Thank you for sharing them with us">
        We read every name before it goes on the wall, and we may email you first if we have a question. If today is
        heavy, you don&apos;t have to carry it alone: call or text 988 (veterans, press 1) any time.
      </FormSuccess>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8" aria-busy={status === "submitting"}>
      <HoneypotField id="memorial-companyWebsite" />

      <fieldset className="space-y-5">
        <legend className="font-display text-2xl uppercase text-navy">Who you&apos;re honoring</legend>

        <Field id="memorial-honoreeName" label="Their full name" error={fieldErrors.honoreeName}>
          <input
            id="memorial-honoreeName"
            name="honoreeName"
            type="text"
            required
            maxLength={120}
            autoComplete="off"
            className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.honoreeName)}
            {...fieldA11yProps("memorial-honoreeName", fieldErrors.honoreeName)}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="memorial-serviceType" label="They served as" error={fieldErrors.serviceType}>
            <select
              id="memorial-serviceType"
              name="serviceType"
              required
              defaultValue=""
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.serviceType)}
              {...fieldA11yProps("memorial-serviceType", fieldErrors.serviceType)}
            >
              <option value="" disabled>
                Choose one
              </option>
              {MEMORIAL_SERVICE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {MEMORIAL_SERVICE_LABELS[type]}
                </option>
              ))}
            </select>
          </Field>

          <Field id="memorial-serviceDetail" label="Branch, unit, or agency" optional error={fieldErrors.serviceDetail}>
            <input
              id="memorial-serviceDetail"
              name="serviceDetail"
              type="text"
              maxLength={160}
              placeholder="U.S. Army, 101st Airborne · Huntsville Fire & Rescue"
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.serviceDetail)}
              {...fieldA11yProps("memorial-serviceDetail", fieldErrors.serviceDetail)}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <Field id="memorial-hometown" label="Hometown" optional error={fieldErrors.hometown}>
            <input
              id="memorial-hometown"
              name="hometown"
              type="text"
              maxLength={120}
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.hometown)}
              {...fieldA11yProps("memorial-hometown", fieldErrors.hometown)}
            />
          </Field>
          <Field id="memorial-birthYear" label="Year born" optional error={fieldErrors.birthYear}>
            <input
              id="memorial-birthYear"
              name="birthYear"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{4}"
              maxLength={4}
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.birthYear)}
              {...fieldA11yProps("memorial-birthYear", fieldErrors.birthYear)}
            />
          </Field>
          <Field id="memorial-deathYear" label="Year lost" optional error={fieldErrors.deathYear}>
            <input
              id="memorial-deathYear"
              name="deathYear"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{4}"
              maxLength={4}
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.deathYear)}
              {...fieldA11yProps("memorial-deathYear", fieldErrors.deathYear)}
            />
          </Field>
        </div>

        <div>
          <Field id="memorial-bio" label="Tell us about them" error={fieldErrors.bio}>
            <textarea
              id="memorial-bio"
              name="bio"
              required
              rows={7}
              maxLength={MEMORIAL_BIO_MAX}
              aria-describedby="memorial-bio-hint"
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.bio)}
              {...fieldA11yProps("memorial-bio", fieldErrors.bio)}
            />
          </Field>
          <p id="memorial-bio-hint" className="mt-1.5 text-sm text-charcoal-light">
            Who they were, what they loved, how they served, what you want people to know. Up to {MEMORIAL_BIO_MAX}{" "}
            characters. Please leave out how they died; we&apos;d rather remember how they lived.
          </p>
        </div>

        <div>
          <Field id="memorial-rememberedBy" label="Remembered by" optional error={fieldErrors.rememberedBy}>
            <input
              id="memorial-rememberedBy"
              name="rememberedBy"
              type="text"
              maxLength={120}
              placeholder="His sister, Amy"
              aria-describedby="memorial-rememberedBy-hint"
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.rememberedBy)}
              {...fieldA11yProps("memorial-rememberedBy", fieldErrors.rememberedBy)}
            />
          </Field>
          <p id="memorial-rememberedBy-hint" className="mt-1.5 text-sm text-charcoal-light">
            Shown publicly under their name. Leave it blank to stay unnamed.
          </p>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="font-display text-2xl uppercase text-navy">About you</legend>
        <p className="-mt-2 text-sm text-charcoal-light">Never shown publicly. We only use it to follow up before publishing.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="memorial-submitterName" label="Your name" error={fieldErrors.submitterName}>
            <input
              id="memorial-submitterName"
              name="submitterName"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.submitterName)}
              {...fieldA11yProps("memorial-submitterName", fieldErrors.submitterName)}
            />
          </Field>
          <Field id="memorial-submitterEmail" label="Your email" error={fieldErrors.submitterEmail}>
            <input
              id="memorial-submitterEmail"
              name="submitterEmail"
              type="email"
              required
              maxLength={320}
              autoComplete="email"
              className={controlClassName(FORM_CONTROL_CLASS, fieldErrors.submitterEmail)}
              {...fieldA11yProps("memorial-submitterEmail", fieldErrors.submitterEmail)}
            />
          </Field>
        </div>

        <div>
          <label htmlFor="memorial-consent" className="flex items-start gap-3 text-sm leading-relaxed text-ink">
            <input
              id="memorial-consent"
              name="consent"
              type="checkbox"
              required
              className="mt-1 h-5 w-5 shrink-0 accent-navy"
              {...fieldA11yProps("memorial-consent", fieldErrors.consent)}
            />
            <span>
              I&apos;m family or a close friend, or I have the family&apos;s blessing, and what I&apos;ve shared is true
              to the best of my knowledge. I understand For The 22 reviews every entry and may contact me or decline to
              publish it.
            </span>
          </label>
          {fieldErrors.consent && (
            <p id="memorial-consent-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {fieldErrors.consent}
            </p>
          )}
        </div>
      </fieldset>

      <TurnstileWidget ref={turnstileRef} action="memorial" onToken={setTurnstileToken} />

      <FormError message={status === "error" ? errorMessage : null} />

      <FormSubmitButton
        disabled={submitDisabled}
        submitting={status === "submitting"}
        idleLabel="Submit for Review"
        submittingLabel="Submitting…"
        data-analytics-event="memorial_submit"
      />
    </form>
  );
}
