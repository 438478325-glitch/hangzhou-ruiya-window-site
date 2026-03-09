export type CaseItem = {
  slug: string;
  title: string;
  type: string;
  city: string;
  highlight: string;
  tags: string[];
  /** 首屏预览 / 卡片封面：[主图, 右上小图, 右下小图] */
  previewImages: [string, string, string];
  /** 详情页画廊（完整图集） */
  gallery: string[];
};

const BASE = "/cases";

export const CASES: CaseItem[] = [
  {
    slug: "lake-house",
    title: "湖畔私宅｜极简立面与高气密系统窗",
    type: "私宅",
    city: "杭州",
    highlight: "极简立面、节点深化、立面比例优化",
    tags: ["极简立面", "节点深化", "立面比例优化"],
    previewImages: [
      `${BASE}/lake-house/lake-house-01.jpg`,
      `${BASE}/lake-house/lake-house-02.jpg`,
      `${BASE}/lake-house/lake-house-03.jpg`,
    ],
    gallery: [
      `${BASE}/lake-house/lake-house-01.jpg`,
      `${BASE}/lake-house/lake-house-02.jpg`,
      `${BASE}/lake-house/lake-house-03.jpg`,
      `${BASE}/lake-house/lake-house-04.jpg`,
      `${BASE}/lake-house/lake-house-05.jpg`,
      `${BASE}/lake-house/lake-house-06.jpg`,
    ],
  },
  {
    slug: "city-villa",
    title: "城市别墅｜大玻璃采光与微通风方案",
    type: "别墅",
    city: "杭州",
    highlight: "大玻璃、微通风、舒适体验",
    tags: ["大玻璃", "微通风", "舒适体验"],
    previewImages: [
      `${BASE}/city-villa/city-villa-01.jpg`,
      `${BASE}/city-villa/city-villa-02.jpg`,
      `${BASE}/city-villa/city-villa-03.jpg`,
    ],
    gallery: [
      `${BASE}/city-villa/city-villa-01.jpg`,
      `${BASE}/city-villa/city-villa-02.jpg`,
      `${BASE}/city-villa/city-villa-03.jpg`,
      `${BASE}/city-villa/city-villa-04.jpg`,
      `${BASE}/city-villa/city-villa-05.jpg`,
      `${BASE}/city-villa/city-villa-06.jpg`,
    ],
  },
  {
    slug: "private-renovation",
    title: "私宅改造｜旧房门窗系统重构",
    type: "改造项目",
    city: "杭州",
    highlight: "前期建模、减少返工、提升完成度",
    tags: ["前期建模", "减少返工", "提升完成度"],
    previewImages: [
      `${BASE}/private-renovation/private-renovation-01.jpg`,
      `${BASE}/private-renovation/private-renovation-02.jpg`,
      `${BASE}/private-renovation/private-renovation-03.jpg`,
    ],
    gallery: [
      `${BASE}/private-renovation/private-renovation-01.jpg`,
      `${BASE}/private-renovation/private-renovation-02.jpg`,
      `${BASE}/private-renovation/private-renovation-03.jpg`,
      `${BASE}/private-renovation/private-renovation-04.jpg`,
    ],
  },
];

export function getCaseBySlug(slug: string): CaseItem | undefined {
  return CASES.find((c) => c.slug === slug);
}
