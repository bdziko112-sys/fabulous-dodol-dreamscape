import rose from "@/assets/rose.jpg";
import beige from "@/assets/beige.jpg";
import noir from "@/assets/noir.jpg";
import camel from "@/assets/camel.jpg";
import bordeaux from "@/assets/bordeaux.jpg";

export type ColorId = "rose" | "beige" | "noir" | "camel" | "bordeaux";
export const PRODUCTS: { id: ColorId; img: string }[] = [
  { id: "rose", img: rose },
  { id: "beige", img: beige },
  { id: "noir", img: noir },
  { id: "camel", img: camel },
  { id: "bordeaux", img: bordeaux },
];
export const isColorId = (s: string): s is ColorId => PRODUCTS.some((p) => p.id === s);
