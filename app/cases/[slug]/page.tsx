import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { getCaseBySlug, CASES } from "@/content/cases";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const ROUNDED = "rounded-2xl";

export async function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) return { title: "案例" };
  return {
    title: `${c.title}｜WICONA 威克纳应用案例`,
    description: `${c.title}，${c.city}，${c.type}。${c.highlight}。杭州瑞雅窗宅科技有限公司 WICONA 威克纳系统方案应用案例。`,
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) notFound();

  return (
    <main>
      <PageHeader
        eyebrow={c.type}
        title={c.title}
        description={`${c.city} · ${c.highlight}`}
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="rounded-full border border-line bg-surface/80 px-3 py-1">
              {c.city}
            </span>
            <span className="rounded-full border border-line bg-surface/80 px-3 py-1">
              {c.type}
            </span>
            {c.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-surface/60 px-3 py-1 text-foreground/70"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.gallery.map((src, i) => (
              <div
                key={src}
                className={`relative aspect-[4/3] w-full overflow-hidden bg-foreground/[0.04] ${ROUNDED}`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/cases"
              className="text-sm font-medium tracking-wide text-muted transition-colors hover:text-foreground"
            >
              ← 返回案例列表
            </Link>
            <Button href="/contact" className="w-full sm:w-auto min-w-[200px]">
              预约沟通
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
