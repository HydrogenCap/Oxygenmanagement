export const projectSections = [
  { id: "before", title: "Before" },
  { id: "plans", title: "Plans" },
  { id: "progress", title: "Progress" },
  { id: "rooms", title: "Finished rooms" },
  { id: "communal", title: "Communal spaces" },
] as const;

export type GallerySectionId = (typeof projectSections)[number]["id"];
