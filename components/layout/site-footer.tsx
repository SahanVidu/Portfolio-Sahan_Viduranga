import { Container } from "@/components/layout/container";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-border">
      <Container className="flex flex-col gap-4 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium tracking-wide text-foreground">
          Software Engineering Portfolio
        </p>
        <p>SLIIT <span className="px-2 text-accent">/</span> Sri Lanka</p>
      </Container>
    </footer>
  );
}
