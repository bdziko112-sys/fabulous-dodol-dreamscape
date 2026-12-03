import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { PRICE } from "@/lib/config";
import { MAD } from "@/lib/i18n";
import type { PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";

export function ProductCard({ p }: { p: (typeof PRODUCTS)[number] }) {
  const { t, lang, change } = useShop();
  const [added, setAdded] = useState(false);
  const name = `${t.productName} — ${t.colorsText[p.id].name}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <Link to="/produit/$id" params={{ id: p.id }}>
        <img src={p.img} alt={name} className="aspect-[3/4] w-full object-cover transition duration-500 hover:scale-[1.03]" loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <Link to="/produit/$id" params={{ id: p.id }} className="font-semibold hover:text-primary">{name}</Link>
        <p className="flex-1 text-sm text-muted-foreground">{t.shortDesc}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-semibold">{PRICE} {MAD[lang]}</span>
          <button onClick={() => { change(p.id, 1); setAdded(true); setTimeout(() => setAdded(false), 1200); }}
            className="rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground transition active:scale-95">
            {added ? t.added : t.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}
