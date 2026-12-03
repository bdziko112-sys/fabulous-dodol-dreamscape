import { createFileRoute, Link } from "@tanstack/react-router";
import { FollowSection } from "@/components/shop/FollowSection";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal, useParallax } from "@/components/shop/Reveal";
import { PACKAGING_INCLUDED, PRICE } from "@/lib/config";
import { MAD } from "@/lib/i18n";
import { CARDHOLDERS, WOMEN_BAGS } from "@/lib/products";
import { useShop } from "@/lib/shop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orlevan — Porte-cartes matelassés" },
      { name: "description", content: "Le luxe discret, au quotidien. Porte-cartes matelassés à 250 MAD, livrés en coffret, commande via WhatsApp." },
      { property: "og:title", content: "Orlevan — Porte-cartes matelassés" },
      { property: "og:description", content: "Le luxe discret, au quotidien. Porte-cartes matelassés à 250 MAD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, lang } = useShop();
  const heroImg = useParallax(0.25);
  const editImg = useParallax(-0.06);
  const noir = CARDHOLDERS.find((p) => p.id === "noir")!;
  const camel = CARDHOLDERS.find((p) => p.id === "camel")!;
  const words = t.tagline.split(" ");
  return (
    <main>
      {/* Cinematic hero */}
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-ink text-ink-foreground">
        <div ref={heroImg} className="absolute inset-0 -z-10 will-change-transform">
          <img src={noir.img} alt="" className="h-full w-full object-cover opacity-70" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="animate-drift absolute -end-32 top-10 -z-10 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 md:pb-24">
          <p className="animate-fade-up text-xs uppercase tracking-[0.4em] text-champagne" style={{ animationDelay: "1.6s" }}>{t.heroKicker}</p>
          <h1 className="mt-5 max-w-4xl font-display text-6xl leading-[0.95] md:text-8xl">
            {words.map((w, i) => (
              <span key={`${lang}-${i}`} className="me-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
                <span className={`animate-rise inline-block ${i === words.length - 1 ? "text-gold italic" : ""}`} style={{ animationDelay: `${1.7 + i * 0.12}s` }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-lg animate-fade-up text-ink-foreground/80" style={{ animationDelay: "2.3s" }}>{t.heroSub}</p>
          <a href="#collection" className="group mt-8 inline-flex animate-fade-up items-center gap-3 border border-champagne/60 px-7 py-3.5 text-xs uppercase tracking-[0.3em] transition hover:bg-champagne hover:text-ink" style={{ animationDelay: "2.5s" }}>
            {t.shopNow}<span className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1">→</span>
          </a>
        </div>
      </section>

      {/* Moving band */}
      <div className="overflow-hidden border-y border-border bg-secondary py-4" aria-hidden>
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-2xl italic">
          {[...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12">{m}<span className="text-accent">✦</span></span>
          ))}
        </div>
      </div>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:py-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{t.category}</p>
            <h2 className="mt-3 font-display text-5xl md:text-6xl">{t.collection}</h2>
          </div>
          <p className="text-muted-foreground">{t.colorsAvailable} · {PRICE} {MAD[lang]}</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3">
          {CARDHOLDERS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 120}><ProductCard p={p} /></Reveal>
          ))}
        </div>
      </section>

      <section id="women-bags" className="border-y border-border bg-secondary/45">
        <div className="mx-auto max-w-7xl px-5 py-20 md:py-28">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{t.bagsLabel}</p>
              <h2 className="mt-3 font-display text-5xl md:text-6xl">{t.bagsLabel}</h2>
            </div>
            <p className="max-w-md text-muted-foreground">{t.bagsIntro}</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WOMEN_BAGS.map((p, i) => <Reveal key={p.id} delay={i * 120}><ProductCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section id="women-bags" className="border-y border-border bg-secondary/45">
        <div className="mx-auto max-w-7xl px-5 py-20 md:py-28">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{t.bagsLabel}</p>
              <h2 className="mt-3 font-display text-5xl md:text-6xl">{t.bagsLabel}</h2>
            </div>
            <p className="max-w-md text-muted-foreground">{t.bagsIntro}</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WOMEN_BAGS.map((p, i) => <Reveal key={p.id} delay={i * 120}><ProductCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Editorial split */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[4/5]">
            <div ref={editImg} className="absolute -inset-y-10 inset-x-0 will-change-transform">
              <img src={camel.img} alt={t.colorsText.camel.name} loading="lazy" className="h-full w-full object-cover object-[50%_45%]" />
            </div>
          </div>
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-champagne">Orlevan</p>
            <h2 className="mt-4 font-display text-5xl leading-tight md:text-7xl">{t.editorialTitle}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink-foreground/75">{t.editorialText}</p>
            <ul className="mt-8 grid grid-cols-2 gap-3 text-sm">
              {t.detailItems.map((d) => <li key={d} className="border-t border-champagne/30 pt-3">{d}</li>)}
            </ul>
            <Link to="/produit/$id" params={{ id: "camel" }} className="group mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-champagne">
              <span className="border-b border-champagne/50 pb-1 transition group-hover:border-champagne">{t.discover} — {t.colorsText.camel.name}</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Gift box */}
      {PACKAGING_INCLUDED && (
        <section className="mx-auto max-w-4xl px-5 py-20 text-center md:py-28">
          <Reveal>
            <p className="text-accent">✦</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl">{t.giftTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">{t.giftText}</p>
            <p className="mt-4 text-xs text-muted-foreground">{t.packNote}</p>
          </Reveal>
        </section>
      )}

      <FollowSection />
    </main>
  );
}
