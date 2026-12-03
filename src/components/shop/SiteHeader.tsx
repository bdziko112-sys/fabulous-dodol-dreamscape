import { Link } from "@tanstack/react-router";
import { LANGS } from "@/lib/i18n";
import { useShop } from "@/lib/shop";

export function SiteHeader() {
  const { t, count, setOpen, lang, setLang } = useShop();
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-5 py-4 backdrop-blur">
      <Link to="/" className="text-2xl font-extrabold tracking-tight">Orlevan</Link>
      <div className="flex items-center gap-3">
        <div role="group" aria-label="Language" className="flex rounded-full border border-border p-0.5">
          {LANGS.map((l) => (
            <button key={l.id} onClick={() => setLang(l.id)} aria-pressed={lang === l.id}
              className={`min-w-9 rounded-full px-2.5 py-1 text-xs font-semibold transition ${lang === l.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {l.label}
            </button>
          ))}
        </div>
        <button onClick={() => setOpen(true)} className="rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground">
          {t.cart} ({count})
        </button>
      </div>
    </header>
  );
}
