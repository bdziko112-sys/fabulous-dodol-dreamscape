import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { AddButton } from "@/components/shop/AddButton";
import { WhatsAppIcon } from "@/components/shop/icons";
import { WishButton } from "@/components/shop/WishButton";
import { PACKAGING_INCLUDED, PRICE } from "@/lib/config";
import { DICT, MAD } from "@/lib/i18n";
import { isColorId, PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/produit/$id")({
  loader: ({ params }) => {
    if (!isColorId(params.id)) throw notFound();
    return { id: params.id };
  },
  head: ({ loaderData }) => {
    const name = loaderData ? `Porte-cartes matelassé ${DICT.fr.colorsText[loaderData.id].name}` : "Produit indisponible";
    const desc = loaderData ? `${DICT.fr.colorsText[loaderData.id].desc} 250 MAD, livré avec dust bag et coffret.` : "Orlevan";
    return { meta: [
      { title: `${name} — Orlevan` }, { name: "description", content: desc },
      { property: "og:title", content: `${name} — Orlevan` }, { property: "og:description", content: desc },
      { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: () => <div className="p-10 text-center">Produit introuvable. <Link to="/" className="underline">Orlevan</Link></div>,
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useLoaderData();
  const { t, lang } = useShop();
  const [qty, setQty] = useState(1);
  const [desc, setDesc] = useState(false);
  const p = PRODUCTS.find((x) => x.id === id)!;
  const color = t.colorsText[id];
  const cur = MAD[lang];
  useEffect(() => {
    if (!desc) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setDesc(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [desc]);
  return (
    <main className="mx-auto max-w-7xl px-5 py-8 md:py-12">
      <Link to="/" className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground">{t.back}</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="relative overflow-hidden bg-muted">
          <img key={id} src={p.img} alt={`${t.productName} — ${color.name}`} className="animate-fade-up aspect-[4/5] w-full object-cover" />
          <WishButton id={id} className="absolute end-4 top-4" />
        </div>
        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">{t.productName}</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">{color.name}</h1>
          <p className="mt-4 text-2xl">{PRICE} {cur}</p>

          <h2 className="mt-8 text-xs uppercase tracking-[0.25em]">{t.colors} — <span className="text-muted-foreground">{color.name}</span></h2>
          <div className="mt-3 flex gap-2">
            {PRODUCTS.map((o) => (
              <Link key={o.id} to="/produit/$id" params={{ id: o.id }} aria-label={t.colorsText[o.id].name} title={t.colorsText[o.id].name}
                className={`h-16 w-13 overflow-hidden border-2 transition hover:-translate-y-1 ${o.id === id ? "border-foreground" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={o.img} alt="" className="h-full w-full object-cover" />
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.25em]">{t.qty}</span>
            <div className="flex items-center border border-border">
              <button aria-label={t.removeOne} onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 transition hover:bg-muted">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button aria-label={t.addOne} onClick={() => setQty(qty + 1)} className="h-10 w-10 transition hover:bg-muted">+</button>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <AddButton id={id} qty={qty} className="w-full py-4" />
            <a href={whatsappUrl(buildOrderMessage(lang, [{ id, qty }]))} target="_blank" rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-foreground py-4 text-xs font-medium uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-background">
              <WhatsAppIcon className="h-4 w-4" />{t.orderWhatsapp}
            </a>
            <button onClick={() => setDesc(true)} aria-expanded={desc}
              className="mt-2 w-full border-b border-border py-3 text-start text-xs uppercase tracking-[0.25em] transition hover:border-foreground">
              {t.viewDescription} <span className="float-end">+</span>
            </button>
          </div>
        </div>
      </div>

      {/* Description panel */}
      <div className={`fixed inset-0 z-50 transition ${desc ? "visible" : "invisible"}`} aria-hidden={!desc}>
        <div onClick={() => setDesc(false)} className={`absolute inset-0 bg-ink/50 transition-opacity duration-500 ${desc ? "opacity-100" : "opacity-0"}`} />
        <section role="dialog" aria-modal="true" aria-label={t.description}
          className={`absolute inset-x-0 bottom-0 max-h-[85vh] overflow-auto bg-background p-6 shadow-luxe transition-transform duration-500 ease-out md:inset-x-auto md:inset-y-0 md:end-0 md:max-h-none md:w-[480px] md:p-10 ${desc ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:ltr:translate-x-full md:rtl:-translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl">{t.description}</h2>
            <button onClick={() => setDesc(false)} aria-label={t.close} className="grid h-10 w-10 place-items-center rounded-full border border-border transition hover:rotate-90 hover:bg-muted"><X className="h-5 w-5" /></button>
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">{t.longDesc}</p>
          <p className="mt-3 leading-relaxed">{color.desc}</p>
          {PACKAGING_INCLUDED && (
            <div className="mt-8">
              <h3 className="text-xs uppercase tracking-[0.25em]">{t.packaging}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.packagingIntro}</p>
              <ul className="mt-2 space-y-1.5 text-sm">{t.packItems.map((i) => <li key={i} className="flex gap-2"><span className="text-accent">✦</span>{i}</li>)}</ul>
              <p className="mt-2 text-xs text-muted-foreground">{t.packNote}</p>
            </div>
          )}
          <div className="mt-8">
            <h3 className="text-xs uppercase tracking-[0.25em]">{t.colorOptions}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {PRODUCTS.map((o) => <li key={o.id}><span className="font-medium">{t.colorsText[o.id].name}</span> — <span className="text-muted-foreground">{t.colorsText[o.id].desc}</span></li>)}
            </ul>
          </div>
          <div className="mt-8">
            <h3 className="text-xs uppercase tracking-[0.25em]">{t.details}</h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">{t.detailItems.map((d) => <li key={d} className="border border-border px-3 py-1">{d}</li>)}</ul>
          </div>
        </section>
      </div>
    </main>
  );
}
