import { createFileRoute } from "@tanstack/react-router";
import { SocialLinks } from "@/components/shop/SocialLinks";
import { WhatsAppIcon } from "@/components/shop/icons";
import { STORE_EMAIL, WHATSAPP_DISPLAY } from "@/lib/config";
import { useShop } from "@/lib/shop";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Orlevan" },
    { name: "description", content: "Contactez ORLEVAN par WhatsApp ou par email." },
    { property: "og:title", content: "Contact — Orlevan" },
    { property: "og:description", content: "Contactez ORLEVAN par WhatsApp ou par email." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useShop();
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <h1 className="font-display text-4xl md:text-6xl">{t.contactPageTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.contactPageIntro}</p>
      <p className="mt-8">{t.supportText}</p>
      <div className="mt-6 flex flex-col gap-3">
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" dir="ltr"
          className="flex items-center justify-center gap-2 bg-primary py-4 text-sm text-primary-foreground transition hover:bg-accent hover:text-accent-foreground">
          <WhatsAppIcon className="h-5 w-5" />{WHATSAPP_DISPLAY}
        </a>
        <a href={`mailto:${STORE_EMAIL}`} className="border border-foreground py-4 text-center text-sm transition hover:bg-foreground hover:text-background">
          {t.emailLabel}: {STORE_EMAIL}
        </a>
      </div>
      <div className="mt-10"><SocialLinks size="lg" /></div>
    </main>
  );
}
