"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "./Container";

const NAV = [
  { href: "/brand", label: "代理品牌" },
  { href: "/cases", label: "落地案例" },
  { href: "/about", label: "关于我们" },
  { href: "/process", label: "服务流程" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "联系方式" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50",
        "backdrop-blur supports-[backdrop-filter]:bg-background/70",
        scrolled ? "border-b border-line" : "",
      ].join(" ")}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex flex-col justify-center gap-0.5 tracking-tight"
          aria-label="杭州瑞雅窗宅科技有限公司，代理品牌 WICONA 威克纳"
        >
          <span className="text-sm font-semibold leading-tight text-foreground">
            杭州瑞雅窗宅科技有限公司
          </span>
          <span className="text-[11px] leading-tight text-foreground/70">
            高端住宅门窗系统方案设计与落地
          </span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-muted">
            代理品牌：WICONA 威克纳
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-full border border-line bg-surface px-4 text-sm font-medium tracking-wide transition-colors hover:bg-foreground/[0.04] dark:hover:bg-foreground/[0.06]"
        >
          预约沟通
        </Link>
      </Container>
    </header>
  );
}

