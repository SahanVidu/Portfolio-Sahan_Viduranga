import { Container } from "@/components/layout/container";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="hero-header fixed inset-x-0 top-0 z-40 border-b">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="focus-ring flex items-center gap-2 rounded-md text-sm font-semibold tracking-wide text-white"
          aria-label="Back to top"
        >
          <span>Portfolio</span>
          <span className="size-1 rounded-full bg-indigo-400" aria-hidden="true" />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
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
