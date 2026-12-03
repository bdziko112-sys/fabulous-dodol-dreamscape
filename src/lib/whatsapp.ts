import { DICT, MAD, type Lang } from "./i18n";
import { WHATSAPP_NUMBER } from "./config";
import { getProductCopy, PRODUCTS, type ProductId } from "./products";

export type Customer = { name?: string; phone?: string; city?: string; address?: string };
export type OrderItem = { id: ProductId; qty: number; price?: number };

export function buildOrderMessage(lang: Lang, items: OrderItem[], c: Customer = {}) {
  const t = DICT[lang];
  const m = t.msg;
  const cur = MAD[lang];
  const lines = [m.hello, ""];
  let total = 0;
  items.filter((i) => i.qty > 0).forEach((item, n) => {
    const product = PRODUCTS.find((candidate) => candidate.id === item.id);
    if (!product) return;
    const copy = getProductCopy(product, lang, t);
    total += product.price * item.qty;
    lines.push(`${n + 1}. ${m.product}: ${copy.name}`, `   ${m.qty}: ${item.qty}`, `   ${m.unit}: ${product.price} ${cur}`, "");
  });
  lines.push(`*${m.total}: ${total} ${cur}*`);
  const info = ([["name", m.name], ["phone", m.phone], ["city", m.city], ["address", m.address]] as const)
    .filter(([key]) => c[key]?.trim()).map(([key, label]) => `${label}: ${c[key]!.trim()}`);
  if (info.length) lines.push("", m.customer + ":", ...info);
  lines.push("", m.thanks);
  return lines.join("\n");
}

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
