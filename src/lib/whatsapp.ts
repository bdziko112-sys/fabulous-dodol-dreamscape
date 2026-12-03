import { DICT, MAD, type Lang } from "./i18n";
import { PRICE, WHATSAPP_NUMBER } from "./config";
import type { ColorId } from "./products";

export type Customer = { name?: string; phone?: string; city?: string; address?: string };

export function buildOrderMessage(lang: Lang, items: { id: ColorId; qty: number }[], c: Customer = {}) {
  const t = DICT[lang];
  const m = t.msg;
  const cur = MAD[lang];
  const lines = [m.hello, ""];
  let total = 0;
  items.filter((i) => i.qty > 0).forEach((i, n) => {
    total += PRICE * i.qty;
    lines.push(`${n + 1}. ${m.product}: ${t.productName}`, `   ${m.color}: ${t.colorsText[i.id].name}`,
      `   ${m.qty}: ${i.qty}`, `   ${m.unit}: ${PRICE} ${cur}`, "");
  });
  lines.push(`*${m.total}: ${total} ${cur}*`);
  const info = ([["name", m.name], ["phone", m.phone], ["city", m.city], ["address", m.address]] as const)
    .filter(([k]) => c[k]?.trim()).map(([k, l]) => `${l}: ${c[k]!.trim()}`);
  if (info.length) lines.push("", m.customer + ":", ...info);
  lines.push("", m.thanks);
  return lines.join("\n");
}

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
