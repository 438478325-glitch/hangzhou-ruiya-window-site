import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const base =
    "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20";
  const styles: Record<Variant, string> = {
    primary:
      "bg-foreground text-background hover:bg-foreground/90 dark:hover:bg-foreground/92",
    ghost:
      "border border-line bg-transparent text-foreground hover:bg-foreground/[0.04] dark:hover:bg-foreground/[0.06]",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

