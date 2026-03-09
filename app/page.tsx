import { Button } from "@/components/Button";
import { CaseCard } from "@/components/CaseCard";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { CASES } from "@/content/cases";
import Link from "next/link";

export default function Home() {
  const heroCase = CASES[0]!;
  const featuredCases = CASES.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-[540px] w-[980px] -translate-x-1/2 rounded-full bg-foreground/[0.04] blur-3xl" />
          <div className="absolute -bottom-24 left-1/2 h-[420px] w-[840px] -translate-x-1/2 rounded-full bg-foreground/[0.03] blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-line" />
        </div>

        <Container className="relative pt-18 pb-20 md:pt-26 md:pb-26">
          <div className="grid items-end gap-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-line bg-surface/70 px-4 py-2 text-xs tracking-wide text-muted">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
                高端住宅 / 别墅 / 私宅 / 门窗系统方案设计与落地 / 代理品牌：WICONA 威克纳
              </div>

              <h1 className="mt-10 text-[44px] leading-[1.03] tracking-[-0.02em] md:text-[72px]">
                <span className="block font-semibold">杭州瑞雅窗宅科技</span>
                <span className="block font-semibold tracking-[-0.03em]">
                  有限公司
                </span>
                <span className="mt-5 block text-lg font-medium tracking-tight text-muted md:text-xl">
                  高端住宅门窗系统方案设计与落地
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-muted md:text-lg">
                我们以方案交付为目标，为杭州及周边高端住宅、别墅、私宅项目提供 WICONA 威克纳系统方案的测量、建模、效果预演、节点深化与安装交付服务。我们不以单品售卖为目标，而以立面比例、节点正确、性能成立与交付一致为标准。
              </p>

              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact">预约沟通</Button>
                <Button href="/cases" variant="ghost">
                  查看落地案例
                </Button>
              </div>

              <div className="mt-16 grid grid-cols-2 gap-7 border-t border-line pt-9 md:max-w-xl">
                <div>
                  <div className="text-xs tracking-wide text-muted">
                    核心维度
                  </div>
                  <div className="mt-2 text-sm font-medium tracking-tight">
                    气密 / 水密 / 隔声 / 保温
                  </div>
                </div>
                <div>
                  <div className="text-xs tracking-wide text-muted">
                    标准方法
                  </div>
                  <div className="mt-2 text-sm font-medium tracking-tight">
                    测量 · 建模 · 预演 · 落地
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/50">
                WICONA 威克纳系统方案应用案例
              </div>
              <CaseCard
                href={`/cases/${heroCase.slug}`}
                variant="preview"
                title={heroCase.title}
                type={heroCase.type}
                city={heroCase.city}
                highlight={heroCase.highlight}
                tags={heroCase.tags}
                previewImages={heroCase.previewImages}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 产品介绍 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <SectionHeading
            eyebrow="产品系统"
            title="门窗不是单品，是建筑系统的一部分"
            description="我们把立面比例、开启方式、五金策略、节点收口、排水逻辑与性能目标统一放进同一套方案标准里。代理品牌包含 WICONA 威克纳，服务对象以高端住宅、别墅、私宅项目为主。"
            actionHref="/process"
            actionLabel="查看服务流程"
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {[
              {
                name: "系统窗 / 外窗",
                desc: "适用于高端住宅立面、卧室与主要开窗区域。以性能边界与立面比例为双基准，在方案阶段统一洞口关系、开启逻辑与节点尺度。",
              },
              {
                name: "推拉 / 平开门",
                desc: "适用于客厅与露台连接、采光界面与主要通行区域。以动线、静音、五金策略与门槛节点为重点，确保长期使用稳定。",
              },
              {
                name: "连接空间（阳光房等）",
                desc: "适用于别墅庭院、露台封闭与半室外过渡空间。把结构、排水、收口和保温隔热作为整体问题处理，避免后期补救。",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-line bg-surface/80 py-5 px-6 transition-colors hover:bg-foreground/[0.02] dark:hover:bg-foreground/[0.04] md:py-6 md:px-6"
              >
                <div className="text-sm font-semibold tracking-tight text-foreground md:text-base">
                  {item.name}
                </div>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 服务流程（摘要） */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <SectionHeading
            eyebrow="服务流程"
            title="用秩序完成交付"
            description="以测量与建模为起点，以节点深化为核心，以安装交付与验收闭环为标准。"
            actionHref="/process"
            actionLabel="查看完整流程"
          />

          <div className="mt-8">
            <div className="rounded-2xl border border-line bg-surface/80">
              <div className="border-b border-line px-6 py-4 md:px-7 md:py-5">
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                  流程概览
                </div>
                <div className="mt-2 text-sm font-medium tracking-tight text-foreground/90">
                  现场测量 → 方案建模 → 效果预演 → 节点深化 → 安装交付
                </div>
              </div>

              <div className="p-5 md:p-7">
                <ol className="grid gap-3 md:grid-cols-5 md:gap-4">
                  {[
                    ["01", "现场测量", "复核洞口尺寸、结构关系与外立面条件，明确误差与限制。"],
                    ["02", "方案建模", "将开窗方式、分格、比例与节点条件在模型中先做成立。"],
                    ["03", "效果预演", "把关键视角、界面关系与材料观感提前确认，减少反复。"],
                    ["04", "节点深化", "收口、排水、五金安装空间与节点逻辑提前推演。"],
                    ["05", "安装交付", "以同一套标准完成落地、验收与结果确认。"],
                  ].map(([no, t, d]) => (
                    <li key={no} className="flex gap-4 md:flex-col">
                      <div className="flex shrink-0 items-baseline gap-3 md:gap-4">
                        <span className="text-[11px] font-medium uppercase tracking-widest text-foreground/50">
                          {no}
                        </span>
                        <span className="text-sm font-semibold tracking-tight text-foreground">
                          {t}
                        </span>
                      </div>
                      <p className="text-xs leading-6 text-muted md:mt-1">
                        {d}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs leading-6 text-muted">
                    适用项目：高端住宅 / 别墅 / 私宅
                  </div>
                  <div className="flex gap-3">
                    <Button href="/process" variant="ghost">
                      查看完整流程
                    </Button>
                    <Button href="/contact">预约沟通</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 方案介绍 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="text-xs tracking-wide text-muted">方案能力</div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                设计语言与工程逻辑同时成立
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted md:text-base md:leading-8">
                从比例到开启，从配置到节点。把“看起来对”与“可交付”统一在同一套标准里，并以可验收的方式落地。
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { k: "立面比例", v: "窗洞关系、分格与视觉秩序", note: "以可推演的方式建立共识" },
                  { k: "节点收口", v: "墙体 / 石材 / 金属 / 木作衔接", note: "以统一节点避免后期补救" },
                  { k: "性能策略", v: "风压、保温、隔声与安全冗余", note: "用边界条件替代主观判断" },
                  { k: "五金与维护", v: "开启手感、寿命与可维护性", note: "兼顾长期使用体验与后期维护" },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="rounded-2xl border border-line bg-surface p-6"
                  >
                    <div className="text-xs tracking-wide text-muted">
                      {item.k}
                    </div>
                    <div className="mt-2 text-sm font-semibold tracking-tight">
                      {item.v}
                    </div>
                    <div className="mt-4 h-px bg-line" />
                    <div className="mt-4 text-xs text-muted">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 为什么要测量、建模、出效果 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="text-xs tracking-wide text-muted">前期价值</div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                把风险留在前期，把结果交付到最后
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted md:text-base md:leading-8">
                测量与建模不是“加项”，而是高端交付的底层逻辑。尺寸、收口、排水、五金安装空间必须在施工前被识别、推演与固化。
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-2xl border border-line bg-surface">
                <ol className="relative divide-y divide-line px-5 py-1 md:px-7">
                  {[
                    {
                      step: "01",
                      title: "现场测量与复核",
                      desc: "洞口尺寸、结构与外立面条件一次性复核，明确误差与限制。",
                    },
                    {
                      step: "02",
                      title: "三维建模与节点推演",
                      desc: "关键节点在模型里先做一遍，确保收口、排水、五金逻辑可执行。",
                    },
                    {
                      step: "03",
                      title: "效果预演与清单固化",
                      desc: "关键视角先确认，清单明确化，让预算与交付边界更清晰。",
                    },
                    {
                      step: "04",
                      title: "生产 / 安装 / 验收闭环",
                      desc: "以统一标准跟进落地与验收，确保结果与方案一致、可验证。",
                    },
                  ].map((item) => (
                    <li key={item.step} className="py-5 md:py-6">
                      <div className="grid gap-3 md:grid-cols-12 md:items-start">
                        <div className="md:col-span-3">
                          <div className="inline-flex items-center gap-3">
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-background/60 text-xs font-medium tracking-tight">
                              {item.step}
                            </span>
                            <div className="text-sm font-semibold tracking-tight">
                              {item.title}
                            </div>
                          </div>
                        </div>
                        <div className="md:col-span-9">
                          <p className="text-sm leading-7 text-muted">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 落地案例精选 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <SectionHeading
            eyebrow="应用案例"
            title="WICONA 威克纳应用案例精选"
            description="案例呈现的是结果，真正决定结果的是测量、建模、预演、节点深化与交付标准。"
            actionHref="/cases"
            actionLabel="查看全部案例"
          />

          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-3 md:gap-8">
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

          <div className="mt-8 md:hidden">
            <Button href="/cases" variant="ghost" className="w-full">
              查看全部案例
            </Button>
          </div>
        </Container>
      </section>

      {/* 关于我们摘要 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <SectionHeading
            eyebrow="关于我们"
            title="把设计语言，落到可交付的工程细节"
            description="杭州瑞雅窗宅科技有限公司面向高端住宅、别墅与私宅客户，提供可落地的门窗系统方案设计与交付。代理品牌包括 WICONA 威克纳。我们不以单品售卖为目标，而以方案成立、节点正确、交付一致为标准。"
            actionHref="/about"
            actionLabel="了解我们"
          />

          <div className="mt-8 grid gap-4 md:grid-cols-12">
            <div className="rounded-2xl border border-line bg-surface p-6 md:col-span-8 md:p-7">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["克制", "少即是多的表达"],
                  ["准确", "用数据替代直觉"],
                  ["一致", "效果与交付同一标准"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-line bg-background/60 px-4 py-3"
                  >
                    <div className="text-xs tracking-wide text-muted">{k}</div>
                    <div className="mt-1.5 text-sm font-medium tracking-tight">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6 md:col-span-4 md:p-7">
              <div className="text-xs tracking-wide text-muted">开始合作</div>
              <div className="mt-3 text-lg font-semibold tracking-tight">
                先沟通，再进入测量与建模
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">
                准备图纸/现场照片/期望风格与预算区间。我们会给出明确的下一步建议。
              </p>
              <div className="mt-6">
                <Button href="/contact" className="w-full">
                  预约沟通
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ 摘要 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <SectionHeading
            eyebrow="FAQ"
            title="把关键问题提前说清楚"
            actionHref="/faq"
            actionLabel="查看全部 FAQ"
          />

          <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4 md:gap-4">
            {[
              [
                "你们是卖门窗还是做方案？",
                "以方案设计与落地为核心，门窗是结果的一部分。",
              ],
              [
                "为什么一定要前期测量、建模、出效果？",
                "把风险前置，用推演替代现场临时处理，减少返工。",
              ],
              [
                "如何开始合作？需要准备什么？",
                "图纸、照片、风格方向与预算区间即可，先沟通再决定下一步。",
              ],
              [
                "施工阶段还能做优化吗？",
                "可以。先做复核与节点风险评估，再确定可落地的优化路径。",
              ],
            ].map(([q, a]) => (
              <Link
                key={q}
                href="/faq"
                className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:bg-foreground/[0.02] dark:hover:bg-foreground/[0.05]"
              >
                <div className="text-sm font-semibold tracking-tight">{q}</div>
                <p className="mt-2 text-sm leading-7 text-muted">{a}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm text-foreground/70">
                  查看解答 <span aria-hidden>→</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 联系入口 */}
      <section className="border-t border-line bg-background">
        <Container className="py-14 md:py-18">
          <div className="rounded-2xl border border-line bg-surface/80 p-6 md:p-10">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <div className="text-xs tracking-wide text-muted">联系方式</div>
                <div className="mt-2 text-sm font-semibold tracking-tight text-foreground">
                  杭州瑞雅窗宅科技有限公司
                </div>
                <div className="mt-1 text-xs tracking-wide text-muted">
                  代理品牌：WICONA 威克纳
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  从一次专业沟通开始
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted md:text-base md:leading-8">
                  提供图纸 / 现场照片 / 期望风格与预算区间即可。我们会先判断项目阶段与风险点，再给出下一步：测量、建模、效果预演、节点深化与交付节奏。
                </p>

                <div className="mt-6 grid gap-3 md:max-w-xl md:grid-cols-3">
                  {[
                    ["电话", "17858934050"],
                    ["微信", "XGuanning"],
                    ["服务区域", "杭州及周边"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-xl border border-line bg-background/50 px-4 py-3"
                    >
                      <div className="text-xs tracking-wide text-muted">{k}</div>
                      <div className="mt-1.5 text-sm font-medium tracking-tight">
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button href="/contact" className="min-w-[200px]">
                    预约沟通
                  </Button>
                  <Button href="/process" variant="ghost" className="min-w-[180px]">
                    了解服务流程
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
