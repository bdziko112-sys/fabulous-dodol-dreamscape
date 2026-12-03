import { Check, Loader2 } from "lucide-react";
import { useState } from "react";
import type { ProductId } from "@/lib/products";
import { useShop } from "@/lib/shop";

export function AddButton({ id, qty = 1, className = "", onDone }: { id: ProductId; qty?: number; className?: string; onDone?: () => void }) {
  const { t, addToCart } = useShop();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  return (
    <button disabled={state === "busy"} aria-live="polite"
      onClick={async () => { setState("busy"); await addToCart(id, qty); setState("done"); onDone?.(); setTimeout(() => setState("idle"), 1400); }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden bg-primary px-3 py-3 text-[10px] font-medium uppercase tracking-[0.15em] sm:px-5 sm:text-xs sm:tracking-[0.2em] text-primary-foreground transition active:scale-[0.97] disabled:opacity-80 ${className}`}>
      <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 group-hover:translate-x-0 rtl:translate-x-full rtl:group-hover:translate-x-0" />
      <span className="relative flex items-center gap-2 group-hover:text-accent-foreground">
        {state === "busy" && <><Loader2 className="h-4 w-4 animate-spin" />{t.adding}</>}
        {state === "done" && <><Check className="h-4 w-4 animate-heart" />{t.added}</>}
        {state === "idle" && t.addToCart}
      </span>
    </button>
  );
}
