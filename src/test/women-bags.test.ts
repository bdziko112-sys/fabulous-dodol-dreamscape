import { describe, expect, it } from "vitest";

import { CARDHOLDERS, WOMEN_BAGS } from "@/lib/products";
import { buildOrderMessage } from "@/lib/whatsapp";

const LV_IDS = ["lv-alma-monogram", "lv-alma-beige", "lv-alma-damier", "lv-alma-brown"] as const;

describe("Louis Vuitton Alma BB bags", () => {
  it("sells each of the four bags at 499 MAD", () => {
    for (const id of LV_IDS) {
      expect(WOMEN_BAGS.find((p) => p.id === id)?.price).toBe(499);
    }
  });

  it("lists them after the Celine bag, in the given order", () => {
    expect(WOMEN_BAGS.map((p) => p.id)).toEqual(["celine-triomphe", ...LV_IDS, "givenchy-antigona-beige"]);
  });

  it("puts the bag name and 499 MAD price in the WhatsApp order", () => {
    const message = buildOrderMessage("fr", [{ id: "lv-alma-damier", qty: 2 }]);
    expect(message).toContain("Louis Vuitton Alma BB Damier Ebene");
    expect(message).toContain("998");
  });

  it("sells the Givenchy Antigona Mini Bag at 449 MAD", () => {
    expect(WOMEN_BAGS.find((p) => p.id === "givenchy-antigona-beige")?.price).toBe(449);
    expect(buildOrderMessage("en", [{ id: "givenchy-antigona-beige", qty: 1 }])).toContain("449");
  });

  it("keeps every card holder at 250 MAD", () => {
    expect(CARDHOLDERS.map((p) => p.price)).toEqual([250, 250, 250, 250, 250]);
  });
});
