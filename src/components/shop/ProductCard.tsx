import { Link } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { MAD } from "@/lib/i18n";
import { getProductCopy, PRODUCTS, type Product } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { AddButton } from "./AddButton";
import { WishButton } from "./WishButton";

export function ProductCard({ p }: { p: Product }) {
  const { t, lang, setQuickView } = useShop();
  const copy = getProductCopy(p, lang, t);
  const cardholders = PRODUCTS.filter((product) => product.categoryId === "cardholders");
  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden bg-muted">
        <Link to="/produit/$id" params={{ id: p.id }} className="block">
          <img src={p.img} alt={copy.name} loading="lazy"
            className={`w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-110 ${p.type === "handbag" ? "aspect-[4/3]" : "aspect-[4/5]"}`} />
        </Link>
        <WishButton id={p.id} className="absolute end-3 top-3" />
        <button onClick={() => setQuickView(p.id)}
          className="absolute inset-x-3 bottom-3 flex translate-y-0 items-center justify-center gap-2 bg-background/90 py-2 text-[10px] uppercase tracking-[0.15em] sm:py-2.5 sm:text-xs sm:tracking-[0.2em] backdrop-blur transition duration-500 hover:bg-primary hover:text-primary-foreground md:translate-y-[150%] md:group-hover:translate-y-0">
          <Eye className="hidden h-4 w-4 sm:block" />{t.quickView}
        </button>
      </div>
      <div className="flex flex-col items-start justify-between gap-1 pt-3 sm:flex-row sm:gap-3 sm:pt-4">
        <div>
          <Link to="/produit/$id" params={{ id: p.id }} className="font-display text-xl leading-tight sm:text-2xl transition hover:text-accent">{copy.name}</Link>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">{copy.category}</p>
        </div>
        <span className="whitespace-nowrap text-sm font-medium sm:text-base">{p.price} {MAD[lang]}</span>
      </div>
      {p.type === "cardholder" && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" aria-label={t.colorsAvailable}>
            {cardholders.map((o) => (
              <Link key={o.id} to="/produit/$id" params={{ id: o.id }} aria-label={getProductCopy(o, lang, t).name} title={getProductCopy(o, lang, t).name}
                className={`h-4 w-4 overflow-hidden rounded-full ring-offset-2 ring-offset-background transition hover:scale-125 ${o.id === p.id ? "ring-1 ring-foreground" : ""}`}>
                <img src={o.img} alt="" className="h-full w-full scale-[3] object-cover" />
              </Link>
            ))}
          </div>
          <span className="hidden text-[11px] text-muted-foreground sm:inline">{t.colorsAvailable}</span>
        </div>
      )}
      <AddButton id={p.id} className="mt-4 w-full" />
    </article>
  );
}
