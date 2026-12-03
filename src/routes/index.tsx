import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import rose from "@/assets/rose.jpg";
import beige from "@/assets/beige.jpg";
import noir from "@/assets/noir.jpg";
import camel from "@/assets/camel.jpg";
import bordeaux from "@/assets/bordeaux.jpg";
import { StyleAdvisor } from "@/components/StyleAdvisor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orlevan — Porte-cartes matelassés" },
      { name: "description", content: "Le luxe discret, au quotidien. Porte-cartes matelassés à 170 MAD." },
      { property: "og:title", content: "Orlevan — Porte-cartes matelassés" },
      { property: "og:description", content: "Le luxe discret, au quotidien. Porte-cartes matelassés à 170 MAD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PRODUCTS = [
  { id: "rose", name: "Rose", img: rose },
  { id: "beige", name: "Beige", img: beige },
  { id: "noir", name: "Noir", img: noir },
  { id: "camel", name: "Camel", img: camel },
  { id: "bordeaux", name: "Bordeaux", img: bordeaux },
];
const PRICE = 170;

function Index() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const change = (id: string, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-5 py-4">
        <span className="text-2xl font-extrabold tracking-tight">Orlevan</span>
        <button onClick={() => setOpen(true)} className="rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground">
          Panier ({count})
        </button>
      </header>

      <main className="mx-auto max-w-6xl">
        <section className="max-w-3xl px-5 pb-6 pt-12">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-6xl">Le luxe discret, au quotidien.</h1>
        </section>
        <section className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5 px-5 pb-16 pt-5">
          {PRODUCTS.map((p) => (
            <article key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <img src={p.img} alt={`Porte-cartes, ${p.name}`} className="aspect-[3/4] w-full object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col gap-1 p-4">
                <h3 className="font-semibold">Porte-cartes, {p.name}</h3>
                <p className="flex-1 text-sm text-muted-foreground">Portefeuille compact matelassé avec rabat à pression.</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-semibold">{PRICE} MAD</span>
                  <button
                    onClick={() => { change(p.id, 1); setAdded(p.id); setTimeout(() => setAdded(null), 1200); }}
                    className="rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground transition active:scale-95"
                  >
                    {added === p.id ? "Ajouté" : "Ajouter au panier"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
        <StyleAdvisor
          images={{ rose, beige, noir, camel, bordeaux }}
          price={PRICE}
          onAdd={(id) => { change(id, 1); setOpen(true); }}
        />
      </main>

      {open && <div className="fixed inset-0 z-20 bg-background/70" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 right-0 z-30 flex w-full max-w-[400px] flex-col border-l border-border bg-card p-5 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Votre panier</h2>
          <button onClick={() => setOpen(false)} aria-label="Fermer le panier" className="text-2xl text-muted-foreground">×</button>
        </div>
        <div className="flex-1 space-y-3 overflow-auto">
          {count === 0 && <p className="text-muted-foreground">Votre panier est vide. Ajoutez un produit pour commencer.</p>}
          {PRODUCTS.filter((p) => cart[p.id]).map((p) => (
            <div key={p.id} className="flex items-center gap-3 border-b border-border pb-3">
              <img src={p.img} alt="" className="h-16 w-12 rounded object-cover" />
              <div className="flex-1">
                <div className="font-medium">Porte-cartes, {p.name}</div>
                <div className="text-sm text-muted-foreground">{PRICE * (cart[p.id] ?? 0)} MAD</div>
              </div>
              <div className="flex items-center gap-2">
                <button aria-label="Retirer un" onClick={() => change(p.id, -1)} className="h-8 w-8 rounded-full border border-border">−</button>
                <span>{cart[p.id]}</span>
                <button aria-label="Ajouter un" onClick={() => change(p.id, 1)} className="h-8 w-8 rounded-full border border-border">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-4">
          <div className="mb-3 flex justify-between font-semibold"><span>Sous-total</span><span>{count * PRICE} MAD</span></div>
          <button disabled={!count} className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-50">Commander</button>
        </div>
      </aside>
    </div>
  );
}
