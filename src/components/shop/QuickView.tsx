import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PRICE } from "@/lib/config";
import { MAD } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { AddButton } from "./AddButton";
import { WishButton } from "./WishButton";

export function QuickView() {
  const { t, lang, quickView, setQuickView } = useShop();
  const p = PRODUCTS.find((x) => x.id === quickView);
  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && setQuickView(null)}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden rounded-none border-border p-0 sm:rounded-none">
        {p && (
          <div className="grid md:grid-cols-2">
            <img src={p.img} alt="" className="aspect-[4/5] w-full object-cover" />
            <div className="flex flex-col p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{t.productName}</p>
              <DialogTitle className="mt-2 font-display text-4xl font-normal">{t.colorsText[p.id].name}</DialogTitle>
              <p className="mt-2 text-lg">{PRICE} {MAD[lang]}</p>
              <DialogDescription className="mt-4 text-sm leading-relaxed">{t.colorsText[p.id].desc}</DialogDescription>
              <div className="mt-5 flex gap-2">
                {PRODUCTS.map((o) => (
                  <button key={o.id} onClick={() => setQuickView(o.id)} aria-label={t.colorsText[o.id].name}
                    className={`h-12 w-10 overflow-hidden border transition ${o.id === p.id ? "border-foreground" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={o.img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-2 pt-6">
                <AddButton id={p.id} className="flex-1" />
                <WishButton id={p.id} className="border border-border" />
              </div>
              <Link to="/produit/$id" params={{ id: p.id }} onClick={() => setQuickView(null)} className="mt-4 text-center text-xs uppercase tracking-[0.2em] underline-offset-4 hover:underline">
                {t.viewProduct}
              </Link>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
