import orlevanLogo from "@/assets/orlevan-logo.png.asset.json";
import { SOCIAL } from "@/lib/config";
import { useShop } from "@/lib/shop";
import { SocialLinks } from "./SocialLinks";

export function FollowSection() {
  const { t } = useShop();
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
      <div className="relative isolate overflow-hidden border border-champagne/20 bg-ink px-6 py-10 text-ink-foreground md:px-12 md:py-12">
        <div className="absolute -end-16 -top-24 -z-10 h-64 w-64 rounded-full bg-champagne/15 blur-3xl" />
        <div className="grid items-center gap-8 md:grid-cols-[140px_1fr_auto]">
          <img
            src={orlevanLogo.url}
            alt=""
            loading="lazy"
            className="w-28 rounded-full border border-champagne/30 object-cover md:w-36"
          />
          <div>
            <h2 className="font-display text-4xl md:text-5xl">{t.follow}</h2>
            <p className="mt-2 max-w-xl text-ink-foreground/70">{t.followSub}</p>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-champagne transition hover:text-gold" dir="ltr">{SOCIAL.instagramHandle}</a>
          </div>
          <SocialLinks size="lg" />
        </div>
      </div>
    </section>
  );
}
