import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { Campaign } from "@shared/schema";
import { useSiteLanguage } from "@/lib/language";
import { todayISO } from "@/lib/siteContent";

const SEEN_KEY = "gb-popup-dilihat";
const OPEN_DELAY = 1200;
const RETRY_DELAY = 3000;

const isPreview = () => new URLSearchParams(window.location.search).get("campaign") === "1";

/** Sekali sehari untuk tiap popup. Mode privat bisa menolak penyimpanan, jadi kesalahannya diabaikan. */
const seenMark = (id: string) => `${id}:${todayISO()}`;
function wasSeen(id: string) {
  try {
    return localStorage.getItem(SEEN_KEY) === seenMark(id);
  } catch {
    return false;
  }
}
function rememberSeen(id: string) {
  try {
    localStorage.setItem(SEEN_KEY, seenMark(id));
  } catch {
    /* tidak apa-apa */
  }
}

function loadImage(src: string) {
  return new Promise<void>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = reject;
    image.src = src;
  });
}

/** Jangan memotong tamu yang sedang mengisi form atau membuka menu. */
function isBusy() {
  const active = document.activeElement;
  return Boolean(
    active?.matches("input, textarea, select, [role=combobox]") ||
      document.querySelector("[role=dialog], [role=listbox]") ||
      document.body.style.overflow === "hidden",
  );
}

export default function CampaignPopup() {
  const { lang } = useSiteLanguage();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const preview = isPreview();

    const show = (next: Campaign) => {
      if (cancelled) return;
      if (isBusy()) {
        timer = window.setTimeout(() => show(next), RETRY_DELAY);
        return;
      }
      setCampaign(next);
      setOpen(true);
      if (preview) return;
      rememberSeen(next.id);
      void fetch(`/api/campaigns/${next.id}/view`, { method: "POST" }).catch(() => {});
    };

    timer = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/campaigns/active", { cache: "no-store" });
        if (!res.ok) return;
        const { campaign: next }: { campaign: Campaign | null } = await res.json();
        if (cancelled || !next || (!preview && wasSeen(next.id))) return;
        await loadImage(next.imagePath);
        show(next);
      } catch {
        /* popup hanya pelengkap: kalau gagal dimuat, halaman tetap jalan */
      }
    }, preview ? 200 : OPEN_DELAY);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (!campaign) return null;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="popup-latar fixed inset-0 z-[210] bg-black/75" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
          className="popup-isi fixed inset-0 z-[211] flex items-center justify-center p-4 outline-none"
          data-testid="campaign-popup"
        >
          <DialogPrimitive.Title className="sr-only">{campaign.title}</DialogPrimitive.Title>
          <div className="relative">
            <img
              src={campaign.imagePath}
              alt={campaign.title}
              className="block max-h-[min(80svh,720px)] w-auto max-w-[min(92vw,600px)] object-contain"
              draggable={false}
            />
            <DialogPrimitive.Close
              className="absolute right-2 top-2 flex h-11 items-center gap-1.5 rounded-full bg-white px-4 text-[15px] font-bold text-brand shadow-md hover:bg-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              data-testid="campaign-popup-close"
            >
              <X className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              {lang === "ID" ? "Tutup" : "Close"}
            </DialogPrimitive.Close>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
