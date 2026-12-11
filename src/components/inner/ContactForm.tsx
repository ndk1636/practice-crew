"use client";

import React, { useRef, useState } from "react";
import { CheckCircle, EnvelopeSimple, WarningCircle } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

type FieldName =
  | "name"
  | "workEmail"
  | "organizationName"
  | "specialty"
  | "supportNeeded"
  | "message";

const SPECIALTY_OPTIONS = [
  "Medical Practice",
  "Home Health Agency",
  "Home Care Agency",
  "Other Healthcare Organization",
];

const SUPPORT_OPTIONS = [
  "Virtual Front Desk",
  "Intake & Referral Support",
  "Insurance & Authorization Support",
  "Medical Back-Office Support",
  "Multiple Areas / Not Sure Yet",
];

export function ContactForm() {
  const [startedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [supportNeeded, setSupportNeeded] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "not_configured" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const validateClient = (): Partial<Record<FieldName, string>> => {
    const next: Partial<Record<FieldName, string>> = {};
    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      next.workEmail = "Enter a valid work email address.";
    }
    if (organizationName.trim().length < 2) {
      next.organizationName = "Enter your practice or agency name.";
    }
    if (!specialty) next.specialty = "Select your specialty or organization type.";
    if (!supportNeeded) next.supportNeeded = "Select the support needed.";
    if (message.trim().length < 10) {
      next.message =
        "Enter a brief business inquiry (minimum 10 characters, without patient details).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMessage("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          workEmail,
          organizationName,
          phone,
          specialty,
          supportNeeded,
          message,
          companyWebsite,
          formStartedAt: startedAt,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        notConfigured?: boolean;
        errors?: Partial<Record<FieldName, string>>;
        message?: string;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
        setStatus("error");
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
        return;
      }

      if (data.notConfigured) {
        setStatus("not_configured");
        setServerMessage(data.message || "");
        return;
      }

      setStatus("error");
      setServerMessage(
        data.message || "We could not submit your inquiry. Please try again."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error submitting your inquiry. Please email hello@practicecrew.net directly."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal/30 bg-mint p-7 text-navy"
      >
        <div className="flex items-start gap-3">
          <CheckCircle
            size={24}
            weight="fill"
            className="mt-0.5 shrink-0 text-teal"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-xl font-bold text-navy">
              Inquiry received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              Thank you for contacting PracticeCrew. Our team will review your
              business inquiry and follow up by email.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors) as Array<[FieldName, string]>;
  const mailtoHref = `mailto:hello@practicecrew.net?subject=${encodeURIComponent(
    `PracticeCrew Inquiry - ${organizationName || "Healthcare Practice"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nWork Email: ${workEmail}\nOrganization: ${organizationName}\nPhone: ${phone || "N/A"}\nType: ${specialty}\nSupport Needed: ${supportNeeded}\n\nBusiness Inquiry:\n${message}`
  )}`;

  const inputBase =
    "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-teal";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Accessible Focusable Error Summary */}
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby="form-error-summary-title"
          className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <WarningCircle
              size={18}
              weight="bold"
              className="mt-0.5 shrink-0 text-red-700"
              aria-hidden="true"
            />
            <div>
              <h2 id="form-error-summary-title" className="font-bold text-red-900">
                Please review the following fields:
              </h2>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs">
                {errorEntries.map(([field, msg]) => (
                  <li key={field}>
                    <a
                      href={`#field-${field}`}
                      className="underline hover:no-underline"
                    >
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Honest Unconfigured Transport Notice */}
      {status === "not_configured" && (
        <div
          role="alert"
          className="rounded-xl border border-teal/30 bg-mint p-5 text-sm text-navy"
        >
          <p className="font-bold text-navy">
            Direct form routing is not connected yet
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate">
            {serverMessage}
          </p>
          <a
            href={mailtoHref}
            className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover"
          >
            <EnvelopeSimple size={15} weight="bold" aria-hidden="true" />
            <span>Open Pre-Filled Email to hello@practicecrew.net</span>
          </a>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 text-xs font-medium text-red-900"
        >
          {serverMessage}
        </div>
      )}

      {/* Honeypot Field (hidden from real users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="field-companyWebsite">Company Website</label>
        <input
          id="field-companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="field-name"
            className="block text-xs font-bold tracking-wide text-navy uppercase"
          >
            Full Name <span className="text-teal">*</span>
          </label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={cn(
              inputBase,
              errors.name ? "border-red-500" : "border-border"
            )}
          />
          {errors.name && (
            <p id="err-name" className="mt-1 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="field-workEmail"
            className="block text-xs font-bold tracking-wide text-navy uppercase"
          >
            Work Email <span className="text-teal">*</span>
          </label>
          <input
            id="field-workEmail"
            name="workEmail"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? "err-workEmail" : undefined}
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            className={cn(
              inputBase,
              errors.workEmail ? "border-red-500" : "border-border"
            )}
          />
          {errors.workEmail && (
            <p
              id="err-workEmail"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.workEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="field-organizationName"
            className="block text-xs font-bold tracking-wide text-navy uppercase"
          >
            Practice or Agency Name <span className="text-teal">*</span>
          </label>
          <input
            id="field-organizationName"
            name="organizationName"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.organizationName)}
            aria-describedby={
              errors.organizationName ? "err-organizationName" : undefined
            }
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            className={cn(
              inputBase,
              errors.organizationName ? "border-red-500" : "border-border"
            )}
          />
          {errors.organizationName && (
            <p
              id="err-organizationName"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.organizationName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="field-phone"
            className="block text-xs font-bold tracking-wide text-navy uppercase"
          >
            Phone <span className="font-normal text-slate">(Optional)</span>
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={cn(inputBase, "border-border")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="field-specialty"
            className="block text-xs font-bold tracking-wide text-navy uppercase"
          >
            Specialty / Organization Type <span className="text-teal">*</span>
          </label>
          <select
            id="field-specialty"
            name="specialty"
            required
            aria-invalid={Boolean(errors.specialty)}
            aria-describedby={errors.specialty ? "err-specialty" : undefined}
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className={cn(
              inputBase,
              errors.specialty ? "border-red-500" : "border-border"
            )}
          >
            <option value="">Select organization type</option>
            {SPECIALTY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.specialty && (
            <p
              id="err-specialty"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.specialty}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="field-supportNeeded"
            className="block text-xs font-bold tracking-wide text-navy uppercase"
          >
            Support Needed <span className="text-teal">*</span>
          </label>
          <select
            id="field-supportNeeded"
            name="supportNeeded"
            required
            aria-invalid={Boolean(errors.supportNeeded)}
            aria-describedby={
              errors.supportNeeded ? "err-supportNeeded" : undefined
            }
            value={supportNeeded}
            onChange={(e) => setSupportNeeded(e.target.value)}
            className={cn(
              inputBase,
              errors.supportNeeded ? "border-red-500" : "border-border"
            )}
          >
            <option value="">Select support area</option>
            {SUPPORT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.supportNeeded && (
            <p
              id="err-supportNeeded"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.supportNeeded}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="field-message"
          className="block text-xs font-bold tracking-wide text-navy uppercase"
        >
          Business Inquiry <span className="text-teal">*</span>
        </label>
        <p className="mt-1 text-xs text-slate">
          Please omit patient names, medical records, or any protected health
          information (PHI).
        </p>
        <textarea
          id="field-message"
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(
            inputBase,
            errors.message ? "border-red-500" : "border-border"
          )}
        />
        {errors.message && (
          <p id="err-message" className="mt-1 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending Inquiry..." : "Send Business Inquiry"}
      </button>
    </form>
  );
}
