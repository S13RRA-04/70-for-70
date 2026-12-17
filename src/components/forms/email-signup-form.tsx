"use client";

import { useId } from "react";
import { controlClassName, fieldA11yProps, FormError, FormSubmitButton, HoneypotField } from "@/components/forms/form-parts";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { useFormSubmit } from "@/components/forms/use-form-submit";
import { emailSignupSchema } from "@/lib/validation/email-signup";

const INPUT_BASE =
  "w-full rounded-sm border border-ink/20 bg-off-white px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-bronze focus-visible:ring-2 focus-visible:ring-bronze/40";

/**
 * `tone` describes the surface this form is embedded in, not the button. The
 * submit fill has to differ per surface: on light backgrounds the fill is
 * darkened so off-white label text clears 4.5:1, while on dark backgrounds the
 * fill keeps its lighter bronze and the label switches to ink, because a
 * darkened fill would fall below the 3:1 boundary against the dark band.
 */
export function EmailSignupForm({
  tone = "light",
  idleLabel = "Follow Campaign Updates",
}: {
  tone?: "dark" | "light";
  idleLabel?: string;
}) {
  // Generated ids, so the form can appear more than once on a page.
  const uid = useId();
  const firstNameId = `${uid}-firstName`;
  const emailId = `${uid}-email`;
  const { status, errorMessage, fieldErrors, setTurnstileToken, turnstileRef, handleSubmit, submitDisabled } =
    useFormSubmit({
      endpoint: "/api/subscribe",
      schema: emailSignupSchema,
      buildPayload: (data) => ({
        firstName: String(data.get("firstName") ?? ""),
        email: String(data.get("email") ?? ""),
      }),
    });

  if (status === "success") {
    return (
      <p role="status" className="text-sm font-medium text-olive">
        You&apos;re in. Thanks for following along.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-wrap items-start gap-3 sm:w-auto">
      <HoneypotField id={`${uid}-companyWebsite`} />

      <div className="flex w-full flex-col gap-1 sm:w-36">
        <label className="sr-only" htmlFor={firstNameId}>
          First Name
        </label>
        <input
          id={firstNameId}
          name="firstName"
          type="text"
          placeholder="First name"
          required
          className={controlClassName(INPUT_BASE, fieldErrors.firstName)}
          {...fieldA11yProps(firstNameId, fieldErrors.firstName)}
        />
        {fieldErrors.firstName && (
          <p id={`${firstNameId}-error`} role="alert" className="text-xs font-medium text-red-700">
            {fieldErrors.firstName}
          </p>
        )}
      </div>

      <div className="flex w-full flex-col gap-1 sm:w-52">
        <label className="sr-only" htmlFor={emailId}>
          Email
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          placeholder="Email address"
          required
          className={controlClassName(INPUT_BASE, fieldErrors.email)}
          {...fieldA11yProps(emailId, fieldErrors.email)}
        />
        {fieldErrors.email && (
          <p id={`${emailId}-error`} role="alert" className="text-xs font-medium text-red-700">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <FormSubmitButton
        disabled={submitDisabled}
        submitting={status === "submitting"}
        idleLabel={idleLabel}
        submittingLabel="Subscribing…"
        data-analytics-event="mailing_list_signup"
        className={tone === "dark" ? "bg-bronze text-ink hover:bg-bronze-light" : undefined}
      />

      {/* Own row below the controls: inline, the 300px widget pushes the button onto a second line. */}
      <TurnstileWidget
        ref={turnstileRef}
        action="email_signup"
        onToken={setTurnstileToken}
        className="w-0 min-w-full"
      />

      <FormError message={status === "error" ? errorMessage : null} />
    </form>
  );
}
