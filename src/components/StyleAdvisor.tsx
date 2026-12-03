import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { recommendCardHolder, type Recommendation } from "@/lib/recommend.functions";
import { PRODUCT_NAMES, type ProductId } from "@/lib/products";

type Props = { images: Record<ProductId, string>; price: number; onAdd: (id: ProductId) => void };

export function StyleAdvisor({ images, price, onAdd }: Props) {
  const recommend = useServerFn(recommendCardHolder);
  const [style, setStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Recommendation | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (style.trim().length < 3 || loading) return;
    setLoading(true);
    setResult(null);
    try {
      setResult(await recommend({ data: { style } }));
    } catch {
      setResult({ error: "Le conseiller n'est pas disponible pour le moment." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-5 mb-16 rounded-xl border border-border bg-card p-6 md:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">Conseiller de style</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Trouvez votre porte-cartes idéal</h2>
      <p className="mt-2 max-w-xl text-muted-foreground">Décrivez votre style, vos tenues ou vos couleurs préférées. Nous vous conseillons le modèle ORLEVAN qui vous ressemble.</p>
      <form onSubmit={submit} className="mt-5 flex flex-col gap-3">
        <textarea
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          maxLength={600}
          rows={3}
          placeholder="Ex. : minimaliste, tons neutres, je porte souvent du blanc et de l'or…"
          className="w-full rounded-lg border border-input bg-background p-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button disabled={loading || style.trim().length < 3} className="self-start rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground disabled:opacity-50">
          {loading ? "Analyse de votre style…" : "Obtenir ma recommandation"}
        </button>
      </form>
      {result && "error" in result && <p className="mt-4 text-destructive">{result.error}</p>}
      {result && "productId" in result && (
        <div className="mt-6 flex flex-col gap-4 rounded-lg border border-primary/40 bg-background p-4 sm:flex-row sm:items-center">
          <img src={images[result.productId]} alt={`Porte-cartes, ${PRODUCT_NAMES[result.productId]}`} className="h-32 w-24 rounded object-cover" />
          <div className="flex-1">
            <h3 className="text-lg font-bold">Porte-cartes, {PRODUCT_NAMES[result.productId]}</h3>
            <p className="mt-1 text-muted-foreground">{result.reason}</p>
            <div className="mt-3 flex items-center gap-4">
              <span className="font-semibold">{price} MAD</span>
              <button onClick={() => onAdd(result.productId)} className="rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground">Ajouter au panier</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
