import rose from "@/assets/rose.jpg";
import beige from "@/assets/beige.jpg";
import noir from "@/assets/noir.jpg";
import camel from "@/assets/camel.jpg";
import bordeaux from "@/assets/bordeaux.jpg";
import celineFront from "@/assets/b.jpg";
import celineOpen from "@/assets/a.jpg";
import celineStrap from "@/assets/Sans_titre.jpg";
import type { Dict, Lang } from "./i18n";

export type ColorId = "rose" | "beige" | "noir" | "camel" | "bordeaux";
export type ProductId = ColorId | "celine-triomphe";
export type ProductCategoryId = "cardholders" | "women-bags";
export type ProductType = "cardholder" | "handbag";

export type ProductCopy = {
  name: string;
  category: string;
  shortDesc: string;
  longDesc: string;
  packagingTitle: string;
  packagingIntro: string;
  packagingItems: string[];
  details: string[];
};

export type Product = {
  id: ProductId;
  categoryId: ProductCategoryId;
  type: ProductType;
  price: number;
  img: string;
  images: string[];
  copy?: Record<Lang, ProductCopy>;
};

export const CARDHOLDERS: Product[] = [
  { id: "rose", categoryId: "cardholders", type: "cardholder", price: 250, img: rose, images: [rose] },
  { id: "beige", categoryId: "cardholders", type: "cardholder", price: 250, img: beige, images: [beige] },
  { id: "noir", categoryId: "cardholders", type: "cardholder", price: 250, img: noir, images: [noir] },
  { id: "camel", categoryId: "cardholders", type: "cardholder", price: 250, img: camel, images: [camel] },
  { id: "bordeaux", categoryId: "cardholders", type: "cardholder", price: 250, img: bordeaux, images: [bordeaux] },
];

const celineCopy: Record<Lang, ProductCopy> = {
  fr: {
    name: "Celine Triomphe en cuir de veau brillant",
    category: "Sacs pour femme",
    shortDesc: "Un sac à main noir à l'allure sculpturale, signé par l'iconique fermoir Triomphe doré.",
    longDesc: "Le Celine Triomphe en cuir de veau brillant conjugue une silhouette nette et une présence intemporelle. Son noir profond et son fermoir doré composent une pièce élégante, pensée pour accompagner les instants qui comptent.",
    packagingTitle: "Emballage & accessoires",
    packagingIntro: "Votre sac est présenté avec :",
    packagingItems: ["Un dust bag Celine", "Une carte de présentation Celine", "Une boîte de présentation Celine"],
    details: ["Cuir de veau brillant", "Fermoir Triomphe doré", "Coloris noir"],
  },
  en: {
    name: "Celine Triomphe in Shiny Calfskin",
    category: "Women's Bags",
    shortDesc: "A sculptural black handbag finished with the iconic gold-toned Triomphe clasp.",
    longDesc: "The Celine Triomphe in Shiny Calfskin pairs a clean silhouette with timeless presence. Its deep black finish and gold-toned clasp create an elegant piece made for the moments that matter.",
    packagingTitle: "Packaging & Accessories",
    packagingIntro: "Your handbag is presented with:",
    packagingItems: ["A Celine dust bag", "A Celine presentation card", "A Celine presentation box"],
    details: ["Shiny calfskin", "Gold-toned Triomphe clasp", "Black finish"],
  },
  ar: {
    name: "حقيبة Celine Triomphe من جلد العجل اللامع",
    category: "حقائب نسائية",
    shortDesc: "حقيبة يد سوداء بتصميم منحوت، تزيّنها إبزيمة Triomphe الذهبية الأيقونية.",
    longDesc: "تجمع حقيبة Celine Triomphe من جلد العجل اللامع بين الخطوط النقية والحضور الخالد. يلتقي لونها الأسود العميق مع الإبزيمة الذهبية لتمنحك قطعة أنيقة ترافق اللحظات المهمة.",
    packagingTitle: "التغليف والإكسسوارات",
    packagingIntro: "تُقدّم حقيبتك مع:",
    packagingItems: ["كيس غبار من Celine", "بطاقة تقديم من Celine", "علبة تقديم من Celine"],
    details: ["جلد عجل لامع", "إبزيمة Triomphe ذهبية", "لون أسود"],
  },
};

export const WOMEN_BAGS: Product[] = [
  {
    id: "celine-triomphe",
    categoryId: "women-bags",
    type: "handbag",
    price: 499,
    img: celineFront,
    images: [celineFront, celineOpen, celineStrap],
    copy: celineCopy,
  },
];

export const PRODUCTS: Product[] = [...CARDHOLDERS, ...WOMEN_BAGS];
export const isProductId = (value: string): value is ProductId => PRODUCTS.some((product) => product.id === value);
export const isColorId = (value: string): value is ColorId => CARDHOLDERS.some((product) => product.id === value);

export function getProductCopy(product: Product, lang: Lang, t: Dict): ProductCopy {
  if (product.copy) return product.copy[lang];
  const color = t.colorsText[product.id as ColorId];
  return {
    name: color.name,
    category: t.category,
    shortDesc: t.shortDesc,
    longDesc: t.longDesc,
    packagingTitle: t.packaging,
    packagingIntro: t.packagingIntro,
    packagingItems: t.packItems,
    details: t.detailItems,
  };
}
