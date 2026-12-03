import { SOCIAL } from "@/lib/config";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "./icons";

export function SocialLinks({ size = "md" }: { size?: "md" | "lg" }) {
  const links = [
    { href: SOCIAL.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: SOCIAL.tiktok, label: "TikTok", Icon: TikTokIcon },
    { href: SOCIAL.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: SOCIAL.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((l) => l.href);
  const box = size === "lg" ? "h-14 w-14" : "h-11 w-11";
  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
          className={`${box} grid place-items-center rounded-full border border-primary/40 text-primary transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-primary hover:bg-primary hover:text-primary-foreground`}>
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
