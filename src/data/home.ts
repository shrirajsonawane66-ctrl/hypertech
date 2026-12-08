export type ExpertiseItem = {
  icon: string;
  title: string;
  description: string;
  anchor: string;
};

export type WhyChooseItem = {
  icon: string;
  title: string;
  description: string;
};

export type OfferingItem = {
  index: string;
  title: string;
  description: string;
  href: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

/**
 * Home page content. Copy for expertise, offerings and process is the generic
 * Stitch copy; company-specific claims live only in `site.ts` or verified data.
 */
export const expertise: ExpertiseItem[] = [
  {
    icon: "architecture",
    title: "SMT Production Line Planning & Consultation",
    description:
      "End-to-end blueprinting and capacity calculation for high-efficiency surface mount assembly plants.",
    anchor: "planning",
  },
  {
    icon: "memory",
    title: "Complete PCBA Manufacturing Solutions",
    description:
      "Integrated hardware, software, and stencil solutions ensuring zero-defect circuit board assembly.",
    anchor: "pcba",
  },
  {
    icon: "precision_manufacturing",
    title: "Surface Mount Technology (SMT) Equipment",
    description:
      "High-speed modular placers, screen printers, and advanced reflow ovens from industry leaders.",
    anchor: "smt-equipment",
  },
  {
    icon: "settings_input_component",
    title: "Through-Hole Assembly Solutions",
    description:
      "Specialized insertion systems and selective soldering integration for hybrid component layouts.",
    anchor: "through-hole",
  },
  {
    icon: "trending_up",
    title: "Production Process Optimization",
    description:
      "Data-driven workflow tuning to eliminate bottlenecks and maximize throughput velocity.",
    anchor: "optimization",
  },
  {
    icon: "factory",
    title: "Factory Setup & Expansion Support",
    description:
      "Turnkey greenfield facility installations and brownfield plant expansions managed seamlessly.",
    anchor: "factory-setup",
  },
  {
    icon: "inventory_2",
    title: "Technical Product Selection & Guidance",
    description:
      "Expert advisory on machine specifications, feeder compatibility, and nozzle configurations.",
    anchor: "product-selection",
  },
  {
    icon: "handshake",
    title: "Project Coordination & Implementation",
    description:
      "Rigorous project management from initial site survey to final factory acceptance testing (FAT).",
    anchor: "project-coordination",
  },
];

export const whyChoose: WhyChooseItem[] = [
  {
    icon: "verified_user",
    title: "Over 20 Years of Industry Experience",
    description:
      "Two decades of practical experience in electronics manufacturing, built on long-term work with SMT and PCBA production.",
  },
  {
    icon: "engineering",
    title: "In-depth Knowledge of Electronics Manufacturing",
    description:
      "A complete understanding of the PCBA process, from equipment selection through production support.",
  },
  {
    icon: "bolt",
    title: "Strong Association with Global SMT Technologies",
    description:
      "Association with JUKI Corporation, Japan, supporting project discussions and technical coordination.",
  },
  {
    icon: "support_agent",
    title: "Customer-Focused Solution Approach",
    description:
      "Recommendations shaped around each facility's products, constraints and return on investment.",
  },
  {
    icon: "task_alt",
    title: "Expert Guidance from Concept to Production",
    description:
      "Support from initial planning and equipment selection through implementation and production readiness.",
  },
  {
    icon: "hub",
    title: "Reliable Support for New and Existing Manufacturing Facilities",
    description:
      "Guidance for new lines, capacity expansion and technology upgrades, with long-term support in mind.",
  },
];

export const offerings: OfferingItem[] = [
  {
    index: "01",
    title: "New SMT Production Line Planning",
    description:
      "Comprehensive consultation and turnkey design for greenfield electronics assembly plants, optimizing floor space and component flow.",
    href: "/contact-us?type=new-smt-line",
  },
  {
    index: "02",
    title: "Existing Production Line Expansion",
    description:
      "Strategic integration of high-speed placement modules and automated loaders to scale up your current manufacturing capacity effortlessly.",
    href: "/contact-us?type=line-expansion",
  },
  {
    index: "03",
    title: "Manufacturing Technology Upgrades",
    description:
      "Modernize outdated machinery with state-of-the-art vision inspection systems, advanced reflow ovens, and smart feeders.",
    href: "/contact-us?type=technology-upgrade",
  },
  {
    index: "04",
    title: "PCBA Production Solutions",
    description:
      "End-to-end PCBA assembly optimization combining solder paste printing, high-precision placement, and rigorous SPI/AOI testing.",
    href: "/contact-us?type=product-enquiry",
  },
  {
    index: "05",
    title: "Production Process Improvement",
    description:
      "Advanced analytical auditing of cycle times, feeder setups, and material handling to eliminate micro-stoppages and boost overall equipment effectiveness (OEE).",
    href: "/contact-us?type=technical-support",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "Detailed consultation to capture your throughput goals, component types, and facility constraints.",
  },
  {
    number: "02",
    title: "Analyse Requirements",
    description:
      "In-depth engineering analysis of line balancing, feeder capacities, and cycle time simulations.",
  },
  {
    number: "03",
    title: "Recommend Equipment",
    description:
      "Curated machinery proposals featuring optimal SMT placers, printers, and inspection tools.",
  },
  {
    number: "04",
    title: "Coordinate Implementation",
    description:
      "Turnkey project management covering delivery, electrical setup, and factory integration.",
  },
  {
    number: "05",
    title: "Support Production Readiness",
    description:
      "Operator training, trial runs, and fine-tuning to ensure flawless ramp-up and stable operation.",
  },
];
