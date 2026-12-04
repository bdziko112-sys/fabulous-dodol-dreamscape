import { createFileRoute, Link } from "@tanstack/react-router";
import orlevanLogo from "@/assets/orlevan-logo.png.asset.json";
import { ChanelCollection } from "@/components/shop/ChanelCollection";
import { FollowSection } from "@/components/shop/FollowSection";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/shop/Reveal";
import { PACKAGING_INCLUDED, PRICE } from "@/lib/config";
import { MAD } from "@/lib/i18n";
import { WOMEN_BAGS } from "@/lib/products";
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
  const words = t.tagline.split(" ");
  return (
    <main>
      {/* ORLEVAN brand hero */}
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <div className="animate-drift absolute -end-32 top-10 -z-10 h-96 w-96 rounded-full bg-champagne/15 blur-3xl" />
        <div className="absolute -start-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-champagne/10 blur-3xl" />
        <div className="mx-auto grid min-h-[88vh] w-full max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:py-20">
          <div className="relative order-1 mx-auto w-full max-w-[270px] animate-fade-up sm:max-w-[340px] md:order-2 md:max-w-[500px]" style={{ animationDelay: "1.35s" }}>
            <div className="absolute -inset-8 -z-10 rounded-full bg-champagne/15 blur-3xl" />
            <img
              src={orlevanLogo.url}
              alt="ORLEVAN Fashion Accessories"
              fetchPriority="high"
              className="aspect-square w-full rounded-full border border-champagne/30 object-cover shadow-luxe"
            />
          </div>
          <div className="order-2 md:order-1">
            <p className="animate-fade-up text-xs uppercase tracking-[0.4em] text-champagne" style={{ animationDelay: "1.6s" }}>{t.heroKicker}</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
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
        <Reveal><ChanelCollection /></Reveal>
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

      {/* Brand editorial, without third-party decorative photography */}
      <section className="relative isolate overflow-hidden border-y border-champagne/20 bg-ink text-ink-foreground">
        <div className="absolute -start-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-champagne/10 blur-3xl" />
        <div className="absolute -end-24 top-0 -z-10 h-72 w-72 rounded-full bg-champagne/10 blur-3xl" />
        <div className="mx-auto max-w-5xl px-5 py-20 text-center md:py-28">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-champagne">Orlevan</p>
            <div className="mx-auto mt-5 h-px w-20 bg-champagne/50" />
            <h2 className="mt-6 font-display text-5xl leading-tight md:text-7xl">{t.editorialTitle}</h2>
            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink-foreground/75">{t.editorialText}</p>
            <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 text-sm md:grid-cols-4">
              {t.detailItems.map((d) => <li key={d} className="border-t border-champagne/30 pt-4">{d}</li>)}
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
