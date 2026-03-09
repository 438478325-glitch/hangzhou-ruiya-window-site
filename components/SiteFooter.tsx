import Link from "next/link";
import { Container } from "./Container";
import { Button } from "./Button";

const FOOT = [
  { href: "/brand", label: "代理品牌" },
  { href: "/cases", label: "落地案例" },
  { href: "/about", label: "关于我们" },
  { href: "/process", label: "服务流程" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "联系方式" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background">
      <Container className="py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-sm font-semibold tracking-tight">
              杭州瑞雅窗宅科技有限公司
            </div>
            <div className="mt-2 text-xs tracking-wide text-muted">
              代理品牌：WICONA 威克纳
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted">
              高端住宅、别墅、私宅门窗方案设计与落地。以测量、建模与效果预演为起点，
              将立面比例、节点收口与交付验收统一在同一套标准里。
            </p>

            <div className="mt-8">
              <Button href="/contact" variant="ghost">
                预约沟通
              </Button>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs tracking-wide text-muted">服务方向</div>
            <div className="mt-4 grid gap-3 text-sm">
              {[
                "高端住宅 / 别墅 / 私宅门窗系统方案",
                "前期测量 / 建模推演 / 效果预演",
                "节点深化 / 安装交底 / 验收闭环",
              ].map((x) => (
                <div
                  key={x}
                  className="rounded-2xl border border-line bg-surface/60 px-4 py-3 text-foreground/80"
                >
                  {x}
                </div>
              ))}
            </div>

            <div className="mt-8 text-xs tracking-wide text-muted">联系方式</div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl border border-line bg-surface/60 px-4 py-3">
                <span className="text-muted">电话</span>
                <span className="font-medium tracking-tight">17858934050</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-line bg-surface/60 px-4 py-3">
                <span className="text-muted">微信</span>
                <span className="font-medium tracking-tight">XGuanning</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-line bg-surface/60 px-4 py-3">
                <span className="text-muted">服务区域</span>
                <span className="font-medium tracking-tight">杭州及周边</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            <div className="w-full">
              <div className="text-xs tracking-wide text-muted">导航</div>
              <div className="mt-4 grid grid-cols-2 gap-x-10 gap-y-3 text-sm md:grid-cols-1">
                {FOOT.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 text-xs text-muted">
          <p className="max-w-2xl leading-6">
            本网站涉及的品牌名称、产品名称及商标归其各自权利人所有。具体合作身份及授权范围以实际签署文件为准。
          </p>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>© {new Date().getFullYear()} 杭州瑞雅窗宅科技有限公司</div>
            <div className="tracking-wide">High-end • Minimal • Built to last</div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

