export const profile = {
  name: "Software Engineering Undergraduate",
  role: "Software Engineering Undergraduate",
  institution: "Sri Lanka Institute of Information Technology",
  institutionShort: "SLIIT",
  location: "Sri Lanka",
  interests: [
    "Full-stack development",
    "Mobile development",
    "Intelligent software systems",
    "AI / Machine Learning",
    "Internet of Things",
  ],
} as const;

export const skillGroups = [
  {
    title: "Frontend",
    items: ["Web interfaces", "Responsive layouts", "Reusable components"],
  },
  {
    title: "Backend",
    items: ["Application services", "API development", "Server-side systems"],
  },
  {
    title: "Databases",
    items: ["Data modeling", "Structured data", "Data persistence"],
  },
  {
    title: "Mobile",
    items: ["Mobile applications", "Cross-platform experiences"],
  },
  {
    title: "Tools",
    items: ["Version control", "Development workflows", "Project tooling"],
  },
] as const;
