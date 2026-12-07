export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "recon-drone-tracker",
    name: "Recon Drone Tracker",
    description:
      "A dashboard that logs drone patrols, flight times and the areas each unit has covered.",
  },
  {
    slug: "armory-inventory-system",
    name: "Armory Inventory System",
    description:
      "Records equipment that is issued and returned, so the quartermaster knows what is in stock.",
  },
  {
    slug: "mission-briefing-board",
    name: "Mission Briefing Board",
    description:
      "A task board where a squad leader posts objectives, assigns members and tracks progress.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
