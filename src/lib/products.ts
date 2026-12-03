export const PRODUCT_IDS = ["rose", "beige", "noir", "camel", "bordeaux"] as const;
export type ProductId = (typeof PRODUCT_IDS)[number];
export const PRODUCT_NAMES: Record<ProductId, string> = {
  rose: "Rose", beige: "Beige", noir: "Noir", camel: "Camel", bordeaux: "Bordeaux",
};
