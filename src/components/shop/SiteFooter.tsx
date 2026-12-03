import { SOCIAL, WHATSAPP_DISPLAY } from "@/lib/config";
import { useShop } from "@/lib/shop";
import { SocialLinks } from "./SocialLinks";

export function SiteFooter() {
  const { t } = useShop();
  return (
    <footer className="bg-ink px-5 py-14 text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="font-display text-3xl tracking-[0.3em]">Orlevan</div>
          <p className="mt-1 text-sm text-ink-foreground/60">{t.footerTag}</p>
        </div>
        <div className="space-y-1 text-sm">
          <div className="font-semibold">{t.contact}</div>
          <a href={SOCIAL.whatsapp} className="block text-ink-foreground/60 hover:text-champagne" dir="ltr">WhatsApp {WHATSAPP_DISPLAY}</a>
          <a href={SOCIAL.instagram} className="block text-ink-foreground/60 hover:text-champagne" dir="ltr">Instagram {SOCIAL.instagramHandle}</a>
          <a href={SOCIAL.tiktok} className="block text-ink-foreground/60 hover:text-champagne" dir="ltr">TikTok {SOCIAL.tiktokHandle}</a>
        </div>
        <SocialLinks />
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs text-ink-foreground/60">© {new Date().getFullYear()} Orlevan. {t.rights}</p>
    </footer>
  );
}
