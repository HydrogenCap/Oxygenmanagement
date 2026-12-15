export const projectSections = [
  { id: "before", title: "Before", suffix: "before" },
  { id: "plans", title: "Plans", suffix: "plans" },
  { id: "progress", title: "Progress", suffix: "in progress" },
  { id: "rooms", title: "Finished rooms", suffix: "finished room" },
  { id: "communal", title: "Communal spaces", suffix: "communal space" },
] as const;

export const projectSectionLinks = projectSections.map((section) => ({
  href: `#${section.id}`,
  label: section.title,
}));
