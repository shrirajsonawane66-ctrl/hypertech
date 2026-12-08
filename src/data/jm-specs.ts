/**
 * JUKI JM Series specifications, options and feeder capacity.
 *
 * Source: `reference/CATALOGUE_JM20.pdf` (JUKI, Aug-2013 / Rev.02), pages 1–2,
 * cross-checked against JUKI's published JM-20 specification page. Values are
 * reproduced cell-for-cell from the brochure; do not "simplify" units or round
 * figures.
 *
 * The brochure presents JM-20 in two board configurations (L-size and XL-size).
 * Rows that are common to both use `jm20Merged`.
 */

export type SpecColumnId = "jm10" | "jm20L" | "jm20XL";

export type SpecRow = {
  label: string;
  jm10: string;
  jm20L?: string;
  jm20XL?: string;
  jm20Merged?: string;
};

export type SpecGroup = {
  title: string;
  caption?: string;
  rows: SpecRow[];
};

export const jmSpecGroups: SpecGroup[] = [
  {
    title: "Board & Component Handling",
    rows: [
      {
        label: "Board size — single clamp",
        jm10: "410 × 250 mm",
        jm20L: "410 × 360 mm",
        jm20XL: "410 × 560 mm",
      },
      {
        label: "Board size — double clamp",
        jm10: "—",
        jm20L: "800 × 360 mm*1",
        jm20XL: "800 × 560 mm*1",
      },
      {
        label: "PCB weight",
        jm10: "Max. 2 kg",
        jm20Merged: "Max. 4 kg",
      },
      {
        label: "Component height",
        jm10: "28 mm",
        jm20Merged: "28 mm / 55 mm",
      },
      {
        label: "Component size — laser recognition",
        jm10: "0603 ~ □33.5 mm",
        jm20Merged: "0603 ~ □50 mm",
      },
      {
        label: "Component size — vision recognition (54 mm camera)*2",
        jm10: "□3 mm ~ □33.5 mm",
        jm20Merged: "□3 mm ~ □50 mm",
      },
      {
        label: "Component size — vision recognition (27 mm camera)*2",
        jm10: "1005 ~ □24 mm",
        jm20Merged: "1005 ~ □24 mm",
      },
    ],
  },
  {
    title: "Speed & Accuracy",
    caption:
      "Insertion and placement speed figures are stated for component height 28 mm.*3",
    rows: [
      {
        label: "Insertion speed — vacuum (JUKI condition)",
        jm10: "0.8 sec/part",
        jm20Merged: "0.8 sec/part",
      },
      {
        label: "Insertion speed — gripper (JUKI condition)",
        jm10: "1.3 sec/part",
        jm20Merged: "1.3 sec/part",
      },
      {
        label: "Placement speed — chip (optimal)",
        jm10: "17,500 CPH",
        jm20Merged: "15,500 CPH*2",
      },
      {
        label: "Placement speed — IC",
        jm10: "4,100 CPH",
        jm20Merged: "4,200 CPH*2",
      },
      {
        label: "Placement accuracy — laser recognition",
        jm10: "±0.05 mm (3σ)",
        jm20Merged: "±0.05 mm (3σ)",
      },
      {
        label: "Placement accuracy — vision recognition*2",
        jm10: "±0.04 mm",
        jm20Merged: "±0.04 mm",
      },
    ],
  },
  {
    title: "Utilities & Installation",
    rows: [
      {
        label: "Residual number of components control",
        jm10: "Optional*2",
        jm20Merged: "Optional*2",
      },
      {
        label: "Power supply",
        jm10: "200 to 415 VAC 3-phase",
        jm20Merged: "200 to 415 VAC 3-phase",
      },
      {
        label: "Apparent power",
        jm10: "1.8 kVA",
        jm20Merged: "2.0 kVA",
      },
      {
        label: "Circuit breaker",
        jm10: "Optional*2",
        jm20Merged: "Optional*2",
      },
      {
        label: "Operation air pressure",
        jm10: "0.5 ± 0.05 MPa",
        jm20Merged: "0.5 ± 0.05 MPa",
      },
      {
        label: "Air consumption",
        jm10: "345 L/min (50 L/min with vacuum pump)",
        jm20Merged: "50 L/min",
      },
      {
        label: "Vacuum pump",
        jm10: "Optional*2",
        jm20Merged: "Standard",
      },
      {
        label: "Conveyor height",
        jm10: "900 mm (950 mm optional)",
        jm20Merged: "900 mm (950 mm optional)",
      },
      {
        label: "Machine dimensions (W × D × H)*4",
        jm10: "1,445 × 1,295 × 1,460 mm",
        jm20L: "1,500 × 1,657 × 1,550 mm",
        jm20XL: "1,500 × 1,892 × 1,550 mm",
      },
      {
        label: "Mass (approximately)",
        jm10: "1,000 kg",
        jm20L: "1,760 kg",
        jm20XL: "1,985 kg",
      },
    ],
  },
];

export const jmSpecNotes = [
  "*1 Requires long PWB option (indexes PWB twice).",
  "*2 Optional specification.",
  "*3 For component height 28 mm.",
  "*4 Dimensions of machine described are for conveyor height 900 mm.",
];

export type OptionStatus = "standard" | "optional" | "not-available";

export type OptionRow = {
  label: string;
  jm10: OptionStatus;
  jm20: OptionStatus;
};

export const jmOptions: OptionRow[] = [
  { label: "ATC 6–6", jm10: "optional", jm20: "not-available" },
  { label: "ATC 10–12", jm10: "not-available", jm20: "optional" },
  { label: "Check nozzle base*1", jm10: "not-available", jm20: "optional" },
  {
    label: "C-ATC (ATC for chuck nozzle)",
    jm10: "not-available",
    jm20: "optional",
  },
  { label: "Rear side operation unit", jm10: "not-available", jm20: "optional" },
  {
    label: "Conveyor extension 150 mm",
    jm10: "not-available",
    jm20: "optional",
  },
  {
    label: "Conveyor extension 250 mm",
    jm10: "not-available",
    jm20: "optional",
  },
  { label: "Conveyor guide 100 mm", jm10: "optional", jm20: "not-available" },
  {
    label: "Three-color signal light (with buzzer)",
    jm10: "optional",
    jm20: "optional",
  },
  { label: "Vacuum pump", jm10: "optional", jm20: "standard" },
  { label: "Main line filter", jm10: "optional", jm20: "optional" },
  { label: "Circuit breaker", jm10: "optional", jm20: "optional" },
  { label: "Conveyor height 950 mm", jm10: "optional", jm20: "optional" },
  {
    label: "Placement force control",
    jm10: "not-available",
    jm20: "optional",
  },
  { label: "Long board support", jm10: "not-available", jm20: "standard" },
  {
    label: "Vision centering system (54 mm view camera)",
    jm10: "optional",
    jm20: "optional",
  },
  {
    label: "Vision centering system (27 mm view camera)",
    jm10: "optional",
    jm20: "optional",
  },
  {
    label: "SMT feeder version bank (selectable front and/or rear)",
    jm10: "not-available",
    jm20: "optional",
  },
  { label: "SMT connector bracket", jm10: "not-available", jm20: "optional" },
  { label: "MI Line Optimizer*2", jm10: "optional", jm20: "optional" },
  {
    label: "Residual number of components control",
    jm10: "optional",
    jm20: "optional",
  },
];

export const jmOptionNotes = [
  "*1 For the chuck nozzle, separate custom parts will be required.",
  "*2 This option is available for line control optimization.",
  "Standard = included with the model; Optional = available as an option; — = not applicable to that model.",
];

export type FeederRow = {
  label: string;
  jm10: string;
  jm20: string;
};

export const jmFeeders: FeederRow[] = [
  { label: "Tape feeder (8 mm tape)", jm10: "60", jm20: "80" },
  { label: "Radial feeder MRF-S", jm10: "20", jm20: "26" },
  { label: "Radial feeder MRF-L", jm10: "14", jm20: "20" },
  { label: "Axial feeder MAF-S", jm10: "16", jm20: "22" },
  { label: "Axial feeder MAF-L", jm10: "12", jm20: "16" },
  { label: "Stick feeder", jm10: "12", jm20: "16" },
  { label: "Bowl feeder MBF*1", jm10: "1–2", jm20: "—" },
  { label: "Bowl feeder MBF-C*4", jm10: "1", jm20: "2" },
  { label: "Bowl feeder MBF-L*4", jm10: "2", jm20: "2" },
  { label: "Tray holder TRS (full)*2", jm10: "1", jm20: "2" },
  { label: "Matrix tray server MTS*2", jm10: "1", jm20: "1" },
];

export const jmFeederNotes = [
  "*1 Customization possible.",
  "*2 Please contact our sales person for tray specification detail.",
  "*3 Max. applicable number of same feeders (front and rear total).",
  "*4 Max. 2 units for an MBF bank, max. 1 unit for a mechanical bank.",
  "*5 Applicable only on front side.",
  "*6 Applicable only on rear side.",
];

export type JmProductContent = {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  summary: string;
  overviewTitle: string;
  overview: string[];
  features: { icon: string; title: string; description: string }[];
  keySpecs: { label: string; value: string }[];
  specColumns: { id: SpecColumnId; label: string; sublabel?: string }[];
  optionColumn: "jm10" | "jm20";
  feederColumn: "jm10" | "jm20";
  metaTitle: string;
  metaDescription: string;
};

export const jmProductContent: Record<string, JmProductContent> = {
  "juki-jm-10": {
    slug: "juki-jm-10",
    eyebrow: "JUKI JM Series",
    title: "JM-10 Multitask Platform",
    tagline: "Compact model for applications with smaller components.",
    summary:
      "A compact multitask platform for automating manual insertion of smaller through-hole and odd-form components, with laser lead detection and integrated component checks.",
    overviewTitle: "Compact automation for smaller components",
    overview: [
      "The JM-10 brings automated insertion to products that would otherwise depend on manual through-hole work. It is the compact model in the JM Series, intended for applications with smaller components and M-size boards.",
      "Auto insertion (AI), surface-mount (SMT) and manual-insertion (MI) components can be handled on one platform. A laser sensor measures the component body and lead tips before insertion, while the component detection function monitors pick, fall and release.",
    ],
    features: [
      {
        icon: "center_focus_strong",
        title: "Laser lead detection",
        description:
          "The laser sensor measures the component body and lead tips for accurate insertion.",
      },
      {
        icon: "fact_check",
        title: "Component detection",
        description:
          "Confirms the correct part is picked, detects a fall before placement and checks release on the board.",
      },
      {
        icon: "precision_manufacturing",
        title: "Mixed-technology handling",
        description:
          "Auto insertion, SMT and manual-insertion components on a single multitask platform.",
      },
      {
        icon: "view_week",
        title: "Wide feeder variety",
        description:
          "Tape, stick, radial, axial, tray and bulk feeders, with custom feeders available.",
      },
      {
        icon: "public",
        title: "Global support",
        description:
          "Backed by JUKI's worldwide support network and customization response.",
      },
      {
        icon: "straighten",
        title: "Compact footprint",
        description:
          "M-size board handling (410 × 250 mm single clamp) and a 1,000 kg installed mass.",
      },
    ],
    keySpecs: [
      { label: "Board size (single clamp)", value: "410 × 250 mm" },
      { label: "Component height", value: "28 mm" },
      { label: "Placement accuracy (laser)", value: "±0.05 mm" },
      { label: "Mass (approximately)", value: "1,000 kg" },
    ],
    specColumns: [{ id: "jm10", label: "M-size board" }],
    optionColumn: "jm10",
    feederColumn: "jm10",
    metaTitle: "JUKI JM-10 Multitask Platform",
    metaDescription:
      "JUKI JM-10 compact multitask platform for automated through-hole and odd-form insertion, with laser lead detection and a 410 × 250 mm board range.",
  },
  "juki-jm-20": {
    slug: "juki-jm-20",
    eyebrow: "JUKI JM Series",
    title: "JM-20 Multitask Platform",
    tagline: "Advanced model for larger/heavier components and larger boards.",
    summary:
      "An advanced multitask platform for larger and heavier through-hole components and larger boards, combining auto insertion, SMT and manual-insertion handling.",
    overviewTitle: "Larger-board automation for heavier components",
    overview: [
      "The JM-20 is the advanced model in the JM Series, built for larger boards, heavier PCBs up to 4 kg and components up to 55 mm. It is available in L-size and XL-size board configurations.",
      "Like the JM-10, it combines AI, SMT and MI component handling on one platform. The laser sensor measures the component body and lead tips, and the component detection function monitors pick, fall and release to reduce defects.",
    ],
    features: [
      {
        icon: "center_focus_strong",
        title: "Laser lead detection",
        description:
          "The laser sensor measures the component body and lead tips for accurate insertion.",
      },
      {
        icon: "fact_check",
        title: "Component detection",
        description:
          "Confirms the correct part is picked, detects a fall before placement and checks release on the board.",
      },
      {
        icon: "straighten",
        title: "L-size and XL-size boards",
        description:
          "Single-clamp boards up to 410 × 560 mm and double-clamp boards up to 800 × 560 mm with the long-board option.",
      },
      {
        icon: "scale",
        title: "Heavier components",
        description: "Handles PCBs up to 4 kg and component heights up to 55 mm.",
      },
      {
        icon: "view_week",
        title: "Wide feeder variety",
        description:
          "Tape, stick, radial, axial, tray and bulk feeders, with custom feeders available.",
      },
      {
        icon: "public",
        title: "Global support",
        description:
          "Backed by JUKI's worldwide support network and customization response.",
      },
    ],
    keySpecs: [
      { label: "Board size (double clamp, XL)", value: "800 × 560 mm" },
      { label: "Component height", value: "28 mm / 55 mm" },
      { label: "Placement accuracy (laser)", value: "±0.05 mm" },
      { label: "Mass (approximately)", value: "1,760–1,985 kg" },
    ],
    specColumns: [
      { id: "jm20L", label: "L-size board" },
      { id: "jm20XL", label: "XL-size board" },
    ],
    optionColumn: "jm20",
    feederColumn: "jm20",
    metaTitle: "JUKI JM-20 Multitask Platform",
    metaDescription:
      "JUKI JM-20 advanced multitask platform for larger through-hole components and L/XL boards, with laser lead detection and up to 55 mm component height.",
  },
};

export function getJmProductContent(slug: string): JmProductContent | undefined {
  return jmProductContent[slug];
}

export type JmComparisonRow = {
  label: string;
  jm10: string;
  jm20: string;
};

export const jmComparisonRows: JmComparisonRow[] = [
  {
    label: "Board size — single clamp",
    jm10: "410 × 250 mm",
    jm20: "410 × 360 mm (L) · 410 × 560 mm (XL)",
  },
  {
    label: "Board size — double clamp",
    jm10: "—",
    jm20: "800 × 360 mm (L) · 800 × 560 mm (XL)",
  },
  { label: "PCB weight", jm10: "Max. 2 kg", jm20: "Max. 4 kg" },
  { label: "Component height", jm10: "28 mm", jm20: "28 mm / 55 mm" },
  { label: "Placement speed — chip", jm10: "17,500 CPH", jm20: "15,500 CPH" },
  { label: "Placement accuracy — laser", jm10: "±0.05 mm (3σ)", jm20: "±0.05 mm (3σ)" },
  { label: "Air consumption", jm10: "345 L/min", jm20: "50 L/min" },
  { label: "Mass (approximately)", jm10: "1,000 kg", jm20: "1,760–1,985 kg" },
];
