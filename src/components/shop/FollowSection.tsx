import { SOCIAL } from "@/lib/config";
import { PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop";
import { InstagramIcon } from "./icons";
import { SocialLinks } from "./SocialLinks";

export function FollowSection() {
  const { t } = useShop();
  return (
    <section className="px-5 py-16">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight">{t.follow}</h2>
          <p className="mt-2 text-muted-foreground">{t.followSub}</p>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-primary" dir="ltr">{SOCIAL.instagramHandle}</a>
        </div>
        <SocialLinks size="lg" />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        {PRODUCTS.map((p) => (
          <a key={p.id} href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-lg">
            <img src={p.img} alt={t.colorsText[p.id].name} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 grid place-items-center bg-background/60 text-primary opacity-0 transition group-hover:opacity-100">
              <InstagramIcon className="h-8 w-8" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
