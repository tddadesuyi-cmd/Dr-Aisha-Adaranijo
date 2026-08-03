"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, XCircle } from "lucide-react";
import { Button } from "@/components/button";

interface FormValues {
  fullName: string;
  email: string;
  institution: string;
  subject: string;
  message: string;
  consent: boolean;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; devMode: boolean }
  | { state: "error"; message: string };

const initialValues: FormValues = {
  fullName: "",
  email: "",
  institution: "",
  subject: "",
  message: "",
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a short subject.";
  }
  if (values.message.trim().length < 20) {
    errors.message = "Your message must be at least 20 characters.";
  }
  if (!values.consent) {
    errors.consent = "Please agree to the use of your information before sending.";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const setField = (field: keyof FormValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = (await response.json().catch(() => null)) as {
        devMode?: boolean;
        message?: string;
      } | null;

      if (!response.ok) {
        setStatus({
          state: "error",
          message:
            result?.message ??
            "There was a problem sending your inquiry. Please try again.",
        });
        return;
      }

      setStatus({
        state: "success",
        devMode: Boolean(result?.devMode),
      });
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus({
        state: "error",
        message: "There was a problem sending your inquiry. Please try again.",
      });
    }
  };

  if (status.state === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border border-teal/30 bg-teal-soft/50 px-8 py-16 text-center"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="font-serif text-2xl font-semibold text-navy">Inquiry received</h2>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Thank you for reaching out. Your message has been submitted successfully.
        </p>
        {status.devMode ? (
          <p className="max-w-md rounded-xl border border-line bg-white px-4 py-3 text-xs leading-relaxed text-muted">
            Development mode: email delivery is not configured yet, so this message was not
            sent. Configure the environment variables described in the README to enable
            delivery.
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="focus-ring mt-2 rounded-full border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClasses = (hasError: boolean) =>
    `focus-ring w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 ${
      hasError ? "border-red-500" : "border-line"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-warm p-6 sm:p-8">
      {/* Honeypot — spam protection placeholder. Hidden from real users. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-company">Leave this field empty</label>
        <input
          id="contact-company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.institution}
          onChange={() => {}}
          name="company"
        />
      </div>

      {status.state === "error" ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-navy">
            Full Name <span className="text-teal">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => setField("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={inputClasses(Boolean(errors.fullName))}
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
            Email Address <span className="text-teal">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClasses(Boolean(errors.email))}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="institution" className="mb-1.5 block text-sm font-medium text-navy">
          Institution or Organisation <span className="text-muted">(optional)</span>
        </label>
        <input
          id="institution"
          type="text"
          value={values.institution}
          onChange={(event) => setField("institution", event.target.value)}
          className={inputClasses(false)}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-navy">
          Subject <span className="text-teal">*</span>
        </label>
        <input
          id="subject"
          type="text"
          value={values.subject}
          onChange={(event) => setField("subject", event.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={inputClasses(Boolean(errors.subject))}
        />
        {errors.subject ? (
          <p id="subject-error" className="mt-1.5 text-xs text-red-600" role="alert">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
          Message <span className="text-teal">*</span>
        </label>
        <textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={(event) => setField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClasses(Boolean(errors.message))} resize-y`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-red-600" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(event) => setField("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="focus-ring mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-teal"
          />
          <span>
            I agree that my information may be used to respond to this inquiry.
            <span className="text-teal"> *</span>
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-1.5 text-xs text-red-600" role="alert">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status.state === "submitting"}>
          {status.state === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Academic Inquiry
            </>
          )}
        </Button>
        <p className="text-xs text-muted">
          Your message is sent securely through the site’s contact form.
        </p>
      </div>
    </form>
  );
}
