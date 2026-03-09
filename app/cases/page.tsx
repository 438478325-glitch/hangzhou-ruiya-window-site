import { Button } from "@/components/Button";
import { CaseCard } from "@/components/CaseCard";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { CASES } from "@/content/cases";

export const metadata = {
  title: "应用案例｜WICONA 威克纳｜杭州瑞雅窗宅科技",
  description:
    "杭州瑞雅窗宅科技有限公司 WICONA 威克纳系统方案应用案例，高端住宅、别墅、私宅门窗方案落地。",
};

export default function CasesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="应用案例"
        title="WICONA 威克纳应用案例"
        description="杭州瑞雅窗宅科技有限公司提供的 WICONA 威克纳系统方案应用案例。每个项目遵循测量复核、建模推演、效果预演、节点深化与安装交付的同一套逻辑。"
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
            {CASES.map((c) => (
              <CaseCard
                key={c.slug}
                href={`/cases/${c.slug}`}
                title={c.title}
                city={c.city}
                type={c.type}
                highlight={c.highlight}
                tags={c.tags}
                previewImages={c.previewImages}
              />
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-line bg-surface p-7 md:p-10">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <div className="text-xs tracking-wide text-muted">下一步</div>
                <div className="mt-3 text-lg font-semibold tracking-tight md:text-2xl">
                  你的项目，适合哪种方案路径？
                </div>
                <p className="mt-3 text-sm leading-7 text-muted md:text-base md:leading-8">
                  无论是新建还是改造，我们都建议先做一次专业沟通：确认项目阶段、关键约束与风险点，再决定是否进入测量与建模。
                </p>
              </div>
              <div className="md:col-span-4 md:flex md:justify-end">
                <Button href="/contact" className="w-full md:w-[220px]">
                  预约沟通
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
