/**
 * Central content + configuration.
 *
 * Anything not supplied by the client lives here as an empty value with a
 * `TODO: confirm with client` comment. The UI hides empty contact fields and
 * unverified claims rather than inventing them.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type SiteContact = {
  email: string;
  phone: string;
  whatsapp: string;
  addressLines: string[];
  hours: string;
  mapUrl: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  /** Shortened tagline for <title>/OG where the full tagline is too long. */
  seoTitle: string;
  description: string;
  url: string;
  yearsExperience: number;
  contact: SiteContact;
  socials: {
    linkedin: string;
    youtube: string;
  };
  juki: {
    manufacturer: string;
    relationship: string;
    origin: string;
  };
  flags: {
    showProductionLineCount: boolean;
    showCertifications: boolean;
    showSupportHours: boolean;
    showIndustryList: boolean;
    showTrainedEngineerCount: boolean;
    showLegalLinks: boolean;
  };
};

export const site: SiteConfig = {
  name: "Hi-Tech SMT Systems",
  shortName: "Hi-Tech SMT",
  tagline: "Your Trusted Partner for Advanced SMT & PCBA Manufacturing Solutions",
  seoTitle: "SMT & PCBA Manufacturing Solutions",
  description:
    "Hi-Tech SMT Systems provides SMT and PCBA manufacturing solutions backed by over 20 years of industry experience and an association with JUKI Corporation, Japan.",
  // TODO: confirm with client (production domain + hosting ownership).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  yearsExperience: 20,
  contact: {
    // TODO: confirm with client — all contact details are hidden while empty.
    email: "",
    phone: "",
    whatsapp: "",
    addressLines: [],
    hours: "",
    mapUrl: "",
  },
  socials: {
    // TODO: confirm with client — hidden while empty.
    linkedin: "",
    youtube: "",
  },
  juki: {
    manufacturer: "JUKI",
    relationship: "Project coordination partner associated with JUKI Corporation, Japan",
    origin: "Japan",
  },
  flags: {
    // Verified claims only. Flip once the client confirms each item.
    showProductionLineCount: false,
    showCertifications: false,
    showSupportHours: false,
    showIndustryList: false,
    showTrainedEngineerCount: false,
    // TODO: confirm with client — legal pages need reviewed policy text. While
    // this is false the footer omits the policy links instead of linking to 404s.
    showLegalLinks: false,
  },
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact-us" },
];

export const footerNavigation: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about-us" },
];

export const legalNavigation: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];

/**
 * Enquiry categories. The `value` is used in URLs and API payloads so links can
 * be shared without encoding spaces; the `label` is the visible copy.
 */
export const enquiryTypeOptions = [
  {
    value: "new-smt-line",
    label: "New SMT line",
    description: "Planning a new line or a new facility.",
  },
  {
    value: "line-expansion",
    label: "Line expansion",
    description: "Adding capacity to an existing line.",
  },
  {
    value: "technology-upgrade",
    label: "Technology upgrade",
    description: "Replacing or modernising existing equipment.",
  },
  {
    value: "product-enquiry",
    label: "Product enquiry",
    description: "A specific machine, option or feeder.",
  },
  {
    value: "technical-support",
    label: "Technical support",
    description: "Support with an existing installation.",
  },
  {
    value: "other",
    label: "Other",
    description: "Something else entirely.",
  },
] as const;

export type EnquiryTypeValue = (typeof enquiryTypeOptions)[number]["value"];

export const enquiryTypes = enquiryTypeOptions.map(
  (option) => option.label,
) as unknown as readonly string[];

export type EnquiryType = (typeof enquiryTypeOptions)[number]["label"];

/** Planning horizon options used by the project brief form. */
export const projectTimelines = [
  "As soon as possible",
  "1–3 months",
  "3–6 months",
  "6–12 months",
  "Still exploring",
] as const;

export type ProjectTimeline = (typeof projectTimelines)[number];
