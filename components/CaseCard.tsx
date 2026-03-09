import Image from "next/image";
import Link from "next/link";

/** 统一图片圆角与展示：少裁切主体与节点，保持克制 */
const IMG_ROUNDED = "rounded-2xl";
const IMG_OBJECT = "object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]";

export function CaseCard({
  href,
  title,
  type,
  city,
  highlight,
  tags,
  variant = "standard",
  previewImages,
  coverImage,
}: {
  href: string;
  title: string;
  type: string;
  city: string;
  highlight: string;
  tags: string[];
  variant?: "standard" | "preview";
  /** preview 时：[主图, 右上小图, 右下小图]；standard 时可选作封面 */
  previewImages?: [string, string, string];
  /** standard 时封面图，不传则用 previewImages?.[0] */
  coverImage?: string;
}) {
  if (variant === "preview") {
    const [main, small1, small2] = previewImages ?? [null, null, null];
    const hasImages = main && small1 && small2;

    return (
      <Link href={href} className="group block">
        <div className="grid grid-cols-12 gap-1.5 md:gap-2">
          <div className={`col-span-8 row-span-2 relative min-h-[160px] overflow-hidden ${IMG_ROUNDED} md:min-h-[220px] aspect-[4/3] md:aspect-[3/2]`}>
            {hasImages ? (
              <Image
                src={main}
                alt=""
                fill
                className={IMG_OBJECT}
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.08] via-foreground/[0.03] to-foreground/[0.05]" />
            )}
          </div>
          <div className={`col-span-4 relative aspect-[4/3] overflow-hidden ${IMG_ROUNDED}`}>
            {hasImages ? (
              <Image
                src={small1}
                alt=""
                fill
                className={IMG_OBJECT}
                sizes="(max-width: 768px) 25vw, 16vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.06] to-foreground/[0.02]" />
            )}
          </div>
          <div className={`col-span-4 relative aspect-[4/3] overflow-hidden ${IMG_ROUNDED}`}>
            {hasImages ? (
              <Image
                src={small2}
                alt=""
                fill
                className={IMG_OBJECT}
                sizes="(max-width: 768px) 25vw, 16vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.05] to-foreground/[0.02]" />
            )}
          </div>
        </div>

        <div className="mt-4 md:mt-5">
          <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-foreground/45">
            {type} · {city}
          </div>
          <div className="mt-1.5 text-base font-semibold tracking-tight text-foreground md:text-lg">
            {title}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] uppercase tracking-widest text-foreground/40">
            {tags.slice(0, 4).map((t, i) => (
              <span key={t}>
                {t}
                {i < Math.min(3, tags.length - 1) ? (
                  <span className="ml-2.5 text-foreground/20">·</span>
                ) : null}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium tracking-wide text-foreground/60 transition-colors group-hover:text-foreground/80">
            查看案例
            <span aria-hidden className="text-foreground/35">→</span>
          </div>
        </div>
      </Link>
    );
  }

  const cover = coverImage ?? previewImages?.[0];

  return (
    <Link href={href} className="group block">
      <div className={`relative aspect-[3/2] w-full overflow-hidden ${IMG_ROUNDED} bg-foreground/[0.04]`}>
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.07] via-foreground/[0.03] to-foreground/[0.01] transition-colors group-hover:from-foreground/[0.06] group-hover:via-foreground/[0.04]" />
        )}
      </div>

      <div className="mt-5">
        <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/50">
          {type} · {city}
        </div>
        <div className="mt-2 text-base font-semibold tracking-tight text-foreground md:text-lg">
          {title}
        </div>
        <p className="mt-2 text-sm leading-6 text-foreground/60 line-clamp-2">
          {highlight}
        </p>
        <div className="mt-5 flex items-center gap-2 text-xs font-medium tracking-wide text-foreground/60 transition-colors group-hover:text-foreground/80">
          查看细节
          <span aria-hidden className="text-foreground/40">→</span>
        </div>
      </div>
    </Link>
  );
}
