import { Link } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { PRICE } from "@/lib/config";
import { MAD } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { AddButton } from "./AddButton";
import { WishButton } from "./WishButton";

export function ProductCard({ p }: { p: (typeof PRODUCTS)[number] }) {
  const { t, lang, setQuickView } = useShop();
  const name = t.colorsText[p.id].name;
  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden bg-muted">
        <Link to="/produit/$id" params={{ id: p.id }} className="block">
          <img src={p.img} alt={`${t.productName} — ${name}`} loading="lazy"
            className="aspect-[4/5] w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-110" />
        </Link>
        <WishButton id={p.id} className="absolute end-3 top-3" />
        <button onClick={() => setQuickView(p.id)}
          className="absolute inset-x-3 bottom-3 flex translate-y-0 items-center justify-center gap-2 bg-background/90 py-2.5 text-xs uppercase tracking-[0.2em] backdrop-blur transition duration-500 hover:bg-primary hover:text-primary-foreground md:translate-y-[150%] md:group-hover:translate-y-0">
          <Eye className="h-4 w-4" />{t.quickView}
        </button>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div>
          <Link to="/produit/$id" params={{ id: p.id }} className="font-display text-2xl leading-tight transition hover:text-accent">{name}</Link>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.productName}</p>
        </div>
        <span className="whitespace-nowrap font-medium">{PRICE} {MAD[lang]}</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-label={t.colorsAvailable}>
          {PRODUCTS.map((o) => (
            <Link key={o.id} to="/produit/$id" params={{ id: o.id }} aria-label={t.colorsText[o.id].name} title={t.colorsText[o.id].name}
              className={`h-4 w-4 overflow-hidden rounded-full ring-offset-2 ring-offset-background transition hover:scale-125 ${o.id === p.id ? "ring-1 ring-foreground" : ""}`}>
              <img src={o.img} alt="" className="h-full w-full scale-[3] object-cover" />
            </Link>
          ))}
        </div>
        <span className="text-[11px] text-muted-foreground">{t.colorsAvailable}</span>
      </div>
      <AddButton id={p.id} className="mt-4 w-full" />
    </article>
  );
}
