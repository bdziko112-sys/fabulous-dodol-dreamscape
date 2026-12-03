import { useShop } from "@/lib/shop";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  const { t } = useShop();
  return (
    <a href={whatsappUrl(t.msg.hello.replace(/:$/, "."))} target="_blank" rel="noopener noreferrer" aria-label={t.chatWhatsapp}
      className="fixed bottom-4 end-4 z-30 grid h-12 w-12 sm:bottom-5 sm:end-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-luxe transition hover:scale-110 hover:bg-accent hover:text-accent-foreground">
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
