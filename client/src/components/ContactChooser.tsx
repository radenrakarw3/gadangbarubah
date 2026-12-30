import { MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CONTACTS, type SiteContact } from "@/lib/siteContent";
import { useSiteLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

function waHref(contact: SiteContact, lang: "ID" | "EN") {
  const label = lang === "ID" ? contact.labelID : contact.labelEN;
  const text = encodeURIComponent(
    lang === "ID"
      ? `Halo ${contact.name} (${label}), saya ingin bertanya.`
      : `Hello ${contact.name} (${label}), I have a question.`,
  );
  return `https://wa.me/${contact.whatsapp}?text=${text}`;
}

export function ContactChooserDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lang } = useSiteLanguage();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="z-[220] max-w-md gap-0 overflow-hidden border-0 p-0 sm:rounded-xl">
        <DialogHeader className="border-b border-black/5 bg-background px-5 py-4 text-left">
          <DialogTitle className="font-serif text-2xl font-semibold text-brand">
            {lang === "ID" ? "Hubungi Kami" : "Contact Us"}
          </DialogTitle>
          <DialogDescription className="text-sm text-black/55">
            {lang === "ID"
              ? "Pilih pihak yang ingin Anda hubungi."
              : "Choose who you would like to reach."}
          </DialogDescription>
        </DialogHeader>
        <ul className="divide-y divide-black/5 bg-white" data-testid="contact-chooser-list">
          {CONTACTS.map((contact) => (
            <li key={contact.key}>
              <a
                href={waHref(contact, lang)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOpenChange(false)}
                className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-background"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-cream">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-black/45">
                    {lang === "ID" ? contact.labelID : contact.labelEN}
                  </span>
                  <span className="mt-0.5 block text-base text-black">
                    {contact.name}
                  </span>
                  <span className="mt-1 block text-xs text-black/40">
                    WhatsApp
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

export function FooterContactCards({ className }: { className?: string }) {
  const { lang } = useSiteLanguage();

  return (
    <ul
      className={cn("grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4", className)}
      data-testid="footer-contacts"
    >
      {CONTACTS.map((contact) => (
        <li key={contact.key} className="border-b border-white/15 sm:border-b-0">
          <a
            href={waHref(contact, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full items-center justify-between gap-4 py-4 sm:flex-col sm:items-start sm:justify-start sm:gap-2"
          >
            <span>
              <span className="block text-[13px] text-white/60">
                {lang === "ID" ? contact.labelID : contact.labelEN}
              </span>
              <span className="mt-0.5 block text-[15px] font-medium text-white">{contact.name}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-orange group-hover:underline">
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
