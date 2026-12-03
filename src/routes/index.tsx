import { createFileRoute } from "@tanstack/react-router";
import { FollowSection } from "@/components/shop/FollowSection";
import { ProductCard } from "@/components/shop/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orlevan — Porte-cartes matelassés" },
      { name: "description", content: "Le luxe discret, au quotidien. Porte-cartes matelassés à 170 MAD, commande via WhatsApp." },
      { property: "og:title", content: "Orlevan — Porte-cartes matelassés" },
      { property: "og:description", content: "Le luxe discret, au quotidien. Porte-cartes matelassés à 170 MAD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useShop();
  return (
    <main className="mx-auto max-w-6xl">
      <section className="max-w-3xl px-5 pb-6 pt-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">{t.category}</p>
        <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">{t.tagline}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t.heroSub}</p>
      </section>
      <section className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5 px-5 pb-16 pt-5">
        {PRODUCTS.map((p) => <ProductCard key={p.id} p={p} />)}
      </section>
      <FollowSection />
    </main>
  );
}
