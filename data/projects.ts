import type { Project } from "@/types/project";

export const featuredProjects: readonly Project[] = [
  {
    id: "cinnaceylon",
    title: "CinnaCeylon",
    description: "A software project focused on Ceylon cinnamon-related digital workflows.",
    technologies: [],
  },
  {
    id: "weather-analytics",
    title: "Weather Analytics",
    description: "An analytics-focused project for exploring weather data and insights.",
    technologies: [],
  },
  {
    id: "equalride",
    title: "EqualRide",
    description: "A software project exploring equitable and accessible ride experiences.",
    technologies: [],
  },
  {
    id: "healthcare-microservices",
    title: "Healthcare Microservices",
    description: "A microservices-oriented software project in the healthcare domain.",
    technologies: [],
  },
  {
    id: "studyconnect",
    title: "StudyConnect",
    description: "A project intended to connect students and academic study activities.",
    technologies: [],
  },
  {
    id: "aquarecover",
    title: "AquaRecover",
    description: "A software project associated with water recovery and environmental systems.",
    technologies: [],
  },
] as const;
