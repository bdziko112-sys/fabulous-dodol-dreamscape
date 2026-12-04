import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Eye } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MAD } from "@/lib/i18n";
import { CARDHOLDERS, getProductCopy, isColorId, type ColorId } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { AddButton } from "./AddButton";
import { WishButton } from "./WishButton";

export function ChanelCollection() {
  const { t, lang, setQuickView } = useShop();
  const [selectedColor, setSelectedColor] = useState<ColorId>("noir");
  const product = CARDHOLDERS.find((item) => item.id === selectedColor);
  if (!product) return null;
  const copy = getProductCopy(product, lang, t);
  const color = t.colorsText[selectedColor];

  const moveColor = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    const radios = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    const index = radios.findIndex((radio) => radio.getAttribute("aria-checked") === "true");
    const next = radios[(index + direction + radios.length) % radios.length];
    const id = next?.dataset["color"];
    if (id && isColorId(id)) {
      setSelectedColor(id);
      next?.focus();
    }
  };

  return (
    <div className="grid items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-20">
      <div className="relative overflow-hidden bg-muted">
        <Link to="/produit/$id" params={{ id: product.id }} className="block">
          <img key={product.id} src={product.img} alt={copy.name}
            className="aspect-[4/3] w-full object-cover md:aspect-[4/5] motion-safe:animate-fade-up" />
        </Link>
        <WishButton id={product.id} className="absolute end-3 top-3" />
        <Button variant="outline" onClick={() => setQuickView(product.id)}
          className="absolute bottom-3 end-3 h-10 rounded-none bg-background/95 text-xs">
          <Eye />{t.quickView}
        </Button>
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase text-muted-foreground">{t.category}</p>
        <h3 className="mt-3 font-display text-4xl leading-tight lg:text-5xl">{t.productName}</h3>
        <p className="mt-4 text-xl">{product.price} {MAD[lang]}</p>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{copy.shortDesc}</p>
        <div className="mt-6 border-t border-border pt-5">
          <p className="text-sm">{t.colors} — <span className="font-medium" aria-live="polite">{color.name}</span></p>
          <div role="radiogroup" aria-label={t.colorOptions} onKeyDown={moveColor}
            className="mt-3 flex flex-wrap gap-2">
            {CARDHOLDERS.map((option) => {
              if (!isColorId(option.id)) return null;
              const active = option.id === selectedColor;
              const name = t.colorsText[option.id].name;
              return (
                <Button key={option.id} type="button" role="radio" aria-label={name}
                  aria-checked={active} tabIndex={active ? 0 : -1} data-color={option.id}
                  variant="outline" onClick={() => setSelectedColor(option.id as ColorId)}
                  className={`h-auto min-h-11 rounded-none px-2 py-1.5 text-xs shadow-none ${active ? "border-foreground bg-secondary" : "border-border"}`}>
                  <span className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-border">
                    <img src={option.img} alt="" className="h-full w-full scale-[3] object-cover" />
                  </span>
                  {name}
                </Button>
              );
            })}
          </div>
          <p className="mt-3 min-h-10 text-sm leading-relaxed text-muted-foreground" aria-live="polite">{color.desc}</p>
        </div>
        <AddButton key={product.id} id={product.id} className="mt-5 min-h-12 w-full" />
        <Button asChild variant="link" className="mt-2 h-11 w-full text-xs">
          <Link to="/produit/$id" params={{ id: product.id }}>{t.viewProduct}<ArrowUpRight /></Link>
        </Button>
      </div>
    </div>
  );
}