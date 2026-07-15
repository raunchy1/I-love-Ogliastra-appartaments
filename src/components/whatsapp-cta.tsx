import { MessageCircle } from "lucide-react";

import { site, whatsappHref } from "@/data/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WhatsAppCta({
  variant = "whatsapp",
  className,
}: {
  variant?: "whatsapp" | "outlineLight" | "outline";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <Button asChild variant={variant} size="lg">
        <a
          href={whatsappHref(site.hosts.valentina.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          Scrivi a Valentina
        </a>
      </Button>
      <Button asChild variant={variant} size="lg">
        <a
          href={whatsappHref(site.hosts.luca.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          Scrivi a Luca
        </a>
      </Button>
    </div>
  );
}
