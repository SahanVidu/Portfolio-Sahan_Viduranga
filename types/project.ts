export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: readonly string[];
  href?: string;
};
