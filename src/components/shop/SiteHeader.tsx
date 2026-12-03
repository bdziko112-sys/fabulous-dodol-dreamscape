import { Link } from "@tanstack/react-router";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGS } from "@/lib/i18n";
import { CARDHOLDERS, getProductCopy, WOMEN_BAGS } from "@/lib/products";
import { useShop } from "@/lib/shop";

export function SiteHeader() {
  const { t, count, setOpen, lang, setLang, wishlist } = useShop();
  const [menu, setMenu] = useState(false);
  const [bump, setBump] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prev = useRef(count);
  useEffect(() => {
    if (count > prev.current) { setBump(true); const id = setTimeout(() => setBump(false), 500); prev.current = count; return () => clearTimeout(id); }
    prev.current = count;
    return undefined;
  }, [count]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const closeMenu = () => setMenu(false);
  return (
    <header className={`sticky top-0 z-40 transition-all duration-500 ${scrolled ? "bg-background/90 shadow-luxe backdrop-blur-md" : "bg-background"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
        <div className="flex flex-1 items-center gap-6">
          <button onClick={() => setMenu(!menu)} aria-label={t.menu} aria-expanded={menu} className="group flex items-center gap-2 text-xs uppercase tracking-[0.25em]">
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 transition group-hover:scale-110" />}
            <span className="hidden sm:inline">{t.menu}</span>
          </button>
        </div>
        <Link to="/" className="font-display text-2xl tracking-[0.3em] md:text-3xl" onClick={closeMenu}>ORLEVAN</Link>
        <div className="flex flex-1 items-center justify-end gap-3">
          <div role="group" aria-label="Language" className="hidden rounded-full border border-border p-0.5 sm:flex">
            {LANGS.map((l) => <button key={l.id} onClick={() => setLang(l.id)} aria-pressed={lang === l.id}
              className={`min-w-8 rounded-full px-2 py-0.5 text-[11px] font-medium transition ${lang === l.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{l.label}</button>)}
          </div>
          <span className="relative hidden sm:block" aria-label={`${wishlist.length}`}>
            <Heart className={`h-5 w-5 ${wishlist.length ? "fill-accent text-accent" : ""}`} />
            {wishlist.length > 0 && <span className="absolute -end-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] text-accent-foreground">{wishlist.length}</span>}
          </span>
          <button onClick={() => setOpen(true)} aria-label={`${t.cart} (${count})`} className="relative transition hover:scale-110">
            <ShoppingBag className={`h-6 w-6 ${bump ? "animate-bump" : ""}`} />
            <span key={count} className={`absolute -end-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground ${bump ? "animate-bump" : ""}`}>{count}</span>
          </button>
        </div>
      </div>
      <div className={`grid overflow-hidden border-border transition-all duration-500 ${menu ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"}`}>
        <nav className="min-h-0">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-8 md:grid-cols-[1fr_auto]">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{t.cardholdersLabel}</p>
                <ul className="mt-2 space-y-2">
                  {CARDHOLDERS.map((p, i) => {
                    const copy = getProductCopy(p, lang, t);
                    return <li key={p.id} className={menu ? "animate-fade-up" : ""} style={{ animationDelay: `${i * 60}ms` }}>
                      <Link to="/produit/$id" params={{ id: p.id }} onClick={closeMenu} className="group inline-flex items-baseline gap-3 font-display text-2xl transition hover:text-accent md:text-3xl">
                        <span className="text-xs text-muted-foreground">0{i + 1}</span><span className="transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2">{copy.name}</span>
                      </Link>
                    </li>;
                  })}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{t.bagsLabel}</p>
                <ul className="mt-2 space-y-2">
                  {WOMEN_BAGS.map((p, i) => {
                    const copy = getProductCopy(p, lang, t);
                    return <li key={p.id} className={menu ? "animate-fade-up" : ""} style={{ animationDelay: `${(i + 5) * 60}ms` }}>
                      <Link to="/produit/$id" params={{ id: p.id }} onClick={closeMenu} className="group inline-flex items-baseline gap-3 font-display text-2xl transition hover:text-accent md:text-3xl">
                        <span className="text-xs text-muted-foreground">0{i + 1}</span><span className="transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2">{copy.name}</span>
                      </Link>
                    </li>;
                  })}
                </ul>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-[0.25em]">
                  <Link to="/faq" onClick={closeMenu} className="transition hover:text-accent">{t.faqNav}</Link>
                  <Link to="/contact" onClick={closeMenu} className="transition hover:text-accent">{t.contact}</Link>
                </div>
              </div>
            </div>
            <div role="group" aria-label="Language" className="flex gap-2 self-end sm:hidden">
              {LANGS.map((l) => <button key={l.id} onClick={() => setLang(l.id)} aria-pressed={lang === l.id}
                className={`rounded-full border border-border px-4 py-1.5 text-sm ${lang === l.id ? "bg-primary text-primary-foreground" : ""}`}>{l.label}</button>)}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
