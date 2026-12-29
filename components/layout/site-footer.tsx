import { Container } from "@/components/layout/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Software Engineering Portfolio</p>
        <p>&copy; Portfolio</p>
      </Container>
    </footer>
  );
}
