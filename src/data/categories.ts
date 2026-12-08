export type Category = {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  summary: string;
  intro: string;
  problemsSolved: string[];
  overviewTitle: string;
  highlights: string[];
  relatedProductSlugs: string[];
  enquiryHref: string;
  order: number;
  seo: {
    title: string;
    description: string;
  };
};

/**
 * The three solution categories confirmed by the client.
 * Category 2 is backed by the supplied JUKI JM brochure. Introductions,
 * overview titles and highlights for categories 1 and 3 are DRAFT copy with no
 * unverifiable specifics; category 3 has no confirmed products yet.
 */
export const categories: Category[] = [
  {
    slug: "high-quality-smt-line-solutions",
    name: "High Quality SMT Line Solutions",
    shortName: "SMT Line Solutions",
    icon: "precision_manufacturing",
    summary:
      "End-to-end SMT line planning, equipment selection and integration for electronics manufacturers.",
    // DRAFT – client to review
    intro:
      "An SMT line is only as strong as the way its machines, materials and process controls work together. Hi-Tech SMT helps manufacturers plan, specify and integrate a line around their actual product mix, volume targets and facility constraints.\n\nOur involvement begins with understanding the assembly, then continues through equipment recommendation, project coordination and production readiness. The result is a line that is easier to operate, maintain and expand.",
    problemsSolved: [
      "Choosing equipment that matches the real product mix and volume targets",
      "Balancing line capacity and material flow before capital is committed",
      "Coordinating machines, utilities and facility constraints during installation",
      "Preparing operators and processes for a stable production ramp-up",
    ],
    // DRAFT – client to review
    overviewTitle: "A line built around your product mix",
    highlights: [
      "Line concept and capacity planning",
      "Equipment and feeder specification",
      "Installation and ramp-up coordination",
    ],
    relatedProductSlugs: [],
    enquiryHref: "/contact-us?type=new-smt-line",
    order: 1,
    seo: {
      title: "High Quality SMT Line Solutions",
      description:
        "SMT line planning, equipment selection and integration support from Hi-Tech SMT Systems for electronics manufacturers.",
    },
  },
  {
    slug: "through-hole-automation",
    name: "Solution for Through Hole Automation",
    shortName: "Through-Hole Automation",
    icon: "settings_input_component",
    summary:
      "Automated insertion solutions that replace manual through-hole work with repeatable, high-quality placement.",
    intro:
      "Manual insertion is increasingly difficult to staff, pace and keep consistent. The JUKI JM Series automates the insertion of through-hole, odd-form and mixed-technology components on a single multitask platform.\n\nThe series combines auto insertion (AI), surface mount technology (SMT) and manual insertion (MI) component handling. Hi-Tech SMT supports the evaluation, specification and implementation of JM-10 and JM-20 systems around your board sizes and component range.",
    problemsSolved: [
      "Reducing dependence on manual insertion labour",
      "Improving insertion repeatability and placement quality",
      "Handling mixed AI, SMT and MI component sets on one platform",
      "Detecting component pick, fall and release problems during production",
    ],
    overviewTitle: "How the JM Series automates insertion",
    highlights: [
      "JM-10 for applications with smaller components",
      "JM-20 for larger/heavier components and larger boards",
      "Laser lead detection and integrated component checks",
    ],
    relatedProductSlugs: ["juki-jm-10", "juki-jm-20"],
    enquiryHref: "/contact-us?type=product-enquiry",
    order: 2,
    seo: {
      title: "Through Hole Automation — JUKI JM Series",
      description:
        "JUKI JM-10 and JM-20 automated insertion platforms for through-hole and odd-form components, supplied with Hi-Tech SMT engineering support.",
    },
  },
  {
    slug: "smart-component-storage",
    name: "Solution for Smart Component Storage System",
    shortName: "Smart Component Storage",
    icon: "inventory_2",
    summary:
      "Organised, traceable component storage designed to protect inventory and keep production lines supplied.",
    // DRAFT – client to review
    intro:
      "Component storage affects both inventory value and line uptime. A smart storage approach gives production teams a clearer view of what is available, where it is located and when replenishment is needed.\n\nHi-Tech SMT works with manufacturers to define storage and material-handling requirements that fit their floor layout, component range and production rhythm. Detailed solution content will be published as this category is confirmed.",
    problemsSolved: [
      "Reducing time lost searching for and replenishing components",
      "Protecting moisture- and handling-sensitive inventory",
      "Improving visibility of stock at the point of use",
      "Planning material flow around the production floor",
    ],
    // DRAFT – client to review
    overviewTitle: "Storage planned around production flow",
    highlights: [
      "Storage requirement definition",
      "Material flow and replenishment planning",
      "Inventory visibility at the point of use",
    ],
    relatedProductSlugs: [],
    enquiryHref: "/contact-us?type=product-enquiry",
    order: 3,
    seo: {
      title: "Smart Component Storage Solutions",
      description:
        "Smart component storage and material-handling solutions for electronics manufacturing, from Hi-Tech SMT Systems.",
    },
  },
];

export function getCategories(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getRelatedCategories(slug: string): Category[] {
  return getCategories().filter((category) => category.slug !== slug);
}
