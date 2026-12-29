import { Container } from "@/components/layout/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Software Engineering Portfolio</p>
        <div className="flex items-center gap-4" aria-label="Social profiles">
          <span>GitHub</span>
          <span>LinkedIn</span>
          <p>&copy; Portfolio</p>
        </div>
      </Container>
    </footer>
  );
}
