import { photos, type ProjectGallery, type SitePhoto } from "@/lib/photos";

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
  image: SitePhoto;
  gallery: ProjectGallery;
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
    image: photos.studioKitchen,
    gallery: {
      before: photos.plasterShell,
      plans: photos.floorPlan,
      progress: photos.brickShell,
      rooms: photos.doorwayBedroom,
      communal: photos.heroLiving,
    },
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
    image: photos.platformBedroom,
    gallery: {
      before: photos.emptyRoom,
      plans: photos.planTools,
      progress: photos.renoTools,
      rooms: photos.atticBedroom,
      communal: photos.smallKitchenette,
    },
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
    image: photos.timberBathroom,
    gallery: {
      before: photos.paintedDoorway,
      plans: photos.drawingTable,
      progress: photos.ladderRoom,
      rooms: photos.stoneBathroom,
      communal: photos.kitchenetteBath,
    },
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
    image: photos.windowKitchenette,
    gallery: {
      before: photos.strippedChimney,
      plans: photos.floorPlan,
      progress: photos.brickStone,
      rooms: photos.metroShower,
      communal: photos.brickShelves,
    },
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
    image: photos.brickStaircase,
    gallery: {
      before: photos.stoneBeams,
      plans: photos.planTools,
      progress: photos.brickRail,
      rooms: photos.platformBedroom,
      communal: photos.brickLiving,
    },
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
    image: photos.linenBedroom,
    gallery: {
      before: photos.bathPipes,
      plans: photos.drawingTable,
      progress: photos.renoTools,
      rooms: photos.stoneBasin,
      communal: photos.studioKitchen,
    },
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
