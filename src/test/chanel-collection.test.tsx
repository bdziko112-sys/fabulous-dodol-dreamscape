import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DICT } from "@/lib/i18n";
import { ChanelCollection } from "@/components/shop/ChanelCollection";

const { addToCart, setQuickView, toggleWish } = vi.hoisted(() => ({
  addToCart: vi.fn(async () => {}), setQuickView: vi.fn(), toggleWish: vi.fn(),
}));
vi.mock("@/lib/shop", () => ({
  useShop: () => ({ t: DICT.fr, lang: "fr", addToCart, setQuickView, wishlist: [], toggleWish }),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, params }: { children: ReactNode; params: { id: string } }) => <a href={`/produit/${params.id}`}>{children}</a>,
}));
beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

describe("Grouped Chanel color selection", () => {
  it.each([
    ["noir", "Noir"], ["beige", "Beige"], ["rose", "Rose"], ["camel", "Camel"], ["bordeaux", "Bordeaux"],
  ])("buys the selected %s variant", async (id, color) => {
    render(<ChanelCollection />);
    fireEvent.click(screen.getByRole("radio", { name: color }));
    fireEvent.click(screen.getByRole("button", { name: DICT.fr.addToCart }));
    await waitFor(() => expect(addToCart).toHaveBeenCalledWith(id, 1));
  });

  it("previews and saves the selected variant", () => {
    render(<ChanelCollection />);
    fireEvent.click(screen.getByRole("radio", { name: "Beige" }));
    fireEvent.click(screen.getByRole("button", { name: DICT.fr.quickView }));
    fireEvent.click(screen.getByRole("button", { name: DICT.fr.wishlistAdd }));
    expect(setQuickView).toHaveBeenCalledWith("beige");
    expect(toggleWish).toHaveBeenCalledWith("beige");
  });
});