import {
  enquiryTypeOptions,
  projectTimelines,
  type EnquiryTypeValue,
} from "@/config/site";

/**
 * Shared enquiry schema used by the client form and the API route.
 *
 * There is no database in this project: an enquiry is validated here and then
 * delivered by the API route (webhook, email provider, or an explicit log-only
 * transport). Keeping the rules in one place means the browser gets the same
 * messages the server enforces.
 */

const LIMITS = {
  name: { min: 2, max: 120 },
  company: 160,
  email: 200,
  phone: 40,
  message: { min: 10, max: 4000 },
  timeline: 40,
  boardSize: 160,
  annualVolume: 160,
  currentSetup: 600,
  source: 300,
} as const;

export const enquiryFieldLabels = {
  name: "Full name",
  company: "Company",
  email: "Work email",
  phone: "Phone",
  enquiryType: "Enquiry type",
  product: "Product",
  message: "How can we help?",
  timeline: "Project timeline",
  boardSize: "Board size",
  annualVolume: "Target output",
  currentSetup: "Current setup",
  consent: "Contact consent",
} as const;

export type EnquiryField = keyof typeof enquiryFieldLabels;

export type EnquiryValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  enquiryType: string;
  product: string;
  message: string;
  timeline: string;
  boardSize: string;
  annualVolume: string;
  currentSetup: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryData = EnquiryValues & {
  source: string;
};

export type EnquiryValidation =
  { ok: true; data: EnquiryData } | { ok: false; errors: EnquiryErrors; spam?: boolean };

export const emptyEnquiryValues: EnquiryValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  enquiryType: "",
  product: "",
  message: "",
  timeline: "",
  boardSize: "",
  annualVolume: "",
  currentSetup: "",
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PRODUCT_SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{0,59}$/;

export function isProductSlug(value: string): boolean {
  return PRODUCT_SLUG_PATTERN.test(value);
}

export function isEnquiryTypeValue(value: string): value is EnquiryTypeValue {
  return enquiryTypeOptions.some((option) => option.value === value);
}

export function getEnquiryTypeLabel(value: string): string {
  return enquiryTypeOptions.find((option) => option.value === value)?.label ?? "Other";
}

export function isProjectTimeline(value: string): boolean {
  return (projectTimelines as readonly string[]).includes(value);
}

function readString(raw: Record<string, unknown>, key: string): string {
  const value = raw[key];
  return typeof value === "string" ? value.trim() : "";
}

function readConsent(raw: Record<string, unknown>): boolean {
  const value = raw.consent;
  return value === true || value === "true" || value === "on" || value === "yes";
}

function tooLong(value: string, max: number): boolean {
  return value.length > max;
}

/**
 * Validates and normalises an enquiry payload. `website` is a honeypot: when it
 * contains anything the caller should treat the submission as spam.
 */
export function validateEnquiry(raw: Record<string, unknown>): EnquiryValidation {
  const errors: EnquiryErrors = {};

  if (readString(raw, "website").length > 0) {
    return { ok: false, errors: {}, spam: true };
  }

  const name = readString(raw, "name");
  const company = readString(raw, "company");
  const email = readString(raw, "email").toLowerCase();
  const phone = readString(raw, "phone");
  const enquiryType = readString(raw, "enquiryType");
  const product = readString(raw, "product").toLowerCase();
  const message = readString(raw, "message");
  const timeline = readString(raw, "timeline");
  const boardSize = readString(raw, "boardSize");
  const annualVolume = readString(raw, "annualVolume");
  const currentSetup = readString(raw, "currentSetup");
  const source = readString(raw, "source");
  const consent = readConsent(raw);

  if (name.length < LIMITS.name.min) {
    errors.name = "Please enter your full name.";
  } else if (tooLong(name, LIMITS.name.max)) {
    errors.name = `Please keep your name under ${LIMITS.name.max} characters.`;
  }

  if (tooLong(company, LIMITS.company)) {
    errors.company = `Please keep the company name under ${LIMITS.company} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (tooLong(email, LIMITS.email) || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (phone) {
    if (tooLong(phone, LIMITS.phone)) {
      errors.phone = "Please keep the phone number under 40 characters.";
    } else {
      const digits = phone.replace(/[\s()+.-]/g, "");
      if (!/^\d{6,15}$/.test(digits)) {
        errors.phone = "Please enter a phone number with 6 to 15 digits.";
      }
    }
  }

  if (!isEnquiryTypeValue(enquiryType)) {
    errors.enquiryType = "Please choose the type of enquiry.";
  }

  if (product && !PRODUCT_SLUG_PATTERN.test(product)) {
    errors.product = "Please choose a product from the list.";
  }

  if (message.length < LIMITS.message.min) {
    errors.message = "Please tell us a little about your requirements.";
  } else if (tooLong(message, LIMITS.message.max)) {
    errors.message = "Please keep your message under 4,000 characters.";
  }

  if (timeline && !isProjectTimeline(timeline)) {
    errors.timeline = "Please choose one of the listed timelines.";
  }

  if (tooLong(boardSize, LIMITS.boardSize)) {
    errors.boardSize = "Please keep the board description under 160 characters.";
  }

  if (tooLong(annualVolume, LIMITS.annualVolume)) {
    errors.annualVolume = "Please keep the target output under 160 characters.";
  }

  if (tooLong(currentSetup, LIMITS.currentSetup)) {
    errors.currentSetup =
      "Please keep the current setup description under 600 characters.";
  }

  if (!consent) {
    errors.consent = "Please confirm we may contact you about this enquiry.";
  }

  if (tooLong(source, LIMITS.source)) {
    // Not user-facing: quietly trim rather than reject.
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      company,
      email,
      phone,
      enquiryType,
      product,
      message,
      timeline,
      boardSize,
      annualVolume,
      currentSetup,
      consent,
      source: source.slice(0, LIMITS.source),
    },
  };
}

/**
 * Plain-text rendering for the delivery transport. Kept here so the shape of an
 * enquiry notification is identical whichever transport is configured.
 */
export function formatEnquiryText(
  data: EnquiryData,
  meta: { reference: string; receivedAt: Date },
): string {
  const lines = [
    `Reference: ${meta.reference}`,
    `Received: ${meta.receivedAt.toISOString()}`,
    "",
    `Name: ${data.name}`,
    `Company: ${data.company || "—"}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "—"}`,
    `Enquiry type: ${getEnquiryTypeLabel(data.enquiryType)}`,
    `Product: ${data.product || "—"}`,
    "",
    "Message:",
    data.message,
  ];

  if (data.timeline || data.boardSize || data.annualVolume || data.currentSetup) {
    lines.push(
      "",
      "Project details:",
      `Timeline: ${data.timeline || "—"}`,
      `Board size: ${data.boardSize || "—"}`,
      `Target output: ${data.annualVolume || "—"}`,
      "",
      "Current setup:",
      data.currentSetup || "—",
    );
  }

  lines.push("", `Source page: ${data.source || "—"}`);

  return lines.join("\n");
}
