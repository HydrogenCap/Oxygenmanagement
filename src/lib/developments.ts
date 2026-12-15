export type ProjectGroup = "commercial" | "hmo";

export type Project = {
  slug: string;
  name: string;
  location: string;
  group: ProjectGroup;
  kind: string;
  summary: string;
  gaps: readonly string[];
  confirmFields?: readonly string[];
  imageLabel: string;
  compare: boolean;
};

export const developments: readonly Project[] = [
  {
    slug: "ivy-house",
    name: "Ivy House",
    location: "Bridgwater, Somerset",
    group: "commercial",
    kind: "Commercial-to-residential conversion",
    summary:
      "Ivy House is a commercial-to-residential conversion in Bridgwater, Somerset. It is large-scale co-living, with 17 en-suite bedrooms and 7 kitchenettes. The scope is design, construction and fit-out.",
    gaps: ["[to confirm: project status]"],
    imageLabel: "Ivy House, exterior",
    compare: true,
  },
  {
    slug: "banbury",
    name: "Banbury",
    location: "Banbury",
    group: "hmo",
    kind: "HMO conversion",
    summary: "Banbury is an HMO conversion.",
    gaps: ["[to confirm: project status]", "[to confirm: address and scope]"],
    imageLabel: "Banbury, exterior",
    compare: false,
  },
  {
    slug: "cheltenham",
    name: "Cheltenham",
    location: "Cheltenham",
    group: "hmo",
    kind: "HMO conversion",
    summary: "Cheltenham is an HMO conversion.",
    gaps: ["[to confirm: project status]", "[to confirm: address and scope]"],
    imageLabel: "Cheltenham, exterior",
    compare: false,
  },
  {
    slug: "croydon",
    name: "Croydon",
    location: "Croydon",
    group: "hmo",
    kind: "HMO conversion",
    summary: "Croydon is an HMO conversion.",
    gaps: ["[to confirm: project status]", "[to confirm: address and scope]"],
    imageLabel: "Croydon, exterior",
    compare: false,
  },
  {
    slug: "knowl-house",
    name: "Knowl House",
    location: "Abingdon, Oxfordshire",
    group: "hmo",
    kind: "Grade II* listed HMO conversion",
    summary:
      "Knowl House is a Grade II* listed detached building in Abingdon, Oxfordshire, converted to an HMO.",
    gaps: [],
    confirmFields: ["Status", "Scope", "Room count"],
    imageLabel: "Knowl House, exterior",
    compare: false,
  },
  {
    slug: "aldrich-road",
    name: "Aldrich Road",
    location: "Oxford",
    group: "hmo",
    kind: "Semi-detached HMO conversion",
    summary: "Aldrich Road is a semi-detached house in Oxford, converted to an HMO.",
    gaps: [],
    confirmFields: ["Status", "Scope", "Room count"],
    imageLabel: "Aldrich Road, exterior",
    compare: false,
  },
];

export const hmoCoverage =
  "Current HMOs across Oxfordshire, Gloucestershire, Shropshire, Somerset, Herefordshire, Northamptonshire and Croydon.";

export const projectGroups: readonly { id: ProjectGroup; title: string; text: string }[] = [
  {
    id: "commercial",
    title: "Commercial-to-residential",
    text: "A commercial building converted to large-scale co-living.",
  },
  {
    id: "hmo",
    title: "HMO conversions",
    text: hmoCoverage,
  },
];

export const somersetCareHome = {
  title: "Somerset care home conversion",
  summary: "A care home converted to residential use.",
  image: "/images/conversion-interior.jpg",
  imageAlt:
    "Bathroom part-way through a conversion, with a bath, toilet and basin fitted and the timber stud walls still open.",
} as const;

export function getDevelopment(slug: string) {
  return developments.find((project) => project.slug === slug);
}
