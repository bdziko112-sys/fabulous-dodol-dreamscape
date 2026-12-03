import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { DICT, type Lang } from "./i18n";
import { getProductCopy, PRODUCTS, type ProductId } from "./products";

type Shop = {
  lang: Lang; setLang: (l: Lang) => void; t: (typeof DICT)["fr"];
  cart: Partial<Record<ProductId, number>>; change: (id: ProductId, d: number) => void; count: number;
  addToCart: (id: ProductId, qty?: number) => Promise<void>;
  open: boolean; setOpen: (o: boolean) => void;
  wishlist: ProductId[]; toggleWish: (id: ProductId) => void;
  quickView: ProductId | null; setQuickView: (id: ProductId | null) => void;
};
const Ctx = createContext<Shop | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  const [cart, setCart] = useState<Partial<Record<ProductId, number>>>({});
  const [open, setOpen] = useState(false);
  const [wishlist, setWishlist] = useState<ProductId[]>([]);
  const [quickView, setQuickView] = useState<ProductId | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem("orlevan-lang");
    if (saved === "en" || saved === "ar" || saved === "fr") setLangState(saved);
    try { setWishlist(JSON.parse(localStorage.getItem("orlevan-wishlist") ?? "[]")); } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("orlevan-lang", l); };
  const change = (id: ProductId, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: n };
      if (!n) delete next[id];
      return next;
    });
  const t = DICT[lang];
  const addToCart = async (id: ProductId, qty = 1) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    change(id, qty);
    toast.success(t.addedToast, { description: `${getProductCopyForId(id, lang, t).name} × ${qty}` });
  };
  const toggleWish = (id: ProductId) =>
    setWishlist((w) => {
      const has = w.includes(id);
      const next = has ? w.filter((x) => x !== id) : [...w, id];
      localStorage.setItem("orlevan-wishlist", JSON.stringify(next));
      if (!has) toast(t.wishlistToast, { description: getProductCopyForId(id, lang, t).name });
      return next;
    });
  const count = Object.values(cart).reduce((a, b) => a + (b ?? 0), 0);
  return (
    <Ctx.Provider value={{ lang, setLang, t, cart, change, count, addToCart, open, setOpen, wishlist, toggleWish, quickView, setQuickView }}>
      {children}
    </Ctx.Provider>
  );
}

function getProductCopyForId(id: ProductId, lang: Lang, t: (typeof DICT)["fr"]) {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) throw new Error("Unknown product");
  return getProductCopy(product, lang, t);
}

export function useShop() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useShop outside ShopProvider");
  return s;
}
