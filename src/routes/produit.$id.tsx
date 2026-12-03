import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { AddButton } from "@/components/shop/AddButton";
import { WhatsAppIcon } from "@/components/shop/icons";
import { WishButton } from "@/components/shop/WishButton";
import { DICT, MAD } from "@/lib/i18n";
import { getProductCopy, isProductId, PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/produit/$id")({
  loader: ({ params }) => {
    if (!isProductId(params.id)) throw notFound();
    return { id: params.id };
  },
  head: ({ loaderData }) => {
    const product = loaderData ? PRODUCTS.find((item) => item.id === loaderData.id) : undefined;
    const copy = product ? getProductCopy(product, "fr", DICT.fr) : undefined;
    const name = copy?.name ?? "Produit indisponible";
    const desc = copy ? `${copy.shortDesc} ${product?.price} MAD.` : "Orlevan";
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
  const [activeImage, setActiveImage] = useState(0);
  const p = PRODUCTS.find((x) => x.id === id)!;
  const copy = getProductCopy(p, lang, t);
  const cur = MAD[lang];
  useEffect(() => { setActiveImage(0); }, [id]);
  useEffect(() => {
    if (!desc) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setDesc(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [desc]);
  const related = PRODUCTS.filter((item) => item.categoryId === p.categoryId);
  return (
    <main className="mx-auto max-w-7xl px-5 py-8 md:py-12">
      <Link to="/" className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground">{t.back}</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <div className="relative overflow-hidden bg-muted">
            <img key={`${id}-${activeImage}`} src={p.images[activeImage]} alt={`${copy.name} — ${activeImage + 1}`} className={`animate-fade-up w-full object-cover ${p.type === "handbag" ? "aspect-[4/3]" : "aspect-[4/5]"}`} />
            <WishButton id={id} className="absolute end-4 top-4" />
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {p.images.map((image, index) => (
                <button key={image} onClick={() => setActiveImage(index)} aria-label={`${copy.name} ${index + 1}`} aria-pressed={activeImage === index}
                  className={`overflow-hidden border transition ${activeImage === index ? "border-foreground" : "border-transparent opacity-65 hover:opacity-100"}`}>
                  <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">{copy.category}</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">{copy.name}</h1>
          <p className="mt-4 text-2xl">{p.price} {cur}</p>

          {p.type === "cardholder" && (
            <>
              <h2 className="mt-8 text-xs uppercase tracking-[0.25em]">{t.colors} — <span className="text-muted-foreground">{copy.name}</span></h2>
              <div className="mt-3 flex gap-2">
                {related.map((option) => {
                  const optionCopy = getProductCopy(option, lang, t);
                  return <Link key={option.id} to="/produit/$id" params={{ id: option.id }} aria-label={optionCopy.name} title={optionCopy.name}
                    className={`h-16 w-13 overflow-hidden border-2 transition hover:-translate-y-1 ${option.id === id ? "border-foreground" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={option.img} alt="" className="h-full w-full object-cover" />
                  </Link>;
                })}
              </div>
            </>
          )}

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

      <div className={`fixed inset-0 z-50 transition ${desc ? "visible" : "invisible"}`} aria-hidden={!desc}>
        <div onClick={() => setDesc(false)} className={`absolute inset-0 bg-ink/50 transition-opacity duration-500 ${desc ? "opacity-100" : "opacity-0"}`} />
        <section role="dialog" aria-modal="true" aria-label={t.description}
          className={`absolute inset-x-0 bottom-0 max-h-[85vh] overflow-auto bg-background p-6 shadow-luxe transition-transform duration-500 ease-out md:inset-x-auto md:inset-y-0 md:end-0 md:max-h-none md:w-[480px] md:p-10 ${desc ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:ltr:translate-x-full md:rtl:-translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl">{t.description}</h2>
            <button onClick={() => setDesc(false)} aria-label={t.close} className="grid h-10 w-10 place-items-center rounded-full border border-border transition hover:rotate-90 hover:bg-muted"><X className="h-5 w-5" /></button>
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">{copy.longDesc}</p>
          <p className="mt-3 leading-relaxed">{copy.shortDesc}</p>
          <div className="mt-8">
            <h3 className="text-xs uppercase tracking-[0.25em]">{copy.packagingTitle}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{copy.packagingIntro}</p>
            <ul className="mt-2 space-y-1.5 text-sm">{copy.packagingItems.map((item) => <li key={item} className="flex gap-2"><span className="text-accent">✦</span>{item}</li>)}</ul>
          </div>
          <div className="mt-8">
            <h3 className="text-xs uppercase tracking-[0.25em]">{t.details}</h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">{copy.details.map((detail) => <li key={detail} className="border border-border px-3 py-1">{detail}</li>)}</ul>
          </div>
        </section>
      </div>
    </main>
  );
}
