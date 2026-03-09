import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <div className="text-xs tracking-wide text-muted">{eyebrow}</div>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted md:text-base md:leading-8">
            {description}
          </p>
        ) : null}
      </div>
      {actionHref && actionLabel ? (
        <div className="md:col-span-5 md:flex md:justify-end">
          <Link
            href={actionHref}
            className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-foreground"
          >
            {actionLabel}
            <span aria-hidden className="text-foreground/50">
              →
            </span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

