import { Button } from "@/components/Button";
import { CaseCard } from "@/components/CaseCard";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { CASES } from "@/content/cases";
import Link from "next/link";

const SERVICES = [
  "前期测量",
  "三维建模",
  "效果预演",
  "节点深化",
  "安装交付",
];

const PROJECT_TYPES = [
  "高端住宅",
  "别墅",
  "私宅",
  "旧房改造项目",
];

const featuredCases = CASES.slice(0, 3);

export const metadata = {
  title: "代理品牌：WICONA 威克纳｜杭州瑞雅窗宅科技有限公司",
  description:
    "杭州瑞雅窗宅科技有限公司提供 WICONA 威克纳系统方案设计与落地服务，适用于高端住宅、别墅、私宅与旧房改造项目。",
};

export default function BrandPage() {
  return (
    <main>
      <PageHeader
        eyebrow="代理品牌"
        title="代理品牌：WICONA 威克纳"
        description="杭州瑞雅窗宅科技有限公司面向高端住宅、别墅、私宅项目，提供 WICONA 威克纳系统方案设计与落地服务。"
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="text-lg font-semibold tracking-tight md:text-xl">
                主体与品牌关系
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted md:text-base md:leading-8">
                杭州瑞雅窗宅科技有限公司为服务主体，代理品牌为 WICONA 威克纳。
                本网站展示内容为高端住宅门窗系统方案设计、节点深化与交付服务。
              </p>
            </div>

            <div className="md:col-span-6">
              <h2 className="text-lg font-semibold tracking-tight md:text-xl">
                服务内容
              </h2>
              <ul className="mt-4 space-y-3">
                {SERVICES.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface/80 px-4 py-3 text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/50" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-line bg-surface/80 p-6 md:p-8">
            <h2 className="text-lg font-semibold tracking-tight md:text-xl">
              适用项目
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {PROJECT_TYPES.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line bg-background/60 px-4 py-2 text-sm text-foreground/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-lg font-semibold tracking-tight md:text-xl">
              WICONA 威克纳应用案例
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              以下为杭州瑞雅窗宅科技有限公司提供的 WICONA 威克纳系统方案应用案例精选。
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
              {featuredCases.map((c) => (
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
            <div className="mt-8">
              <Button href="/cases" variant="ghost">
                查看全部案例
              </Button>
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-line bg-background/60 px-6 py-6 md:px-8 md:py-7">
            <p className="text-xs leading-6 text-muted">
              WICONA、威克纳等品牌名称及相关商标归其权利人所有。本页面用于说明代理品牌与服务内容，不构成官方主体声明。
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
