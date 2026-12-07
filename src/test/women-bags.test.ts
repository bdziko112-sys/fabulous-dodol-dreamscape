import { describe, expect, it } from "vitest";

import { WOMEN_BAGS } from "@/lib/products";
import { buildOrderMessage } from "@/lib/whatsapp";

const LV_IDS = ["lv-alma-monogram", "lv-alma-beige", "lv-alma-damier", "lv-alma-brown"] as const;

describe("Louis Vuitton Alma BB bags", () => {
  it("sells each of the four bags at 500 MAD", () => {
    for (const id of LV_IDS) {
      expect(WOMEN_BAGS.find((p) => p.id === id)?.price).toBe(500);
    }
  });

  it("lists them after the Celine bag, in the given order", () => {
    expect(WOMEN_BAGS.map((p) => p.id)).toEqual(["celine-triomphe", ...LV_IDS]);
  });

  it("puts the bag name and 500 MAD price in the WhatsApp order", () => {
    const message = buildOrderMessage("fr", [{ id: "lv-alma-damier", qty: 2 }]);
    expect(message).toContain("Louis Vuitton Alma BB Damier Ebene");
    expect(message).toContain("1000");
  });
});
