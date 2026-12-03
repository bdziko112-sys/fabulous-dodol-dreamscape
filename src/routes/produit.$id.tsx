import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/shop/icons";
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
    const desc = loaderData ? `${DICT.fr.colorsText[loaderData.id].desc} 170 MAD, livré avec dust bag et coffret.` : "Orlevan";
    return { meta: [
      { title: `${name} — Orlevan` }, { name: "description", content: desc },
      { property: "og:title", content: `${name} — Orlevan` }, { property: "og:description", content: desc },
      { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: () => <div className="p-10 text-center">Produit introuvable. <Link to="/" className="text-primary">Orlevan</Link></div>,
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useLoaderData();
  const { t, lang, change, setOpen } = useShop();
  const [qty, setQty] = useState(1);
  const p = PRODUCTS.find((x) => x.id === id)!;
  const color = t.colorsText[id];
  const cur = MAD[lang];
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <Link to="/" className="text-sm text-muted-foreground hover:text-primary">{t.back}</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <img src={p.img} alt={`${t.productName} — ${color.name}`} className="aspect-[3/4] w-full rounded-xl object-cover" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t.category}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight">{t.productName} — {color.name}</h1>
          <p className="mt-3 text-2xl font-semibold">{PRICE} {cur}</p>
          <p className="mt-4 text-muted-foreground">{t.longDesc}</p>

          <h2 className="mt-6 text-sm font-semibold">{t.colors}: {color.name}</h2>
          <div className="mt-2 flex gap-2">
            {PRODUCTS.map((o) => (
              <Link key={o.id} to="/produit/$id" params={{ id: o.id }} aria-label={t.colorsText[o.id].name}
                className={`h-14 w-11 overflow-hidden rounded-md border-2 ${o.id === id ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <img src={o.img} alt="" className="h-full w-full object-cover" />
              </Link>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm font-semibold">{t.qty}</span>
            <button aria-label={t.removeOne} onClick={() => setQty(Math.max(1, qty - 1))} className="h-9 w-9 rounded-full border border-border">−</button>
            <span>{qty}</span>
            <button aria-label={t.addOne} onClick={() => setQty(qty + 1)} className="h-9 w-9 rounded-full border border-border">+</button>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => { change(id, qty); setOpen(true); }} className="flex-1 rounded-lg border border-primary py-3 font-semibold text-primary">{t.addToCart}</button>
            <a href={whatsappUrl(buildOrderMessage(lang, [{ id, qty }]))} target="_blank" rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground">
              <WhatsAppIcon className="h-5 w-5" />{t.orderWhatsapp}
            </a>
          </div>

          {PACKAGING_INCLUDED && (
            <section className="mt-8 rounded-xl border border-border bg-card p-5">
              <h2 className="font-bold">{t.packaging}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t.packagingIntro}</p>
              <ul className="mt-2 list-disc space-y-1 ps-5 text-sm">{t.packItems.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="mt-2 text-xs text-muted-foreground">{t.packNote}</p>
            </section>
          )}
          <section className="mt-6">
            <h2 className="font-bold">{t.colorOptions}</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {PRODUCTS.map((o) => <li key={o.id}><span className="font-semibold">{t.colorsText[o.id].name}</span> — <span className="text-muted-foreground">{t.colorsText[o.id].desc}</span></li>)}
            </ul>
          </section>
          <section className="mt-6">
            <h2 className="font-bold">{t.details}</h2>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">{t.detailItems.map((d) => <li key={d} className="rounded-full border border-border px-3 py-1">{d}</li>)}</ul>
          </section>
        </div>
      </div>
    </main>
  );
}
