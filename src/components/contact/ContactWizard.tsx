"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Buildings,
  CalendarCheck,
  CheckCircle,
  ClipboardText,
  EnvelopeSimple,
  FileText,
  Headset,
  House,
  HouseLine,
  IdentificationCard,
  ShieldCheck,
  Stethoscope,
  Check,
  WarningCircle,
  Handshake,
  UserCheck,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import {
  MAX_TEXT,
  MEDICAL_SPECIALTIES,
  ORGANIZATION_TYPES,
  SERVICE_OPTIONS,
} from "@/lib/contact-options";
import css from "./wizard.module.css";

type Status = "idle" | "submitting" | "success" | "not_configured" | "error";
type Errors = Partial<Record<string, string>>;

const STEPS = [
  { title: "Your organization", short: "Organization" },
  { title: "Services you need", short: "Services" },
  { title: "Support requirements", short: "Requirements" },
  { title: "Contact details", short: "Contact" },
];

const ORG_ICONS = [Stethoscope, HouseLine, House, Buildings];
const SERVICE_ICONS = [Headset, CalendarCheck, ClipboardText, IdentificationCard, FileText, Handshake];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Which step owns each server-side error key (to send people back to it).
const FIELD_STEP: Record<string, number> = {
  specialty: 1,
  specialtyDetail: 1,
  supportNeeded: 2,
  workload: 3,
  context: 3,
  name: 4,
  workEmail: 4,
  organizationName: 4,
  phone: 4,
  message: 4,
};

const inputBase =
  "mt-1.5 min-h-[48px] w-full rounded-lg border bg-white px-3.5 py-3 text-[0.95rem] text-navy transition-colors placeholder:text-slate/60 focus:outline-2 focus:outline-offset-0 focus:outline-teal";

export function ContactWizard() {
  const [startedAt] = useState<number>(() => Date.now());
  const [step, setStep] = useState(1);
  const [org, setOrg] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [specialtyOther, setSpecialtyOther] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [workload, setWorkload] = useState("");
  const [context, setContext] = useState("");
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [announce, setAnnounce] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<{
    org: string;
    detail: string;
    services: string[];
  } | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const specialtyDetail =
    org === "Medical Practice"
      ? specialty === "Other"
        ? specialtyOther.trim() || "Other"
        : specialty
      : "";

  const dirty = Boolean(
    org || services.length || workload || context || name || workEmail || organizationName || phone || message
  );

  // Move focus to the new step heading (not on first paint).
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: false });
    setAnnounce(`Step ${step} of 4: ${STEPS[step - 1].title}`);
  }, [step]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  // Warn before leaving with unsent answers.
  useEffect(() => {
    if (!dirty || status === "success") return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty, status]);

  const clearError = (key: string) =>
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const validate = (forStep: number): Errors => {
    const next: Errors = {};
    if (forStep === 1 && !org) next.specialty = "Choose the type of organization you represent.";
    if (forStep === 2 && services.length === 0) {
      next.supportNeeded = "Select at least one area where you could use support.";
    }
    if (forStep === 4) {
      if (name.trim().length < 2) next.name = "Enter your full name.";
      if (!EMAIL_REGEX.test(workEmail.trim())) next.workEmail = "Enter a valid work email address.";
      if (organizationName.trim().length < 2) {
        next.organizationName = "Enter your practice or agency name.";
      }
    }
    return next;
  };

  const focusFirstError = () =>
    requestAnimationFrame(() => {
      const first = document.querySelector<HTMLElement>("[data-invalid='true']");
      (first ?? errorSummaryRef.current)?.focus();
    });

  const goNext = () => {
    const found = validate(step);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError();
      return;
    }
    setErrors({});
    setServerMessage("");
    setStatus("idle");
    setStep((s) => Math.min(4, s + 1));
  };

  const goBack = () => {
    setErrors({});
    setServerMessage("");
    setStatus("idle");
    setStep((s) => Math.max(1, s - 1));
  };

  const submit = async () => {
    const found = validate(4);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError();
      return;
    }
    setErrors({});
    setServerMessage("");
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
          specialty: org,
          specialtyDetail,
          services,
          workload,
          context,
          message,
          companyWebsite,
          formStartedAt: startedAt,
        }),
      });

      let data: {
        ok?: boolean;
        notConfigured?: boolean;
        errors?: Errors;
        message?: string;
      } = {};
      try {
        data = await res.json();
      } catch {
        /* non-JSON response: fall through to the generic message */
      }

      if (res.ok && data.ok) {
        setSubmittedSummary({ org, detail: specialtyDetail, services });
        setStatus("success");
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
        const target = Math.min(...Object.keys(data.errors).map((k) => FIELD_STEP[k] ?? 4));
        setStatus("error");
        setServerMessage("Please review the highlighted fields.");
        if (target !== step) setStep(target);
        focusFirstError();
        return;
      }

      if (data.notConfigured) {
        setStatus("not_configured");
        return;
      }

      setStatus("error");
      setServerMessage("We could not send your inquiry just now. Your answers are still here, so you can try again.");
    } catch {
      setStatus("error");
      setServerMessage("We could not reach the server. Your answers are still here, so you can try again.");
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (step < 4) goNext();
    else void submit();
  };

  const toggleService = (value: string) => {
    clearError("supportNeeded");
    setServices((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  };

  const mailtoHref = `mailto:hello@practicecrew.net?subject=${encodeURIComponent(
    `PracticeCrew Inquiry - ${organizationName || "Healthcare Organization"}`
  )}&body=${encodeURIComponent(
    [
      `Name: ${name}`,
      `Work Email: ${workEmail}`,
      `Organization: ${organizationName}`,
      `Phone: ${phone || "N/A"}`,
      `Organization type: ${org}${specialtyDetail ? ` (${specialtyDetail})` : ""}`,
      `Services: ${services.join(", ")}`,
      workload ? `\nWorkload:\n${workload}` : "",
      context ? `\nContext:\n${context}` : "",
      message ? `\nMessage:\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  /* ───────────────────────── success ───────────────────────── */
  if (status === "success" && submittedSummary) {
    return (
      <div className="rounded-3xl border border-teal/25 bg-white p-7 shadow-[0_18px_50px_-24px_rgba(16,41,67,0.25)] sm:p-10">
        <div className={cn("flex flex-col gap-6", css.stepIn)}>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-teal">
            <CheckCircle size={32} weight="fill" aria-hidden="true" />
          </span>
          <div>
            <h2
              ref={successRef}
              tabIndex={-1}
              className="font-display text-[1.7rem] leading-tight font-extrabold tracking-[-0.02em] text-navy outline-none sm:text-[2rem]"
            >
              Thank you for reaching out to PracticeCrew.
            </h2>
            <p className="mt-3 max-w-xl text-[1rem] leading-[1.65] text-slate">
              Your inquiry has been submitted. Our team will review it and follow up using the
              contact information you provided.
            </p>
          </div>
          <dl className="grid gap-4 rounded-2xl bg-mint-soft p-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-slate">Organization</dt>
              <dd className="mt-1 text-sm font-semibold text-navy">
                {submittedSummary.org}
                {submittedSummary.detail ? ` · ${submittedSummary.detail}` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate">Services requested</dt>
              <dd className="mt-1">
                <ul className="flex flex-wrap gap-1.5">
                  {submittedSummary.services.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-teal/25 bg-white px-2.5 py-1 text-xs font-medium text-navy"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <p className="text-sm text-slate">
            Questions in the meantime?{" "}
            <a
              href="mailto:hello@practicecrew.net"
              className="font-semibold text-teal underline underline-offset-2"
            >
              hello@practicecrew.net
            </a>
          </p>
        </div>
      </div>
    );
  }

  /* ───────────────────────── wizard ───────────────────────── */
  const percent = ((step - 1) / 4) * 100;
  const errorEntries = Object.entries(errors).filter(([, v]) => v) as Array<[string, string]>;
  const submitting = status === "submitting";
  const STEP_HELP = [
    "Choose the closest fit. You can add detail later.",
    "Select every area where an extra pair of hands would help.",
    "Optional, and short. A sentence or two is plenty.",
    "Last step. We use these details only to follow up with you.",
  ];

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Healthcare staffing inquiry">
      {/* honeypot */}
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

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_60px_-32px_rgba(16,41,67,0.35)] lg:grid lg:grid-cols-[minmax(300px,360px)_1fr]">
        {/* ───────── journey rail (desktop) ───────── */}
        <aside
          aria-label="Your progress"
          className="relative hidden flex-col overflow-hidden bg-navy p-8 text-white lg:flex"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 text-white opacity-[0.05]"
          >
            <path fill="currentColor" d="M45 0h30v45h45v30H75v45H45V75H0V45h45z" />
          </svg>

          <div>
            <p className="font-display text-lg font-bold text-white">Healthcare staffing inquiry</p>
            <div className="mt-4 flex items-center gap-3">
              <div
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/15"
                role="progressbar"
                aria-label="Inquiry progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
              >
                <div
                  className={cn("h-full rounded-full bg-[#7fd6cf]", css.fill)}
                  style={{ width: `${Math.max(percent, 4)}%` }}
                />
              </div>
              <span className="text-xs font-medium text-white/70 tabular-nums">{percent}%</span>
            </div>
          </div>

          <ol className="mt-8">
            {STEPS.map((s, i) => {
              const n = i + 1;
              const done = n < step;
              const current = n === step;
              const last = n === STEPS.length;
              const body = (
                <>
                  <span className="relative flex flex-col items-center">
                    <span
                      className={cn(
                        "z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300",
                        done && "bg-[#7fd6cf] text-navy",
                        current && "bg-white text-navy",
                        !done && !current && "border border-white/30 text-white/60"
                      )}
                    >
                      {done ? <Check size={14} weight="bold" aria-hidden="true" /> : n}
                    </span>
                    {!last && (
                      <span
                        className={cn(
                          "mt-1 w-px flex-1 transition-colors duration-300",
                          done ? "bg-[#7fd6cf]/70" : "bg-white/15"
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className={cn("pb-6 text-left", last && "pb-0")}>
                    <span
                      className={cn(
                        "block text-sm leading-8 font-semibold",
                        current ? "text-white" : done ? "text-white/85" : "text-white/55"
                      )}
                    >
                      {s.title}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={s.short} aria-current={current ? "step" : undefined}>
                  {done ? (
                    <button
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setStep(n);
                      }}
                      className="grid w-full cursor-pointer grid-cols-[2rem_1fr] gap-x-3 text-left focus-visible:outline-white!"
                    >
                      {body}
                    </button>
                  ) : (
                    <div className="grid grid-cols-[2rem_1fr] gap-x-3">{body}</div>
                  )}
                </li>
              );
            })}
          </ol>

          <div key={step} className={cn("mt-8 border-t border-white/10 pt-7", css.panelIn)}>
            <ContextPanel step={step} org={org} services={services} tone="dark" />
          </div>
        </aside>

        {/* ───────── form area ───────── */}
        <div className="p-5 sm:p-8 lg:p-10">
          {/* mobile / tablet progress */}
          <div className="lg:hidden">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold text-navy">
                Step {step} of 4
                <span className="font-normal text-slate"> · {STEPS[step - 1].short}</span>
              </span>
              <span className="text-xs font-medium text-slate tabular-nums">{percent}% complete</span>
            </div>
            <div
              className="mt-3 grid grid-cols-4 gap-1.5"
              role="progressbar"
              aria-label="Inquiry progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
            >
              {STEPS.map((s, i) => (
                <span
                  key={s.short}
                  className={cn(
                    "h-1.5 rounded-full transition-colors duration-300",
                    i + 1 < step ? "bg-teal" : i + 1 === step ? "bg-navy" : "bg-border"
                  )}
                />
              ))}
            </div>
          </div>

          <div key={step} className={cn("mt-6 lg:mt-0", css.stepIn)}>
            <p className="hidden text-xs font-semibold tracking-wide text-teal lg:block">
              Step {step} of 4
            </p>
            <h2
              ref={headingRef}
              tabIndex={-1}
              id="wizard-heading"
              className="font-display text-[1.45rem] leading-[1.2] font-extrabold tracking-[-0.02em] text-navy outline-none sm:text-[1.75rem] lg:mt-1.5"
            >
              {step === 1 && "What type of healthcare organization do you represent?"}
              {step === 2 && "Where could your team use additional support?"}
              {step === 3 && "Tell us a little about the support your team needs."}
              {step === 4 && "Where can we reach you?"}
            </h2>
            <p className="mt-2 text-sm text-slate">{STEP_HELP[step - 1]}</p>

            {errorEntries.length > 0 && (
              <div
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
                className="mt-5 rounded-lg border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900 outline-none"
              >
                <div className="flex items-start gap-2.5">
                  <WarningCircle size={18} weight="bold" className="mt-0.5 shrink-0 text-red-700" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Please review the following:</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs">
                      {errorEntries.map(([field, msg]) => (
                        <li key={field}>{msg}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {status === "not_configured" && (
              <div role="alert" className="mt-5 rounded-lg border-l-4 border-teal bg-mint p-4 text-sm text-navy">
                <p className="font-bold">We could not send this online yet</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate">
                  Online delivery is not connected right now, so your inquiry has not reached our
                  team. Your answers are saved here. You can email us directly with them
                  pre-filled.
                </p>
                <a
                  href={mailtoHref}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover"
                >
                  <EnvelopeSimple size={15} weight="bold" aria-hidden="true" />
                  Email hello@practicecrew.net
                </a>
              </div>
            )}

            {status === "error" && serverMessage && errorEntries.length === 0 && (
              <div role="alert" className="mt-5 rounded-lg border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900">
                <p>{serverMessage}</p>
                <a
                  href={mailtoHref}
                  className="mt-2 inline-block py-1 text-xs font-semibold underline underline-offset-2"
                >
                  Or email hello@practicecrew.net with your answers
                </a>
              </div>
            )}

            {/* STEP 1 */}
            {step === 1 && (
              <fieldset
                className="mt-6 min-w-0"
                aria-labelledby="wizard-heading"
                aria-describedby={errors.specialty ? "err-specialty" : undefined}
              >
                <div className="divide-y divide-border overflow-hidden rounded-xl border border-border">
                  {ORGANIZATION_TYPES.map((o, i) => {
                    const Icon = ORG_ICONS[i];
                    const selected = org === o.value;
                    return (
                      <label key={o.value} className="block cursor-pointer">
                        <input
                          type="radio"
                          name="organizationType"
                          value={o.value}
                          checked={selected}
                          data-invalid={i === 0 && errors.specialty ? "true" : undefined}
                          onChange={() => {
                            setOrg(o.value);
                            clearError("specialty");
                            if (o.value !== "Medical Practice") {
                              setSpecialty("");
                              setSpecialtyOther("");
                            }
                          }}
                          className="peer sr-only"
                        />
                        <div
                          className={cn(
                            "relative flex items-center gap-4 px-4 py-4 transition-colors duration-200 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:origin-center before:bg-teal before:transition-transform before:duration-300 hover:bg-mint-soft peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-teal sm:px-5",
                            selected ? "bg-mint-soft before:scale-y-100" : "bg-white before:scale-y-0"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                              selected ? "bg-teal text-white" : "bg-mint text-teal"
                            )}
                          >
                            <Icon size={22} weight="duotone" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-[1.02rem] font-bold text-navy">
                              {o.value}
                            </span>
                            <span className="mt-0.5 block text-[0.84rem] leading-snug text-slate">
                              {o.description}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200",
                              selected ? "border-teal bg-teal" : "border-slate/35"
                            )}
                            aria-hidden="true"
                          >
                            {selected && <span className={cn("h-2 w-2 rounded-full bg-white", css.pop)} />}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
                {errors.specialty && (
                  <p id="err-specialty" className="mt-2 text-xs font-medium text-red-700">
                    {errors.specialty}
                  </p>
                )}

                {org === "Medical Practice" && (
                  <div className={cn("mt-5 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-5", css.stepIn)}>
                    <label htmlFor="field-specialty" className="text-sm font-semibold text-navy">
                      Specialty <span className="font-normal text-slate">(optional)</span>
                    </label>
                    <div>
                      <select
                        id="field-specialty"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className={cn(inputBase, "mt-0 border-border")}
                      >
                        <option value="">Select a specialty</option>
                        {MEDICAL_SPECIALTIES.map((sp) => (
                          <option key={sp} value={sp}>
                            {sp}
                          </option>
                        ))}
                      </select>
                      {specialty === "Other" && (
                        <input
                          type="text"
                          aria-label="Your specialty"
                          maxLength={100}
                          placeholder="Tell us your specialty"
                          value={specialtyOther}
                          onChange={(e) => setSpecialtyOther(e.target.value)}
                          className={cn(inputBase, "border-border")}
                        />
                      )}
                    </div>
                  </div>
                )}
              </fieldset>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <fieldset
                className="mt-6 min-w-0"
                aria-labelledby="wizard-heading"
                aria-describedby={cn("services-hint", errors.supportNeeded && "err-services")}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p id="services-hint" className="text-sm font-medium text-navy">
                    Select all that apply
                  </p>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors",
                      services.length ? "bg-teal text-white" : "bg-mint text-slate"
                    )}
                    aria-live="polite"
                  >
                    {services.length} selected
                  </span>
                </div>
                <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((s, i) => {
                    const Icon = SERVICE_ICONS[i];
                    const selected = services.includes(s.value);
                    return (
                      <label key={s.value} className="block cursor-pointer bg-white">
                        <input
                          type="checkbox"
                          name="services"
                          value={s.value}
                          checked={selected}
                          data-invalid={i === 0 && errors.supportNeeded ? "true" : undefined}
                          onChange={() => toggleService(s.value)}
                          className="peer sr-only"
                        />
                        <div
                          className={cn(
                            "relative flex h-full items-start gap-3 px-4 py-4 transition-colors duration-200 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-teal before:transition-transform before:duration-300 hover:bg-mint-soft peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-teal",
                            selected ? "bg-mint-soft before:scale-y-100" : "before:scale-y-0"
                          )}
                        >
                          <Icon
                            size={26}
                            weight={selected ? "fill" : "duotone"}
                            className={cn("mt-0.5 shrink-0 transition-colors", selected ? "text-teal" : "text-teal/70")}
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-[0.95rem] leading-snug font-bold text-navy">
                              {s.value}
                            </span>
                            <span className="mt-1 block text-[0.8rem] leading-snug text-slate">
                              {s.description}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-200",
                              selected ? "border-teal bg-teal text-white" : "border-slate/35 bg-white"
                            )}
                            aria-hidden="true"
                          >
                            {selected && <Check size={12} weight="bold" className={css.pop} />}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
                {errors.supportNeeded && (
                  <p id="err-services" className="mt-2 text-xs font-medium text-red-700">
                    {errors.supportNeeded}
                  </p>
                )}
              </fieldset>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-3 border-l-4 border-teal bg-mint px-4 py-3 text-sm text-navy">
                  <ShieldCheck size={20} weight="duotone" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  <p id="phi-note">
                    <strong>Please do not include patient health information (PHI) in this form.</strong>
                  </p>
                </div>
                <div>
                  <label htmlFor="field-workload" className="block text-sm font-semibold text-navy">
                    Which administrative tasks are creating the most workload?{" "}
                    <span className="font-normal text-slate">(optional)</span>
                  </label>
                  <textarea
                    id="field-workload"
                    rows={4}
                    maxLength={MAX_TEXT}
                    aria-describedby="phi-note"
                    placeholder="For example: missed calls, referral follow-up, eligibility checks"
                    value={workload}
                    onChange={(e) => setWorkload(e.target.value)}
                    className={cn(inputBase, "resize-y border-border")}
                  />
                  <p className="mt-1 text-right text-[0.7rem] text-slate tabular-nums">
                    {workload.length}/{MAX_TEXT}
                  </p>
                </div>
                <div>
                  <label htmlFor="field-context" className="block text-sm font-semibold text-navy">
                    Additional workflow requirements or context{" "}
                    <span className="font-normal text-slate">(optional)</span>
                  </label>
                  <textarea
                    id="field-context"
                    rows={3}
                    maxLength={MAX_TEXT}
                    aria-describedby="phi-note"
                    placeholder="Tools you use, working hours, or anything else we should know"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    className={cn(inputBase, "resize-y border-border")}
                  />
                  <p className="mt-1 text-right text-[0.7rem] text-slate tabular-nums">
                    {context.length}/{MAX_TEXT}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="mt-6 space-y-6">
                <div className="rounded-xl border border-border bg-mint-soft">
                  <div className="flex items-start gap-3 p-4">
                    <CheckCircle size={22} weight="fill" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate">Your inquiry so far</p>
                      <p className="mt-0.5 font-display font-bold text-navy">
                        {org}
                        {specialtyDetail ? ` · ${specialtyDetail}` : ""}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {services.map((s) => (
                          <li
                            key={s}
                            className="rounded-md border border-teal/20 bg-white px-2 py-1 text-xs font-medium text-navy"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex gap-5 border-t border-border px-4 text-xs">
                    <button type="button" onClick={() => setStep(1)} className="cursor-pointer py-2.5 font-semibold text-teal underline underline-offset-2">
                      Edit organization
                    </button>
                    <button type="button" onClick={() => setStep(2)} className="cursor-pointer py-2.5 font-semibold text-teal underline underline-offset-2">
                      Edit services
                    </button>
                  </div>
                </div>

                <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  <Field id="name" label="Full name" required error={errors.name}>
                    <input
                      id="field-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Smith"
                      required
                      aria-invalid={Boolean(errors.name)}
                      data-invalid={errors.name ? "true" : undefined}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearError("name");
                      }}
                      className={cn(inputBase, errors.name ? "border-red-500" : "border-border")}
                    />
                  </Field>
                  <Field id="workEmail" label="Work email" required error={errors.workEmail}>
                    <input
                      id="field-workEmail"
                      type="email"
                      autoComplete="email"
                      placeholder="jane@yourpractice.com"
                      required
                      aria-invalid={Boolean(errors.workEmail)}
                      data-invalid={errors.workEmail ? "true" : undefined}
                      aria-describedby={errors.workEmail ? "err-workEmail" : undefined}
                      value={workEmail}
                      onChange={(e) => {
                        setWorkEmail(e.target.value);
                        clearError("workEmail");
                      }}
                      className={cn(inputBase, errors.workEmail ? "border-red-500" : "border-border")}
                    />
                  </Field>
                  <Field id="organizationName" label="Practice / agency name" required error={errors.organizationName}>
                    <input
                      id="field-organizationName"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your practice or agency"
                      required
                      aria-invalid={Boolean(errors.organizationName)}
                      data-invalid={errors.organizationName ? "true" : undefined}
                      aria-describedby={errors.organizationName ? "err-organizationName" : undefined}
                      value={organizationName}
                      onChange={(e) => {
                        setOrganizationName(e.target.value);
                        clearError("organizationName");
                      }}
                      className={cn(inputBase, errors.organizationName ? "border-red-500" : "border-border")}
                    />
                  </Field>
                  <Field id="phone" label="Phone number" optional error={errors.phone}>
                    <input
                      id="field-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(555) 555-0123"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={cn(inputBase, "border-border")}
                    />
                  </Field>
                </div>
                <Field id="message" label="Additional message" optional error={errors.message}>
                  <textarea
                    id="field-message"
                    rows={3}
                    maxLength={MAX_TEXT}
                    placeholder="Anything else you would like us to know (no patient information)"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={cn(inputBase, "resize-y border-border")}
                  />
                </Field>
                <p className="flex items-start gap-2 text-xs text-slate">
                  <ShieldCheck size={16} weight="duotone" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  <span>
                    Business inquiries only. Do not include patient health information (PHI). See our{" "}
                    <Link href="/privacy/" className="font-semibold text-teal underline underline-offset-2">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* nav */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                disabled={submitting}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-navy transition-colors hover:bg-mint disabled:opacity-60"
              >
                <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-teal px-8 text-[0.95rem] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(0,127,122,0.7)] transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {step < 4 ? "Continue" : submitting ? "Sending inquiry…" : "Send inquiry"}
              {step < 4 && (
                <ArrowRight
                  size={16}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* mobile / tablet context */}
        <section
          aria-label="About this step"
          className="border-t border-border bg-mint-soft p-5 sm:p-8 lg:hidden"
        >
          <div key={step} className={css.panelIn}>
            <ContextPanel step={step} org={org} services={services} tone="light" />
          </div>
        </section>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-teal"> *</span>}
        {optional && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`err-${id}`} className="mt-1 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

type Tone = "dark" | "light";

function ContextPanel({
  step,
  org,
  services,
  tone,
}: {
  step: number;
  org: string;
  services: string[];
  tone: Tone;
}) {
  const d = tone === "dark";
  const c = {
    title: d ? "text-white" : "text-navy",
    body: d ? "text-white/70" : "text-slate",
    accent: d ? "text-[#7fd6cf]" : "text-teal",
    chip: d ? "bg-white/10 text-[#7fd6cf]" : "bg-white text-teal border border-border",
    line: d ? "bg-white/15" : "bg-border",
    on: d ? "bg-[#7fd6cf]" : "bg-teal",
    focus: d ? "focus-visible:outline-white!" : "",
  };
  const label = cn("text-xs font-semibold", c.body);

  if (step === 1) {
    const rows = [
      { icon: Stethoscope, t: "Medical Practice", d: "Front desk, intake, insurance and back-office support." },
      { icon: HouseLine, t: "Home Health Agency", d: "Referral intake, authorizations and coordination." },
      { icon: House, t: "Home Care Agency", d: "Scheduling, call-offs and family communication." },
    ];
    return (
      <div>
        <p className={label}>Organizations we support</p>
        <ul className="mt-3 space-y-3.5">
          {rows.map(({ icon: Icon, t, d: desc }) => {
            const on = org === t;
            return (
              <li key={t} className="flex items-start gap-3">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
                    on ? cn(c.on, d ? "text-navy" : "text-white") : c.chip
                  )}
                >
                  <Icon size={17} weight="duotone" aria-hidden="true" />
                </span>
                <span>
                  <span className={cn("block text-sm font-semibold", c.title)}>{t}</span>
                  <span className={cn("block text-[0.8rem] leading-snug", c.body)}>{desc}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div>
        <p className={label}>Your selection</p>
        <p className={cn("mt-2 font-display text-4xl leading-none font-extrabold tabular-nums", c.title)}>
          {services.length}
          <span className={cn("text-lg font-semibold", c.body)}> of {SERVICE_OPTIONS.length}</span>
        </p>
        <div className="mt-3 grid grid-cols-6 gap-1" aria-hidden="true">
          {SERVICE_OPTIONS.map((s) => (
            <span
              key={s.value}
              className={cn(
                "h-1.5 rounded-full transition-colors duration-300",
                services.includes(s.value) ? c.on : c.line
              )}
            />
          ))}
        </div>
        <ul className="mt-4 space-y-1.5 text-[0.85rem]">
          {services.length === 0 ? (
            <li className={c.body}>Nothing selected yet.</li>
          ) : (
            services.map((s) => (
              <li key={s} className={cn("flex items-center gap-2 font-medium", c.title)}>
                <Check size={13} weight="bold" className={c.accent} aria-hidden="true" />
                {s}
              </li>
            ))
          )}
        </ul>
        <Link
          href="/services/"
          className={cn("mt-4 inline-block py-1.5 text-sm font-semibold underline underline-offset-2", c.accent, c.focus)}
        >
          See how each service works
        </Link>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div>
        <p className={label}>Who does what</p>
        <div className="mt-3">
          {[
            { icon: ClipboardText, t: "Your practice or agency", d: "Approves the rules and policies." },
            { icon: UserCheck, t: "Your dedicated assistant", d: "Coordinates the administrative work." },
          ].map(({ icon: Icon, t, d: desc }, i) => (
            <div key={t}>
              {i > 0 && <div className={cn("ml-[15px] h-4 w-px", c.line)} aria-hidden="true" />}
              <div className="flex items-start gap-3">
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full", c.chip)}>
                  <Icon size={17} weight="duotone" aria-hidden="true" />
                </span>
                <span>
                  <span className={cn("block text-sm font-semibold", c.title)}>{t}</span>
                  <span className={cn("block text-[0.8rem] leading-snug", c.body)}>{desc}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className={cn("mt-5 border-t pt-4", d ? "border-white/10" : "border-border")}>
          <p className={cn("flex items-center gap-2 text-sm font-semibold", c.title)}>
            <ShieldCheck size={17} weight="duotone" className={c.accent} aria-hidden="true" />
            Please leave out
          </p>
          <p className={cn("mt-1 text-[0.8rem] leading-snug", c.body)}>
            Patient names, records, dates of birth, insurance IDs and diagnoses.
          </p>
        </div>
      </div>
    );
  }

  const next = [
    ["We review your inquiry", "Your organization type, services and notes."],
    ["We follow up", "By the email or phone number you provide."],
    ["We talk through fit", "A short discovery call about your workflow."],
  ];
  return (
    <div>
      <p className={label}>What happens next</p>
      <ol className="mt-3">
        {next.map(([t, desc], i) => (
          <li key={t} className="grid grid-cols-[1.75rem_1fr] gap-x-3">
            <span className="flex flex-col items-center">
              <span className={cn("flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold", c.chip)}>
                {i + 1}
              </span>
              {i < next.length - 1 && <span className={cn("my-1 w-px flex-1", c.line)} aria-hidden="true" />}
            </span>
            <span className={i < next.length - 1 ? "pb-4" : ""}>
              <span className={cn("block text-sm leading-7 font-semibold", c.title)}>{t}</span>
              <span className={cn("block text-[0.8rem] leading-snug", c.body)}>{desc}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className={cn("mt-4 text-xs", c.body)}>
        Prefer email?{" "}
        <a
          href="mailto:hello@practicecrew.net"
          className={cn("font-semibold underline underline-offset-2", c.accent, c.focus)}
        >
          hello@practicecrew.net
        </a>
      </p>
    </div>
  );
}
