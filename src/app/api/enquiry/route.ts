import { NextResponse } from "next/server";

import { getProductSummary } from "@/data/products";
import {
  formatEnquiryText,
  getEnquiryTypeLabel,
  validateEnquiry,
  type EnquiryData,
} from "@/lib/enquiry";

/**
 * Enquiry endpoint.
 *
 * Delivery is transport-based so the site can go live without inventing a
 * backend. Configure one of the following in the hosting environment:
 *
 *   ENQUIRY_WEBHOOK_URL   – POSTed a JSON payload (preferred for CRM/automation)
 *   ENQUIRY_WEBHOOK_SECRET – optional, sent as `x-enquiry-secret`
 *   RESEND_API_KEY        – Resend email API
 *   ENQUIRY_TO_EMAIL      – recipient(s), comma separated
 *   ENQUIRY_FROM_EMAIL    – verified sender address
 *   ENQUIRY_TRANSPORT=log – explicit log-only mode (staging/demo)
 *
 * With no transport configured the route fails loudly in production rather
 * than accepting an enquiry that nobody will read.
 */

export const runtime = "nodejs";

const MAX_BODY_LENGTH = 20_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

type Bucket = { count: number; resetAt: number };

// Best-effort, per-instance rate limiting. A shared store is only necessary if
// the site is later deployed across many independent server instances.
const buckets = new Map<string, Bucket>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(key: string, now: number): boolean {
  for (const [bucketKey, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(bucketKey);
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (bucket.count >= RATE_LIMIT_MAX) return true;
  bucket.count += 1;
  return false;
}

function makeReference(now: Date): string {
  const time = now.getTime().toString(36).toUpperCase().slice(-5);
  const random = Math.floor(Math.random() * 46_656)
    .toString(36)
    .toUpperCase()
    .padStart(3, "0");
  return `ENQ-${time}${random}`;
}

function jsonResponse(body: unknown, status: number) {
  return NextResponse.json(body, {
    status,
    headers: {
      "cache-control": "no-store",
    },
  });
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  // Non-browser clients (curl, monitoring) may omit Origin entirely.
  if (!origin) return true;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return Boolean(host) && host === originHost;
}

type DeliveryResult =
  { ok: true; transport: string } | { ok: false; error: string; code?: "NOT_CONFIGURED" };

function enquiryPayload(data: EnquiryData, reference: string, now: Date) {
  const product = data.product ? getProductSummary(data.product) : undefined;

  return {
    reference,
    receivedAt: now.toISOString(),
    enquiry: { ...data, productName: product?.name ?? null },
    text: formatEnquiryText(
      { ...data, product: product ? `${product.name} (${data.product})` : data.product },
      { reference, receivedAt: now },
    ),
  };
}

async function deliverViaWebhook(
  url: string,
  payload: ReturnType<typeof enquiryPayload>,
): Promise<DeliveryResult> {
  const secret = process.env.ENQUIRY_WEBHOOK_SECRET;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(secret ? { "x-enquiry-secret": secret } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `Webhook responded with ${response.status}.`,
      };
    }

    return { ok: true, transport: "webhook" };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Webhook request failed.",
    };
  }
}

async function deliverViaResend(
  apiKey: string,
  payload: ReturnType<typeof enquiryPayload>,
): Promise<DeliveryResult> {
  const to = (process.env.ENQUIRY_TO_EMAIL ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim();

  if (to.length === 0 || !from) {
    return {
      ok: false,
      error: "RESEND_API_KEY is set but ENQUIRY_TO_EMAIL/ENQUIRY_FROM_EMAIL is missing.",
    };
  }

  const { enquiry } = payload;
  const subject = `[Enquiry] ${getEnquiryTypeLabel(enquiry.enquiryType)} — ${
    enquiry.company || enquiry.name
  }`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: enquiry.email,
        subject,
        text: payload.text,
      }),
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      return {
        ok: false,
        error: `Resend responded with ${response.status}${detail ? `: ${detail.slice(0, 200)}` : ""}.`,
      };
    }

    return { ok: true, transport: "resend" };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Resend request failed.",
    };
  }
}

async function deliver(
  payload: ReturnType<typeof enquiryPayload>,
): Promise<DeliveryResult> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) return deliverViaWebhook(webhookUrl, payload);

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) return deliverViaResend(resendKey, payload);

  const logOnly =
    process.env.ENQUIRY_TRANSPORT === "log" || process.env.NODE_ENV !== "production";

  if (logOnly) {
    console.info(
      `[enquiry] log-only transport (${process.env.NODE_ENV ?? "unknown"}):`,
      payload.text,
    );
    return { ok: true, transport: "log" };
  }

  console.error(
    "[enquiry] No delivery transport configured. Set ENQUIRY_WEBHOOK_URL, " +
      "RESEND_API_KEY or ENQUIRY_TRANSPORT=log.",
  );
  return {
    ok: false,
    error:
      "Enquiry delivery is not configured on this deployment. Please contact the site administrator.",
    code: "NOT_CONFIGURED",
  };
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: "This request could not be verified." }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return jsonResponse({ ok: false, error: "Expected a JSON request body." }, 415);
  }

  const now = new Date();
  const ip = getClientIp(request);

  if (isRateLimited(ip, now.getTime())) {
    return jsonResponse(
      {
        ok: false,
        error: "Too many enquiries from this connection. Please try again shortly.",
      },
      429,
    );
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: "The request body could not be read." }, 400);
  }

  if (raw.length > MAX_BODY_LENGTH) {
    return jsonResponse({ ok: false, error: "The request body is too large." }, 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return jsonResponse(
      { ok: false, error: "The request body must be valid JSON." },
      400,
    );
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return jsonResponse(
      { ok: false, error: "The request body must be a JSON object." },
      400,
    );
  }

  const validation = validateEnquiry(parsed as Record<string, unknown>);

  if (!validation.ok) {
    if (validation.spam) {
      // Accept silently so automated submissions cannot probe the filter.
      console.warn("[enquiry] honeypot triggered; submission discarded.");
      return jsonResponse({ ok: true, reference: null }, 200);
    }

    return jsonResponse(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        errors: validation.errors,
      },
      422,
    );
  }

  if (validation.data.product && !getProductSummary(validation.data.product)) {
    return jsonResponse(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        errors: { product: "Please choose a product from the list." },
      },
      422,
    );
  }

  const reference = makeReference(now);
  const payload = enquiryPayload(validation.data, reference, now);
  const delivery = await deliver(payload);

  if (!delivery.ok) {
    console.error(`[enquiry] delivery failed (${reference}): ${delivery.error}`);
    return jsonResponse(
      {
        ok: false,
        error:
          delivery.code === "NOT_CONFIGURED"
            ? "Online enquiries are not available right now. Please try again later."
            : "Your enquiry could not be sent right now. Please try again in a moment.",
      },
      delivery.code === "NOT_CONFIGURED" ? 503 : 502,
    );
  }

  console.info(`[enquiry] ${reference} delivered via ${delivery.transport}`);

  return jsonResponse({ ok: true, reference }, 201);
}
