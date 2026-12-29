import type { Project } from "@/types/project";

export const featuredProjects: readonly Project[] = [
  {
    id: "project-one",
    title: "Project One",
    description: "A scalable product concept built with an emphasis on clarity and performance.",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "project-two",
    title: "Project Two",
    description: "An interface exploration focused on accessible workflows and reusable systems.",
    technologies: ["React", "TypeScript", "Motion"],
  },
] as const;
