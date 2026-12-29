import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
] as const;

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <Container className="flex h-24 items-center justify-between">
        <a
          href="#top"
          className="focus-ring grid size-10 place-items-center rounded-full border border-line bg-background text-sm font-semibold"
          aria-label="Back to top"
        >
          SE
        </a>
        <nav className="glass flex items-center gap-1 rounded-full border p-1" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  );
}
