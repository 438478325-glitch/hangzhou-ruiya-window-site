import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata = {
  title: "联系方式｜杭州瑞雅窗宅科技有限公司",
  description:
    "杭州瑞雅窗宅科技有限公司联系方式，代理品牌 WICONA 威克纳。服务区域杭州及周边，预约沟通。",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="联系方式"
        title="预约沟通"
        description="我们更擅长用一次专业沟通帮你判断项目阶段与关键风险点。留下需求，我们会给出清晰的下一步：测量、建模或节点深化。"
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="rounded-2xl border border-line bg-surface p-7 md:col-span-7 md:p-10">
              <div className="text-xs tracking-wide text-muted">主体公司</div>
              <div className="mt-3 text-lg font-semibold tracking-tight md:text-2xl">
                杭州瑞雅窗宅科技有限公司
              </div>
              <div className="mt-2 text-sm tracking-wide text-muted">
                代理品牌：WICONA 威克纳
              </div>

              <div className="mt-8 grid gap-4">
                <div className="flex items-start justify-between gap-6 rounded-2xl border border-line bg-background/60 px-5 py-4">
                  <div>
                    <div className="text-xs tracking-wide text-muted">电话</div>
                    <div className="mt-2 text-sm font-medium tracking-tight">
                      17858934050
                    </div>
                  </div>
                  <div className="text-xs tracking-wide text-muted">建议工作日</div>
                </div>

                <div className="flex items-start justify-between gap-6 rounded-2xl border border-line bg-background/60 px-5 py-4">
                  <div>
                    <div className="text-xs tracking-wide text-muted">微信</div>
                    <div className="mt-2 text-sm font-medium tracking-tight">
                      XGuanning
                    </div>
                  </div>
                  <div className="text-xs tracking-wide text-muted">可发送图纸/照片</div>
                </div>

                <div className="flex items-start justify-between gap-6 rounded-2xl border border-line bg-background/60 px-5 py-4">
                  <div>
                    <div className="text-xs tracking-wide text-muted">服务区域</div>
                    <div className="mt-2 text-sm font-medium tracking-tight">
                      杭州及周边
                    </div>
                  </div>
                  <div className="text-xs tracking-wide text-muted">可按项目评估</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-7 md:col-span-5 md:p-10">
              <div className="text-xs tracking-wide text-muted">预约建议</div>
              <div className="mt-3 text-lg font-semibold tracking-tight md:text-2xl">
                让我们先把边界说清楚
              </div>
              <p className="mt-4 text-sm leading-7 text-muted md:text-base md:leading-8">
                建议准备：建筑图纸/平面与立面、现场照片、期望风格与预算区间。我们会先判断是否需要测量复核与建模推演，再进入清单固化。
              </p>

              <div className="mt-8">
                <Button href="tel:17858934050" className="w-full">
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

