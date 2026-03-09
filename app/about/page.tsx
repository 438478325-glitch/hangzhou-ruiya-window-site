import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import Link from "next/link";

export const metadata = {
  title: "关于我们｜杭州瑞雅窗宅科技有限公司",
  description:
    "杭州瑞雅窗宅科技有限公司，代理品牌 WICONA 威克纳。高端住宅、别墅、私宅门窗系统方案设计与落地，杭州及周边。",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="关于我们"
        title="把设计语言，落到可交付的工程细节"
        description="杭州瑞雅窗宅科技有限公司，WICONA 威克纳系统解决方案服务商。面向高端住宅、别墅与私宅客户提供门窗方案设计与落地服务。"
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow-soft)] md:p-8">
                <div className="text-xs tracking-wide text-muted">主体与代理</div>
                <div className="mt-3 text-sm font-semibold tracking-tight">
                  杭州瑞雅窗宅科技有限公司
                </div>
                <div className="mt-1 text-xs tracking-wide text-muted">
                  代理品牌：WICONA 威克纳
                </div>
                <div className="mt-6 text-xs tracking-wide text-muted">品牌理念</div>
                <h2 className="mt-4 text-xl font-semibold tracking-tight md:text-2xl">
                  方案先行，不以堆料取胜
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted md:text-base md:leading-8">
                  门窗是建筑边界，也是生活边界。我们更愿意把时间花在前期推演：把尺寸、开启、分格、
                  节点收口与维护成本一次性想清楚，再进入生产与安装。
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-7">
                  {[
                    { k: "克制", v: "少即是多的表达" },
                    { k: "准确", v: "用数据替代直觉" },
                    { k: "耐久", v: "长期稳定与可维护" },
                    { k: "一致", v: "效果与交付同一标准" },
                  ].map((it) => (
                    <div key={it.k}>
                      <div className="text-xs tracking-wide text-muted">
                        {it.k}
                      </div>
                      <div className="mt-2 text-sm font-medium tracking-tight">
                        {it.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="text-xs tracking-wide text-muted">我们如何服务</div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
                从“能做”到“做得对”
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted md:text-base md:leading-8">
                高端门窗项目的难点，往往不在产品本身，而在“上下游的边界”：
                洞口条件、外立面材料、墙体结构、室内木作/金属收口、排水路径与安装精度。
                我们的工作是把这些边界整合成一套可执行的方案。
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: "以测量为起点",
                    desc: "洞口、结构与现场条件必须被复核。没有可靠数据，所有“高级”都不稳。",
                  },
                  {
                    title: "以建模来推演",
                    desc: "关键节点先在模型里做一遍：收口、排水、五金与安装空间一次性校核。",
                  },
                  {
                    title: "以效果做共识",
                    desc: "效果预演不是渲染图，而是把比例、分格与材料组合提前锁定。",
                  },
                  {
                    title: "以交付做验证",
                    desc: "用同一套标准跟进安装与验收，确保最终呈现与方案一致。",
                  },
                ].map((it) => (
                  <div
                    key={it.title}
                    className="rounded-2xl border border-line bg-surface p-7"
                  >
                    <div className="text-sm font-semibold tracking-tight">
                      {it.title}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted">{it.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact">预约沟通</Button>
                <Link
                  href="/process"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-transparent px-5 text-sm font-medium tracking-wide text-foreground transition-colors hover:bg-foreground/[0.04] dark:hover:bg-foreground/[0.06]"
                >
                  了解服务流程
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

