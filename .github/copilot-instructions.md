# Portfolio Copilot Instructions

## Purpose

This repository is a premium personal portfolio for a Software Engineering undergraduate. Build a polished, credible, and lightweight product without inventing personal details, biographies, achievements, metrics, URLs, or project claims.

## Architecture

- `app/` contains App Router routes, layouts, metadata, and global styles.
- `components/layout/` contains shared page structure such as the header, footer, container, and providers.
- `components/sections/` contains composed homepage and route-level sections.
- `components/ui/` contains small reusable interface primitives.
- `components/projects/` contains portfolio project presentation components.
- `data/` contains typed static content and future content sources.
- `hooks/` contains reusable client hooks.
- `lib/` contains framework-neutral utilities and constants.
- `types/` contains shared TypeScript domain types.

Use Server Components by default. Add `"use client"` only for state, browser APIs, themes, or interaction. Keep client boundaries small and composition-friendly.

## Technology

- Next.js App Router
- React and strict TypeScript
- Tailwind CSS
- Motion for purposeful entrance and micro-interaction animation
- Lucide React for icons
- `next-themes` for system-aware theme switching

Avoid adding dependencies unless they materially reduce implementation complexity or meet a concrete requirement.

## Design Direction

- Premium, restrained, recruiter-focused, and editorial.
- Light theme: background `#FAFAFA`, surface `#FFFFFF`, card `#F4F4F5`, primary `#18181B`, secondary `#71717A`, accent `#4F46E5`.
- Dark theme: background `#09090B`, surface `#111114`, card `#18181B`, primary `#FAFAFA`, secondary `#A1A1AA`, accent `#6366F1`.
- Implement themes with CSS variables and Tailwind-compatible tokens under `@theme inline`.
- Thin borders, generous whitespace, compact corners, and clear typographic hierarchy.
- Strong typographic hierarchy with balanced headlines.
- Subtle motion that respects `prefers-reduced-motion`.
- Responsive behavior that remains usable from mobile through desktop.
- Light and dark themes should share the same hierarchy and contrast.

## Coding Conventions

- Enable and preserve strict TypeScript settings.
- Prefer explicit named exports and inferred Server Component return types.
- Use `readonly` types for static content collections.
- Keep data separate from components.
- Use semantic HTML, descriptive accessible names, visible keyboard focus, and native controls.
- Use Next.js metadata and `next/font` for SEO and performance.
- Use Next.js `Image` when visual assets are introduced.
- Do not fabricate copy or claims. Use clearly identified placeholder names such as `Project One` until real content is supplied.
- Do not add external links without supplied destinations.
- Verify changes with lint and a production build.
