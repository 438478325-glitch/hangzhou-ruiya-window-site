import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { FAQS } from "@/content/faq";

export const metadata = {
  title: "常见问题｜杭州瑞雅窗宅科技｜WICONA 威克纳",
  description:
    "杭州瑞雅窗宅科技代理品牌 WICONA 威克纳，高端住宅门窗方案常见问题：测量、建模、效果预演、节点深化与交付。",
};

export default function FaqPage() {
  return (
    <main>
      <PageHeader
        eyebrow="FAQ"
        title="常见问题"
        description="我们把项目中最常被问到的问题整理在这里。若你的项目更复杂，建议直接预约沟通，我们会用更准确的方式给出边界与下一步建议。"
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <Accordion
                items={FAQS.map((x) => ({ title: x.q, content: x.a }))}
              />
            </div>
            <aside className="md:col-span-5">
              <div className="rounded-2xl border border-line bg-surface p-7 md:p-10">
                <div className="text-xs tracking-wide text-muted">建议</div>
                <div className="mt-3 text-lg font-semibold tracking-tight md:text-2xl">
                  先沟通，再进入测量与建模
                </div>
                <p className="mt-4 text-sm leading-7 text-muted md:text-base md:leading-8">
                  如果你处于设计或施工阶段，越早把门窗边界确定下来，越能避免返工与妥协。
                </p>
                <div className="mt-8">
                  <Button href="/contact" className="w-full">
                    预约沟通
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}

