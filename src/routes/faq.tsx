import { createFileRoute } from "@tanstack/react-router";
import { useShop } from "@/lib/shop";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "Questions fréquentes — Orlevan" },
    { name: "description", content: "Tout ce qu'il faut savoir avant de choisir votre porte-cartes ORLEVAN." },
    { property: "og:title", content: "Questions fréquentes — Orlevan" },
    { property: "og:description", content: "Tout ce qu'il faut savoir avant de choisir votre porte-cartes ORLEVAN." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: FaqPage,
});

function FaqPage() {
  const { t } = useShop();
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <h1 className="font-display text-4xl md:text-6xl">{t.faqTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.faqIntro}</p>
      <div className="mt-10 divide-y divide-border border-y border-border">
        {t.faqItems.map((f) => (
          <details key={f.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">
              {f.question}<span className="text-accent transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{f.answer}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
