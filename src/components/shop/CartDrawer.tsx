import { useState } from "react";
import { MAD } from "@/lib/i18n";
import { getProductCopy, PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { buildOrderMessage, whatsappUrl, type Customer } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function CartDrawer() {
  const { t, lang, cart, change, count, open, setOpen } = useShop();
  const [c, setC] = useState<Customer>({});
  const items = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] ?? 0 }));
  const cur = MAD[lang];
  const href = whatsappUrl(buildOrderMessage(lang, items, c));
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);
  const field = (k: keyof Customer, label: string, type = "text") => (
    <input type={type} placeholder={`${label} (${t.optional})`} value={c[k] ?? ""}
      onChange={(e) => setC({ ...c, [k]: e.target.value })}
      className="w-full border-b border-input bg-transparent px-1 py-2 text-sm outline-none transition focus:border-foreground" />
  );
  return (
    <>
      <div onClick={() => setOpen(false)} className={`fixed inset-0 z-40 bg-ink/50 transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside aria-hidden={!open} className={`fixed inset-y-0 end-0 z-50 flex w-full max-w-[420px] flex-col bg-background p-6 shadow-luxe transition-transform duration-500 ease-out ${open ? "translate-x-0" : "ltr:translate-x-full rtl:-translate-x-full"}`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-3xl">{t.yourCart}</h2>
          <button onClick={() => setOpen(false)} aria-label={t.close} className="text-2xl text-muted-foreground">×</button>
        </div>
        <div className="flex-1 space-y-3 overflow-auto">
          {count === 0 && <p className="text-muted-foreground">{t.empty}</p>}
          {items.map((p) => {
            const copy = getProductCopy(p, lang, t);
            return <div key={p.id} className="animate-fade-up flex items-center gap-3 border-b border-border pb-3">
              <img src={p.img} alt="" className="h-16 w-12 rounded object-cover" />
              <div className="flex-1">
                <div className="font-medium">{copy.name}</div>
                <div className="text-sm text-muted-foreground">{p.price * p.qty} {cur}</div>
              </div>
              <div className="flex items-center gap-2">
                <button aria-label={t.removeOne} onClick={() => change(p.id, -1)} className="h-8 w-8 rounded-full border border-border">−</button>
                <span>{p.qty}</span>
                <button aria-label={t.addOne} onClick={() => change(p.id, 1)} className="h-8 w-8 rounded-full border border-border">+</button>
              </div>
            </div>;
          })}
          {count > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-semibold">{t.customerInfo}</h3>
              {field("name", t.name)}{field("phone", t.phone, "tel")}{field("city", t.city)}{field("address", t.address)}
            </div>
          )}
        </div>
        <div className="border-t border-border pt-4">
          <div className="mb-3 flex justify-between font-semibold"><span>{t.subtotal}</span><span>{subtotal} {cur}</span></div>
          {count > 0 ? (
            <a href={href} target="_blank" rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-primary py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground">
              <WhatsAppIcon className="h-5 w-5" />{t.orderWhatsapp}
            </a>
          ) : (
            <button disabled className="w-full bg-primary py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground opacity-50">{t.orderWhatsapp}</button>
          )}
          <p className="mt-2 text-center text-xs text-muted-foreground">{t.checkoutNote}</p>
        </div>
      </aside>
    </>
  );
}
