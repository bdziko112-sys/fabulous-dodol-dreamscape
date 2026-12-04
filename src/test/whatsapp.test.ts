import { describe, expect, it } from "vitest";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

describe("WhatsApp order", () => {
  it("totals multiple products at 250 MAD each", () => {
    const m = buildOrderMessage("fr", [{ id: "noir", qty: 2 }, { id: "rose", qty: 1 }]);
    expect(m).toContain("Total de la commande: 750 MAD");
    expect(m).toContain("Produit: Chanel Classic Small Flap Wallet — Noir");
  });
  it("includes customer info only when given", () => {
    const m = buildOrderMessage("en", [{ id: "beige", qty: 1 }], { name: "Sara", city: "" });
    expect(m).toContain("Name: Sara");
    expect(m).not.toContain("City:");
  });
  it("targets the ORLEVAN number", () => {
    expect(whatsappUrl("hi")).toBe("https://wa.me/212771740844?text=hi");
  });
});
