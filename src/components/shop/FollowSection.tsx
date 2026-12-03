import { SOCIAL } from "@/lib/config";
import { CARDHOLDERS, getProductCopy } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { InstagramIcon } from "./icons";
import { SocialLinks } from "./SocialLinks";

export function FollowSection() {
  const { t, lang } = useShop();
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-5xl">{t.follow}</h2>
          <p className="mt-2 text-muted-foreground">{t.followSub}</p>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-accent" dir="ltr">{SOCIAL.instagramHandle}</a>
        </div>
        <SocialLinks size="lg" />
      </div>
      <div className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:grid-cols-5">
        {CARDHOLDERS.map((p) => (
          <a key={p.id} href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="group relative block w-[64%] shrink-0 snap-start overflow-hidden rounded-lg sm:w-auto sm:shrink">
            <img src={p.img} alt={getProductCopy(p, lang, t).name} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 grid place-items-center bg-ink/50 text-ink-foreground opacity-0 transition group-hover:opacity-100">
              <InstagramIcon className="h-8 w-8" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
