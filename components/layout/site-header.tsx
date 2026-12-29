import { Container } from "@/components/layout/container";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="focus-ring flex items-center gap-2 rounded-md text-sm font-semibold"
          aria-label="Back to top"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-xs text-white">
            SE
          </span>
          <span className="hidden sm:inline">Portfolio</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-card hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <div className="ml-1 border-l border-border pl-2">
            <ThemeToggle />
          </div>
        </nav>

        <MobileNavigation navigation={navigation} />
      </Container>
    </header>
  );
}
