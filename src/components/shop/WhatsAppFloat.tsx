import { useShop } from "@/lib/shop";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  const { t } = useShop();
  return (
    <a href={whatsappUrl(t.msg.hello.replace(/:$/, "."))} target="_blank" rel="noopener noreferrer" aria-label={t.chatWhatsapp}
      className="fixed bottom-5 end-5 z-10 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-110">
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
