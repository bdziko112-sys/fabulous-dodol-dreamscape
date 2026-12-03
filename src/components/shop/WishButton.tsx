import { Heart } from "lucide-react";
import type { ProductId } from "@/lib/products";
import { useShop } from "@/lib/shop";

export function WishButton({ id, className = "" }: { id: ProductId; className?: string }) {
  const { t, wishlist, toggleWish } = useShop();
  const on = wishlist.includes(id);
  return (
    <button onClick={(e) => { e.preventDefault(); toggleWish(id); }} aria-pressed={on} aria-label={on ? t.wishlistRemove : t.wishlistAdd}
      className={`grid h-10 w-10 place-items-center rounded-full bg-background/85 backdrop-blur transition hover:scale-110 ${className}`}>
      <Heart key={String(on)} className={`h-5 w-5 ${on ? "animate-heart fill-accent text-accent" : ""}`} />
    </button>
  );
}
