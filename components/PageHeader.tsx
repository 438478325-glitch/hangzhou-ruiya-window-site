import { Container } from "./Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-line bg-background">
      <Container className="py-14 md:py-18">
        <div className="max-w-3xl">
          <div className="text-xs tracking-wide text-muted">{eyebrow}</div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 text-sm leading-7 text-muted md:text-base md:leading-8">
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

