import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata = {
  title: "服务流程｜WICONA 威克纳系统方案｜杭州瑞雅窗宅科技",
  description:
    "杭州瑞雅窗宅科技 WICONA 威克纳系统方案服务流程：现场测量、方案建模、效果预演、节点深化、安装交付。",
};

const STEPS = [
  {
    no: "01",
    title: "现场测量",
    desc: "复核洞口尺寸、墙体结构与外立面条件，明确误差与限制；用数据建立边界，而不是靠经验猜测。",
    points: ["洞口尺寸复核", "外立面条件与排水路径", "风险点与优先级"],
  },
  {
    no: "02",
    title: "方案建模",
    desc: "建立三维模型，确定开启方式、分格比例与核心配置；让“好看”与“好用”在同一套逻辑里成立。",
    points: ["开启方式与动线", "分格与视觉秩序", "性能策略与配置建议"],
  },
  {
    no: "03",
    title: "效果预演",
    desc: "通过效果预演与关键视角校核，让业主、设计与施工对最终呈现形成共识，并固化清单与边界。",
    points: ["关键视角对齐", "材料/颜色/细部统一", "清单固化与预算边界"],
  },
  {
    no: "04",
    title: "节点深化",
    desc: "把最容易出问题的地方前置解决：收口、排水、五金安装空间与施工顺序，避免现场临时处理。",
    points: ["收口与交界面", "排水与防渗", "五金与安装空间"],
  },
  {
    no: "05",
    title: "安装交付",
    desc: "以方案为标准，跟进安装、交底与验收。交付不是结束，而是对前期准确性的验证。",
    points: ["安装交底", "过程检查与纠偏", "验收要点与维护建议"],
  },
];

export default function ProcessPage() {
  return (
    <main>
      <PageHeader
        eyebrow="服务流程"
        title="把不确定性留在前期，把结果交付到最后"
        description="高端门窗项目的成本，往往不是花在“买贵了”，而是花在返工、妥协与不可控。我们的流程围绕“前置、推演、固化、验证”建立，确保每一步都能被复盘。"
      />

      <section className="bg-background">
        <Container className="py-14 md:py-18">
          <div className="grid gap-4">
            {STEPS.map((s) => (
              <div
                key={s.no}
                className="rounded-2xl border border-line bg-surface p-7 md:p-10"
              >
                <div className="grid gap-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-4">
                    <div className="text-xs tracking-wide text-muted">
                      Step {s.no}
                    </div>
                    <div className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">
                      {s.title}
                    </div>
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-sm leading-7 text-muted md:text-base md:leading-8">
                      {s.desc}
                    </p>
                    <div className="mt-6 grid gap-3 md:grid-cols-3">
                      {s.points.map((p) => (
                        <div
                          key={p}
                          className="rounded-2xl border border-line bg-background/60 px-4 py-3 text-sm text-foreground/80"
                        >
                          {p}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow-soft)] md:p-10">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <div className="text-xs tracking-wide text-muted">开始合作</div>
                <div className="mt-3 text-lg font-semibold tracking-tight md:text-2xl">
                  先沟通，再决定是否进入测量与建模
                </div>
                <p className="mt-3 text-sm leading-7 text-muted md:text-base md:leading-8">
                  准备建筑图/现场照片/期望风格即可。我们会根据项目阶段给出可落地的下一步建议。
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

