import rose from "@/assets/rose.jpg";
import beige from "@/assets/beige.jpg";
import noir from "@/assets/noir.jpg";
import camel from "@/assets/camel.jpg";
import bordeaux from "@/assets/bordeaux.jpg";
import celineFront from "@/assets/b.jpg";
import celineOpen from "@/assets/a.jpg";
import celineStrap from "@/assets/Sans_titre.jpg";
import lvMonogram from "@/assets/lv-alma-monogram.jpg.asset.json";
import lvBeige from "@/assets/lv-alma-beige.jpg.asset.json";
import lvDamier from "@/assets/lv-alma-damier.jpg.asset.json";
import lvBrown from "@/assets/lv-alma-brown.jpg.asset.json";
import givenchyBeige from "@/assets/givenchy-antigona-beige.jpg.asset.json";
import type { Dict, Lang } from "./i18n";

export type ColorId = "rose" | "beige" | "noir" | "camel" | "bordeaux";
export type ProductId = ColorId | "celine-triomphe" | "lv-alma-monogram" | "lv-alma-beige" | "lv-alma-damier" | "lv-alma-brown" | "givenchy-antigona-beige";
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
    name: "Celine Triomphe à finition brillante",
    category: "Sacs pour femme",
    shortDesc: "Un sac à main noir à l'allure sculpturale, signé par l'iconique fermoir Triomphe doré.",
    longDesc: "Le Celine Triomphe à finition brillante conjugue une silhouette nette et une présence intemporelle. Son noir profond et son fermoir doré composent une pièce élégante, pensée pour accompagner les instants qui comptent.",
    packagingTitle: "Emballage & accessoires",
    packagingIntro: "Votre sac est présenté avec :",
    packagingItems: ["Un dust bag Celine", "Une carte de présentation Celine", "Une boîte de présentation Celine"],
    details: ["Finition brillante", "Fermoir Triomphe doré", "Coloris noir"],
  },
  en: {
    name: "Celine Triomphe in a Shiny Finish",
    category: "Women's Bags",
    shortDesc: "A sculptural black handbag finished with the iconic gold-toned Triomphe clasp.",
    longDesc: "The Celine Triomphe in a shiny finish pairs a clean silhouette with timeless presence. Its deep black finish and gold-toned clasp create an elegant piece made for the moments that matter.",
    packagingTitle: "Packaging & Accessories",
    packagingIntro: "Your handbag is presented with:",
    packagingItems: ["A Celine dust bag", "A Celine presentation card", "A Celine presentation box"],
    details: ["Shiny finish", "Gold-toned Triomphe clasp", "Black finish"],
  },
  ar: {
    name: "حقيبة Celine Triomphe بتشطيب لامع",
    category: "حقائب نسائية",
    shortDesc: "حقيبة يد سوداء بتصميم منحوت، تزيّنها إبزيمة Triomphe الذهبية الأيقونية.",
    longDesc: "تجمع حقيبة Celine Triomphe بتشطيب لامع بين الخطوط النقية والحضور الخالد. يلتقي لونها الأسود العميق مع الإبزيمة الذهبية لتمنحك قطعة أنيقة ترافق اللحظات المهمة.",
    packagingTitle: "التغليف والإكسسوارات",
    packagingIntro: "تُقدّم حقيبتك مع:",
    packagingItems: ["كيس غبار من Celine", "بطاقة تقديم من Celine", "علبة تقديم من Celine"],
    details: ["تشطيب لامع", "إبزيمة Triomphe ذهبية", "لون أسود"],
  },
};

type LvText = { name: string; shortDesc: string; longDesc: string; details: string[] };

const lvCopy = (fr: LvText, en: LvText, ar: LvText): Record<Lang, ProductCopy> => ({
  fr: {
    ...fr,
    category: "Sacs pour femme",
    packagingTitle: "Emballage & accessoires",
    packagingIntro: "Votre sac est présenté avec :",
    packagingItems: ["Un dust bag LV", "Une carte LV", "Une boîte LV"],
  },
  en: {
    ...en,
    category: "Women's Bags",
    packagingTitle: "Packaging & Accessories",
    packagingIntro: "Your handbag is presented with:",
    packagingItems: ["An LV dust bag", "An LV card", "An LV box"],
  },
  ar: {
    ...ar,
    category: "حقائب نسائية",
    packagingTitle: "التغليف والإكسسوارات",
    packagingIntro: "تُقدّم حقيبتك مع:",
    packagingItems: ["كيس غبار LV", "بطاقة LV", "علبة LV"],
  },
});

const lvMonogramCopy = lvCopy(
  {
    name: "Louis Vuitton Alma BB Monogram Canvas",
    shortDesc: "Un classique intemporel habillé de l'iconique toile Monogram LV.",
    longDesc: "Un classique intemporel orné de l'iconique toile Monogram LV. Élégant, raffiné et parfait pour un luxe au quotidien. Livré avec un dust bag LV, une carte LV et une boîte LV.",
    details: ["Toile Monogram LV", "Finitions dorées", "Bandoulière amovible"],
  },
  {
    name: "Louis Vuitton Alma BB Monogram Canvas",
    shortDesc: "A timeless classic featuring the iconic LV Monogram canvas.",
    longDesc: "A timeless classic featuring the iconic LV Monogram canvas. Elegant, sophisticated, and perfect for everyday luxury. Comes with an LV dust bag, LV card, and LV box.",
    details: ["LV Monogram canvas", "Gold-toned finishes", "Removable strap"],
  },
  {
    name: "حقيبة Louis Vuitton Alma BB Monogram Canvas",
    shortDesc: "قطعة كلاسيكية خالدة بقماش Monogram الأيقوني من LV.",
    longDesc: "قطعة كلاسيكية خالدة تتزيّن بقماش Monogram الأيقوني من LV. أنيقة وراقية ومثالية لفخامة كل يوم. تأتي مع كيس غبار LV وبطاقة LV وعلبة LV.",
    details: ["قماش Monogram من LV", "لمسات ذهبية", "حزام كتف قابل للفصل"],
  },
);

const lvBeigeCopy = lvCopy(
  {
    name: "Louis Vuitton Alma BB Beige Monogram",
    shortDesc: "Un modèle raffiné dans une superbe finition Monogram beige.",
    longDesc: "Un modèle raffiné et élégant dans une superbe finition Monogram beige. L'alliance parfaite du style intemporel et de la sophistication. Livré avec un dust bag LV, une carte LV et une boîte LV.",
    details: ["Finition Monogram beige", "Finitions dorées", "Bandoulière amovible"],
  },
  {
    name: "Louis Vuitton Alma BB Beige Monogram",
    shortDesc: "A refined design in a beautiful beige Monogram finish.",
    longDesc: "A refined and elegant design in a beautiful beige Monogram finish. A perfect blend of timeless style and sophistication. Comes with an LV dust bag, LV card, and LV box.",
    details: ["Beige Monogram finish", "Gold-toned finishes", "Removable strap"],
  },
  {
    name: "حقيبة Louis Vuitton Alma BB Beige Monogram",
    shortDesc: "تصميم راقٍ بتشطيب Monogram بيج جميل.",
    longDesc: "تصميم راقٍ وأنيق بتشطيب Monogram بيج جميل. مزيج مثالي بين الأسلوب الخالد والرقي. تأتي مع كيس غبار LV وبطاقة LV وعلبة LV.",
    details: ["تشطيب Monogram بيج", "لمسات ذهبية", "حزام كتف قابل للفصل"],
  },
);

const lvDamierCopy = lvCopy(
  {
    name: "Louis Vuitton Alma BB Damier Ebene",
    shortDesc: "Une pièce chic habillée de l'iconique toile à damier Damier Ebene.",
    longDesc: "Une pièce chic et sophistiquée ornée de l'iconique toile à damier Damier Ebene, rehaussée d'élégants détails sombres. Un ajout intemporel à toute collection. Livré avec un dust bag LV, une carte LV et une boîte LV.",
    details: ["Toile Damier Ebene", "Détails sombres", "Bandoulière amovible"],
  },
  {
    name: "Louis Vuitton Alma BB Damier Ebene",
    shortDesc: "A chic piece featuring the iconic Damier Ebene checkered canvas.",
    longDesc: "A chic and sophisticated piece featuring the iconic Damier Ebene checkered canvas with elegant dark details. A timeless addition to any collection. Comes with an LV dust bag, LV card, and LV box.",
    details: ["Damier Ebene canvas", "Dark details", "Removable strap"],
  },
  {
    name: "حقيبة Louis Vuitton Alma BB Damier Ebene",
    shortDesc: "قطعة أنيقة بقماش Damier Ebene الأيقوني ذي المربعات.",
    longDesc: "قطعة أنيقة وراقية بقماش Damier Ebene الأيقوني ذي المربعات مع تفاصيل داكنة أنيقة. إضافة خالدة لأي مجموعة. تأتي مع كيس غبار LV وبطاقة LV وعلبة LV.",
    details: ["قماش Damier Ebene", "تفاصيل داكنة", "حزام كتف قابل للفصل"],
  },
);

const lvBrownCopy = lvCopy(
  {
    name: "Louis Vuitton Alma BB Monogram Canvas (Marron)",
    shortDesc: "Une pièce de luxe intemporelle, entre élégance et sophistication.",
    longDesc: "Une pièce de luxe intemporelle qui allie élégance et sophistication. Livrée avec un dust bag Louis Vuitton, une carte LV et une boîte LV pour une présentation complète.",
    details: ["Toile Monogram marron", "Finitions dorées", "Bandoulière amovible"],
  },
  {
    name: "Louis Vuitton Alma BB Monogram Canvas (Brown)",
    shortDesc: "A timeless luxury piece combining elegance and sophistication.",
    longDesc: "A timeless luxury piece combining elegance and sophistication. Comes complete with a Louis Vuitton dust bag, LV card, and LV box for a complete presentation.",
    details: ["Brown Monogram canvas", "Gold-toned finishes", "Removable strap"],
  },
  {
    name: "حقيبة Louis Vuitton Alma BB Monogram Canvas (بني)",
    shortDesc: "قطعة فاخرة خالدة تجمع بين الأناقة والرقي.",
    longDesc: "قطعة فاخرة خالدة تجمع بين الأناقة والرقي. تأتي مع كيس غبار Louis Vuitton وبطاقة LV وعلبة LV لتقديم متكامل.",
    details: ["قماش Monogram بني", "لمسات ذهبية", "حزام كتف قابل للفصل"],
  },
);

const givenchyCopy: Record<Lang, ProductCopy> = {
  fr: {
    name: "Givenchy Antigona Mini Bag – Beige",
    category: "Sacs pour femme",
    shortDesc: "Un design sophistiqué et intemporel qui apporte une touche d'élégance à chaque tenue.",
    longDesc: "Un design sophistiqué et intemporel qui apporte une touche d'élégance à chaque tenue. Sa silhouette structurée est sublimée par des détails raffinés. Livré avec un dust bag Givenchy et une carte Givenchy.",
    packagingTitle: "Emballage & accessoires",
    packagingIntro: "Votre sac est présenté avec :",
    packagingItems: ["Un dust bag Givenchy", "Une carte Givenchy"],
    details: ["Silhouette structurée", "Détails raffinés", "Coloris beige"],
  },
  en: {
    name: "Givenchy Antigona Mini Bag – Beige",
    category: "Women's Bags",
    shortDesc: "A sophisticated and timeless design that adds a touch of elegance to any outfit.",
    longDesc: "A sophisticated and timeless design that adds a touch of elegance to any outfit. Features a structured silhouette with refined details. Comes complete with a Givenchy dust bag and Givenchy card.",
    packagingTitle: "Packaging & Accessories",
    packagingIntro: "Your handbag is presented with:",
    packagingItems: ["A Givenchy dust bag", "A Givenchy card"],
    details: ["Structured silhouette", "Refined details", "Beige finish"],
  },
  ar: {
    name: "حقيبة Givenchy Antigona Mini – بيج",
    category: "حقائب نسائية",
    shortDesc: "تصميم راقٍ وخالد يضيف لمسة من الأناقة إلى كل إطلالة.",
    longDesc: "تصميم راقٍ وخالد يضيف لمسة من الأناقة إلى كل إطلالة. تتميّز بهيكل منظّم وتفاصيل راقية. تأتي مع كيس غبار Givenchy وبطاقة Givenchy.",
    packagingTitle: "التغليف والإكسسوارات",
    packagingIntro: "تُقدّم حقيبتك مع:",
    packagingItems: ["كيس غبار Givenchy", "بطاقة Givenchy"],
    details: ["هيكل منظّم", "تفاصيل راقية", "لون بيج"],
  },
};

const lvBag = (id: ProductId, img: string, copy: Record<Lang, ProductCopy>): Product => ({
  id, categoryId: "women-bags", type: "handbag", price: 499, img, images: [img], copy,
});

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
  lvBag("lv-alma-monogram", lvMonogram.url, lvMonogramCopy),
  lvBag("lv-alma-beige", lvBeige.url, lvBeigeCopy),
  lvBag("lv-alma-damier", lvDamier.url, lvDamierCopy),
  lvBag("lv-alma-brown", lvBrown.url, lvBrownCopy),
  {
    id: "givenchy-antigona-beige",
    categoryId: "women-bags",
    type: "handbag",
    price: 449,
    img: givenchyBeige.url,
    images: [givenchyBeige.url],
    copy: givenchyCopy,
  },
];

export const PRODUCTS: Product[] = [...CARDHOLDERS, ...WOMEN_BAGS];
export const isProductId = (value: string): value is ProductId => PRODUCTS.some((product) => product.id === value);
export const isColorId = (value: string): value is ColorId => CARDHOLDERS.some((product) => product.id === value);

export function getProductCopy(product: Product, lang: Lang, t: Dict): ProductCopy {
  if (product.copy) return product.copy[lang];
  const color = t.colorsText[product.id as ColorId];
  return {
    name: `${t.productName} — ${color.name}`,
    category: t.category,
    shortDesc: t.shortDesc,
    longDesc: t.longDesc,
    packagingTitle: t.packaging,
    packagingIntro: t.packagingIntro,
    packagingItems: t.packItems,
    details: t.detailItems,
  };
}
