"use client";

import { useSearchParams } from "next/navigation";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import type { EnquiryTypeValue } from "@/config/site";
import { isEnquiryTypeValue, isProductSlug } from "@/lib/enquiry";

type PrefilledEnquiryFormProps = {
  variant?: "contact" | "project";
  defaultEnquiryType?: EnquiryTypeValue;
  submitLabel?: string;
};

/**
 * Wraps `EnquiryForm` with the `?type=` and `?product=` prefill used by CTAs
 * across the site. Reading search params here (inside Suspense) keeps the
 * contact and project pages statically generated.
 */
export function PrefilledEnquiryForm({
  variant = "contact",
  defaultEnquiryType,
  submitLabel,
}: PrefilledEnquiryFormProps) {
  const searchParams = useSearchParams();

  const typeParam = searchParams.get("type") ?? "";
  const productParam = searchParams.get("product") ?? "";

  const enquiryType = isEnquiryTypeValue(typeParam)
    ? typeParam
    : (defaultEnquiryType ?? "");
  const product = isProductSlug(productParam) ? productParam : "";

  return (
    <EnquiryForm
      key={`${enquiryType}:${product}`}
      variant={variant}
      defaultEnquiryType={enquiryType || undefined}
      product={product || undefined}
      submitLabel={submitLabel}
    />
  );
}
