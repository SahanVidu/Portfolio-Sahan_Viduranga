type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <header
      className={
        align === "center"
          ? "section-heading mx-auto max-w-2xl text-center"
          : "section-heading max-w-2xl"
      }
    >
      <p className="section-eyebrow mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
        {eyebrow}
      </p>
      <h2 className="section-title text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-muted">{description}</p>
      ) : null}
    </header>
  );
}
