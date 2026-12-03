import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DICT, type Lang } from "./i18n";
import type { ColorId } from "./products";

type Shop = {
  lang: Lang; setLang: (l: Lang) => void; t: (typeof DICT)["fr"];
  cart: Partial<Record<ColorId, number>>; change: (id: ColorId, d: number) => void; count: number;
  open: boolean; setOpen: (o: boolean) => void;
};
const Ctx = createContext<Shop | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  const [cart, setCart] = useState<Partial<Record<ColorId, number>>>({});
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("orlevan-lang");
    if (saved === "en" || saved === "ar" || saved === "fr") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("orlevan-lang", l); };
  const change = (id: ColorId, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: n };
      if (!n) delete next[id];
      return next;
    });
  const count = Object.values(cart).reduce((a, b) => a + (b ?? 0), 0);
  return <Ctx.Provider value={{ lang, setLang, t: DICT[lang], cart, change, count, open, setOpen }}>{children}</Ctx.Provider>;
}
export function useShop() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useShop outside ShopProvider");
  return s;
}
