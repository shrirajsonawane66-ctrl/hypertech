"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import {
  enquiryTypeOptions,
  projectTimelines,
  type EnquiryTypeValue,
} from "@/config/site";
import { getProductSummary } from "@/data/products";
import {
  emptyEnquiryValues,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
} from "@/lib/enquiry";
import { cn } from "@/lib/utils";

type EnquiryVariant = "contact" | "project" | "product";

type EnquiryFormProps = {
  variant?: EnquiryVariant;
  defaultEnquiryType?: EnquiryTypeValue;
  product?: string;
  productName?: string;
  submitLabel?: string;
  className?: string;
};

type ApiResponse = {
  ok?: boolean;
  reference?: string | null;
  error?: string;
  errors?: EnquiryErrors;
};

const inputClass =
  "w-full rounded-lg border border-surface-variant bg-surface px-space-md py-space-sm font-body-md text-on-surface shadow-sm transition-colors placeholder:text-on-surface-variant/80 hover:border-outline-variant focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 aria-[invalid=true]:border-error";

const labelClass =
  "mb-space-xs block font-label-md uppercase tracking-wider text-on-surface-variant";

function buildInitialValues(
  defaultEnquiryType?: EnquiryTypeValue,
  product?: string,
): EnquiryValues {
  return {
    ...emptyEnquiryValues,
    enquiryType: defaultEnquiryType ?? "",
    product: product ?? "",
  };
}

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, required, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? (
          <span className="text-error" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="ml-1 normal-case tracking-normal text-on-surface-variant">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1 font-body-sm text-on-surface-variant">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 font-body-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function fieldDescription(
  id: string,
  error: string | undefined,
  hint: string | undefined,
): string | undefined {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

/**
 * The single enquiry form used by /contact-us, /discuss-project and the
 * product detail pages. URL prefill is applied by `PrefilledEnquiryForm`, so
 * this component stays free of navigation hooks and can render statically.
 */
export function EnquiryForm({
  variant = "contact",
  defaultEnquiryType,
  product,
  productName,
  submitLabel,
  className,
}: EnquiryFormProps) {
  const uid = useId().replace(/:/g, "");
  const fieldId = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<EnquiryValues>(() =>
    buildInitialValues(defaultEnquiryType, product),
  );
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ reference: string | null } | null>(null);

  const honeypotRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  function focusErrorSummary() {
    // Wait for the alert to render before moving focus to it.
    window.setTimeout(() => errorRef.current?.focus(), 0);
  }

  useEffect(() => {
    if (result) successRef.current?.focus();
  }, [result]);

  const setField = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key as keyof EnquiryErrors];
      return next;
    });
  };

  const selectedType = enquiryTypeOptions.find(
    (option) => option.value === values.enquiryType,
  );

  const displayProduct =
    productName ?? (values.product ? getProductSummary(values.product)?.name : undefined);

  const isProject = variant === "project";
  const messageLabel =
    variant === "product"
      ? "Your requirements"
      : isProject
        ? "Project overview"
        : "How can we help?";
  const messageHint =
    variant === "product"
      ? "Tell us about the boards, components and options you are considering."
      : isProject
        ? "Boards, component mix, throughput targets, facility constraints or anything else that matters."
        : "Include board details, component types and any deadlines if you have them.";

  const resolvedSubmitLabel =
    submitLabel ??
    (variant === "product"
      ? "Send Product Enquiry"
      : isProject
        ? "Send Project Brief"
        : "Send Enquiry");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setFormError("");

    const payload = {
      ...values,
      website: honeypotRef.current?.value ?? "",
      source: `${window.location.pathname}${window.location.search}`,
    };

    const validation = validateEnquiry(payload);

    if (!validation.ok) {
      setErrors(validation.errors);
      setFormError(
        validation.spam ? "" : "Please check the highlighted fields and try again.",
      );
      if (!validation.spam) focusErrorSummary();
      return;
    }

    setErrors({});
    setPending(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const body = (await response.json().catch(() => null)) as ApiResponse | null;

      if (!response.ok || !body?.ok) {
        if (body?.errors) setErrors(body.errors);
        setFormError(
          body?.error ??
            "Your enquiry could not be sent right now. Please try again in a moment.",
        );
        focusErrorSummary();
        return;
      }

      setResult({
        reference: typeof body.reference === "string" ? body.reference : null,
      });
    } catch {
      setFormError(
        "We could not reach the server. Please check your connection and try again.",
      );
      focusErrorSummary();
    } finally {
      window.clearTimeout(timeout);
      setPending(false);
    }
  }

  function resetForm() {
    setValues(buildInitialValues(defaultEnquiryType, product));
    setErrors({});
    setFormError("");
    setResult(null);
    if (honeypotRef.current) honeypotRef.current.value = "";
    window.setTimeout(() => nameRef.current?.focus(), 0);
  }

  if (result) {
    return (
      <div
        className={cn(
          "flex flex-col items-start rounded-xl border border-surface-variant bg-surface-container-lowest p-space-xl shadow-sm",
          className,
        )}
      >
        <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
          <Icon name="check_circle" size="md" className="text-secondary" />
        </div>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="font-headline-md text-on-surface focus:outline-none"
        >
          Enquiry received
        </h3>
        <p className="mt-space-sm max-w-md font-body-md leading-relaxed text-on-surface-variant">
          Thank you — your enquiry has been passed to the Hi-Tech SMT team.
        </p>
        {result.reference ? (
          <p className="mt-space-md rounded-lg border border-surface-variant bg-surface-container-low px-space-md py-space-sm font-body-md text-on-surface">
            Reference:{" "}
            <span className="font-label-md tracking-wider text-secondary">
              {result.reference}
            </span>
          </p>
        ) : null}
        <p className="mt-space-sm font-body-sm text-on-surface-variant">
          Keep this reference if you need to follow up.
        </p>
        <Button
          onClick={resetForm}
          variant="outline"
          className="mt-space-lg"
          icon="refresh"
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cn(
        "rounded-xl border border-surface-variant bg-surface-container-lowest p-space-xl shadow-sm",
        className,
      )}
    >
      {formError ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mb-space-lg flex items-start gap-space-sm rounded-lg border border-error/30 bg-error-container/40 px-space-md py-space-sm focus:outline-none"
        >
          <Icon name="error" size="sm" className="mt-0.5 text-error" />
          <p className="font-body-sm text-on-error-container">{formError}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
        <Field id={fieldId("name")} label="Full name" required error={errors.name}>
          <input
            ref={nameRef}
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={fieldDescription(fieldId("name"), errors.name, undefined)}
            className={inputClass}
          />
        </Field>

        <Field id={fieldId("company")} label="Company" error={errors.company}>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => setField("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={fieldDescription(
              fieldId("company"),
              errors.company,
              undefined,
            )}
            className={inputClass}
          />
        </Field>

        <Field id={fieldId("email")} label="Work email" required error={errors.email}>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={fieldDescription(fieldId("email"), errors.email, undefined)}
            className={inputClass}
          />
        </Field>

        <Field id={fieldId("phone")} label="Phone" error={errors.phone}>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => setField("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={fieldDescription(fieldId("phone"), errors.phone, undefined)}
            className={inputClass}
          />
        </Field>
      </div>

      <Field
        id={fieldId("enquiryType")}
        label="Enquiry type"
        required
        error={errors.enquiryType}
        className="mt-space-md"
      >
        <div className="relative">
          <select
            id={fieldId("enquiryType")}
            name="enquiryType"
            required
            value={values.enquiryType}
            onChange={(event) => setField("enquiryType", event.target.value)}
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={fieldDescription(
              fieldId("enquiryType"),
              errors.enquiryType,
              undefined,
            )}
            className={cn(inputClass, "appearance-none pr-10")}
          >
            <option value="">Select an enquiry type</option>
            {enquiryTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Icon
            name="expand_more"
            size="sm"
            className="pointer-events-none absolute right-space-md top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
        </div>
        {selectedType ? (
          <p className="mt-1 font-body-sm text-on-surface-variant">
            {selectedType.description}
          </p>
        ) : null}
      </Field>

      {displayProduct ? (
        <div className="mt-space-md flex flex-wrap items-center justify-between gap-space-sm rounded-lg border border-surface-variant bg-surface-container-low px-space-md py-space-sm">
          <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
            Product of interest
          </span>
          <span className="flex items-center gap-space-xs font-body-md font-medium text-on-surface">
            <Icon name="precision_manufacturing" size="sm" className="text-secondary" />
            {displayProduct}
          </span>
          <input type="hidden" name="product" value={values.product} />
        </div>
      ) : null}

      {isProject ? (
        <div className="mt-space-lg rounded-xl border border-surface-variant bg-surface-container-low/60 p-space-lg">
          <h3 className="mb-space-md font-headline-sm text-on-surface">
            Project details
          </h3>
          <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
            <Field
              id={fieldId("timeline")}
              label="Project timeline"
              error={errors.timeline}
            >
              <div className="relative">
                <select
                  id={fieldId("timeline")}
                  name="timeline"
                  value={values.timeline}
                  onChange={(event) => setField("timeline", event.target.value)}
                  aria-invalid={Boolean(errors.timeline)}
                  aria-describedby={fieldDescription(
                    fieldId("timeline"),
                    errors.timeline,
                    undefined,
                  )}
                  className={cn(inputClass, "appearance-none pr-10")}
                >
                  <option value="">Not decided yet</option>
                  {projectTimelines.map((timeline) => (
                    <option key={timeline} value={timeline}>
                      {timeline}
                    </option>
                  ))}
                </select>
                <Icon
                  name="expand_more"
                  size="sm"
                  className="pointer-events-none absolute right-space-md top-1/2 -translate-y-1/2 text-on-surface-variant"
                />
              </div>
            </Field>

            <Field id={fieldId("boardSize")} label="Board size" error={errors.boardSize}>
              <input
                id={fieldId("boardSize")}
                name="boardSize"
                type="text"
                placeholder="e.g. 410 × 250 mm"
                value={values.boardSize}
                onChange={(event) => setField("boardSize", event.target.value)}
                aria-invalid={Boolean(errors.boardSize)}
                aria-describedby={fieldDescription(
                  fieldId("boardSize"),
                  errors.boardSize,
                  undefined,
                )}
                className={inputClass}
              />
            </Field>

            <Field
              id={fieldId("annualVolume")}
              label="Target output"
              error={errors.annualVolume}
            >
              <input
                id={fieldId("annualVolume")}
                name="annualVolume"
                type="text"
                placeholder="e.g. boards per shift or month"
                value={values.annualVolume}
                onChange={(event) => setField("annualVolume", event.target.value)}
                aria-invalid={Boolean(errors.annualVolume)}
                aria-describedby={fieldDescription(
                  fieldId("annualVolume"),
                  errors.annualVolume,
                  undefined,
                )}
                className={inputClass}
              />
            </Field>

            <Field
              id={fieldId("currentSetup")}
              label="Current setup"
              error={errors.currentSetup}
              className="sm:col-span-2"
            >
              <textarea
                id={fieldId("currentSetup")}
                name="currentSetup"
                rows={3}
                placeholder="Existing equipment, line layout or the facility you are planning."
                value={values.currentSetup}
                onChange={(event) => setField("currentSetup", event.target.value)}
                aria-invalid={Boolean(errors.currentSetup)}
                aria-describedby={fieldDescription(
                  fieldId("currentSetup"),
                  errors.currentSetup,
                  undefined,
                )}
                className={cn(inputClass, "resize-y")}
              />
            </Field>
          </div>
        </div>
      ) : null}

      <Field
        id={fieldId("message")}
        label={messageLabel}
        required
        error={errors.message}
        hint={messageHint}
        className="mt-space-md"
      >
        <textarea
          id={fieldId("message")}
          name="message"
          rows={isProject ? 6 : 5}
          required
          value={values.message}
          onChange={(event) => setField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={fieldDescription(
            fieldId("message"),
            errors.message,
            messageHint,
          )}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      <div className="mt-space-lg">
        <label
          htmlFor={fieldId("consent")}
          className="flex items-start gap-space-sm font-body-sm text-on-surface-variant"
        >
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => setField("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${fieldId("consent")}-error` : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-outline-variant text-secondary focus:ring-secondary"
          />
          <span>
            I agree to be contacted by Hi-Tech SMT Systems about this enquiry.
            <span className="text-error" aria-hidden="true">
              {" "}
              *
            </span>
          </span>
        </label>
        {errors.consent ? (
          <p id={`${fieldId("consent")}-error`} className="mt-1 font-body-sm text-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="mt-space-lg flex flex-col gap-space-sm sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          disabled={pending}
          icon={pending ? undefined : "arrow_forward"}
          className="w-full sm:w-auto"
        >
          {pending ? "Sending enquiry…" : resolvedSubmitLabel}
        </Button>
        <p className="font-body-sm text-on-surface-variant">
          Your details are used only to respond to this enquiry.
        </p>
      </div>

      {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={fieldId("website")}>Company website</label>
        <input
          ref={honeypotRef}
          id={fieldId("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
    </form>
  );
}

/** Static placeholder shown while URL-based prefill is resolved on the client. */
export function EnquiryFormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-surface-variant bg-surface-container-lowest p-space-xl shadow-sm"
    >
      <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
        {["name", "company", "email", "phone"].map((field) => (
          <div key={field}>
            <div className="mb-space-xs h-3 w-24 animate-pulse rounded bg-surface-container-high" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-surface-container-low" />
          </div>
        ))}
      </div>
      <div className="mt-space-md">
        <div className="mb-space-xs h-3 w-28 animate-pulse rounded bg-surface-container-high" />
        <div className="h-10 w-full animate-pulse rounded-lg bg-surface-container-low" />
      </div>
      <div className="mt-space-md">
        <div className="mb-space-xs h-3 w-36 animate-pulse rounded bg-surface-container-high" />
        <div className="h-28 w-full animate-pulse rounded-lg bg-surface-container-low" />
      </div>
      <div className="mt-space-lg h-10 w-40 animate-pulse rounded-lg bg-surface-container-high" />
    </div>
  );
}
