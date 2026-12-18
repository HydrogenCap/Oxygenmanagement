import { photos, type ProjectGallery, type SitePhoto } from "@/lib/photos";
import type { GallerySectionId } from "@/lib/projectSections";

export type ProjectSection = {
  title: string;
  body: string;
};

export type ProjectFacts = {
  status?: string;
  scope?: string;
  rooms?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  sections: readonly ProjectSection[];
  facts: ProjectFacts;
  image: SitePhoto;
  gallery: ProjectGallery;
  gallerySections?: readonly GallerySectionId[];
  comparison?: {
    before: SitePhoto;
    after: SitePhoto;
  };
};

export const portfolioIntro =
  "Commercial-to-residential and HMO conversions in Bridgwater, Abingdon, Oxford, Banbury, Cheltenham and Croydon, with three new-build HMOs approved in Bridgwater.";

export const hmoCoverage =
  "Current HMOs are across Oxfordshire, Gloucestershire, Shropshire, Somerset, Herefordshire, Northamptonshire and Croydon.";

export const legacyDevelopmentRedirects = [
  ["ivy-house", "bridgwater-co-living"],
  ["banbury", "banbury-hmo"],
  ["cheltenham", "cheltenham-hmo"],
  ["croydon", "croydon-hmo"],
  ["knowl-house", "abingdon-listed-hmo"],
  ["aldrich-road", "oxford-hmo"],
] as const;

export function formatFacts(facts: ProjectFacts) {
  return [
    facts.status ? `Status: ${facts.status}` : null,
    facts.scope ? `Scope: ${facts.scope}` : null,
    facts.rooms ? `Rooms: ${facts.rooms}` : null,
  ]
    .filter((part): part is string => Boolean(part))
    .join(" · ");
}

export const developments: readonly Project[] = [
  {
    slug: "bridgwater-co-living",
    name: "17-bed co-living conversion, Bridgwater (TA6)",
    summary: "A former care home in Bridgwater, Somerset, converted to large-scale co-living.",
    sections: [
      {
        title: "The building",
        body: "The building was a care home before the conversion.",
      },
      {
        title: "The work",
        body: "Oxygen Management carried out the design, construction and fit-out.",
      },
      {
        title: "The result",
        body: "The finished building has 17 en-suite bedrooms and 7 kitchenettes. Carpets are being fitted, and practical completion is expected in early January 2027.",
      },
    ],
    facts: {
      status: "nearing completion, early January 2027",
      scope: "design, construction and fit-out",
      rooms: "17 en-suite bedrooms, 7 kitchenettes",
    },
    image: photos.studioKitchen,
    gallery: {
      before: photos.plasterShell,
      plans: photos.floorPlan,
      progress: photos.brickShell,
      rooms: photos.doorwayBedroom,
      communal: photos.heroLiving,
    },
    comparison: {
      before: photos.strippedChimney,
      after: photos.finishedAttic,
    },
  },
  {
    slug: "bridgwater-new-builds",
    name: "30 new-build bedrooms in three HMOs, Bridgwater (TA6)",
    summary: "Planning permission is in place for three new-build HMOs in Bridgwater, Somerset.",
    sections: [
      {
        title: "The scheme",
        body: "There will be three buildings, with 8, 10 and 12 bedrooms. Every bedroom is en-suite.",
      },
    ],
    facts: {
      status: "planning permission granted",
      rooms: "30 en-suite bedrooms across three HMOs",
    },
    image: photos.brickShell,
    gallery: {
      before: photos.emptyRoom,
      plans: photos.drawingTable,
      progress: photos.ladderRoom,
      rooms: photos.doorwayBedroom,
      communal: photos.smallKitchenette,
    },
    gallerySections: ["plans"],
  },
  {
    slug: "banbury-hmo",
    name: "6-bed HMO, Banbury (OX16)",
    summary: "A 6-bed mid-terrace HMO in Banbury, Oxfordshire, given a light refurbishment.",
    sections: [
      {
        title: "The building",
        body: "A mid-terrace house, now a 6-bed HMO.",
      },
      {
        title: "The work",
        body: "A light refurbishment.",
      },
      {
        title: "The result",
        body: "A 6-bed HMO.",
      },
    ],
    facts: {
      scope: "light refurbishment",
      rooms: "6 bedrooms",
    },
    image: photos.platformBedroom,
    gallery: {
      before: photos.emptyRoom,
      plans: photos.planTools,
      progress: photos.renoTools,
      rooms: photos.atticBedroom,
      communal: photos.smallKitchenette,
    },
  },
  {
    slug: "cheltenham-hmo",
    name: "8-bed HMO conversion for social housing, Cheltenham (GL51)",
    summary: "The latest Cheltenham project is a house converted to an HMO for social housing.",
    sections: [
      {
        title: "The building",
        body: "An end-terrace house.",
      },
      {
        title: "The work",
        body: "Conversion from 3 bedrooms to 8 bedrooms.",
      },
      {
        title: "The result",
        body: "An 8-bed HMO let as social housing.",
      },
    ],
    facts: {
      scope: "HMO conversion",
      rooms: "8 bedrooms",
    },
    image: photos.timberBathroom,
    gallery: {
      before: photos.paintedDoorway,
      plans: photos.drawingTable,
      progress: photos.ladderRoom,
      rooms: photos.stoneBathroom,
      communal: photos.kitchenetteBath,
    },
  },
  {
    slug: "croydon-hmo",
    name: "6-bed HMO, Croydon (CR0)",
    summary: "A 6-bed semi-detached HMO in Croydon.",
    sections: [
      {
        title: "The building",
        body: "A semi-detached house.",
      },
    ],
    facts: {
      rooms: "6 bedrooms",
    },
    image: photos.windowKitchenette,
    gallery: {
      before: photos.strippedChimney,
      plans: photos.floorPlan,
      progress: photos.brickStone,
      rooms: photos.metroShower,
      communal: photos.brickShelves,
    },
  },
  {
    slug: "abingdon-listed-hmo",
    name: "34-bed Grade II* listed HMO, Abingdon (OX14)",
    summary:
      "A Grade II* listed detached building in Abingdon, Oxfordshire, converted to a 34-bed HMO.",
    sections: [
      {
        title: "The building",
        body: "A detached, Grade II* listed building.",
      },
      {
        title: "The result",
        body: "A 34-bed HMO, held long-term.",
      },
    ],
    facts: {
      rooms: "34 bedrooms",
    },
    image: photos.brickStaircase,
    gallery: {
      before: photos.stoneBeams,
      plans: photos.planTools,
      progress: photos.brickRail,
      rooms: photos.platformBedroom,
      communal: photos.brickLiving,
    },
  },
  {
    slug: "oxford-hmo",
    name: "8-bed HMO, Oxford (OX2)",
    summary: "An 8-bed semi-detached house in Oxford, converted to an HMO.",
    sections: [
      {
        title: "The building",
        body: "A semi-detached house.",
      },
      {
        title: "The result",
        body: "An 8-bed HMO.",
      },
    ],
    facts: {
      rooms: "8 bedrooms",
    },
    image: photos.linenBedroom,
    gallery: {
      before: photos.bathPipes,
      plans: photos.drawingTable,
      progress: photos.renoTools,
      rooms: photos.stoneBasin,
      communal: photos.studioKitchen,
    },
  },
];

export function getDevelopment(slug: string) {
  return developments.find((project) => project.slug === slug);
}
