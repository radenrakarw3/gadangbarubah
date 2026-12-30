import { useCallback, useEffect, useState } from "react";
import { Link } from "wouter";
import { X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { ContactChooserDialog } from "@/components/ContactChooser";
import { HAMBURGER_NAV } from "@/lib/siteContent";

import { useSiteLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

const FIGMA_LEFT_NAV = [
  { href: "/kemitraan", labelEN: "PARTNERSHIP", labelID: "KEMITRAAN" },
  { href: "/about", labelEN: "ABOUT US", labelID: "TENTANG KAMI" },
] as const;

interface SiteNavProps {
  variant?: "default" | "transparent";
}

/** Shadow tipis agar nav tetap terbaca di hero gelap maupun section terang */
const TRANSPARENT_NAV_TEXT_SHADOW =
  "[text-shadow:0_1px_2px_rgba(0,0,0,0.92),0_0_12px_rgba(0,0,0,0.55)]";

function HamburgerIcon({ className }: { className?: string }) {
  return (
    <span className={cn("flex h-3 w-5 flex-col justify-between", className)} aria-hidden>
      <span className="block h-0.5 w-full bg-current" />
      <span className="block h-0.5 w-full bg-current" />
      <span className="block h-0.5 w-full bg-current" />
    </span>
  );
}

function NavFullscreenMenu({
  open,
  onClose,
  onOpenContact,
  lang,
  setLang,
}: {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
  lang: "ID" | "EN";
  setLang: (l: "ID" | "EN") => void;
}) {
  const mobileLinks = HAMBURGER_NAV;

  const getLabel = (item: (typeof mobileLinks)[number]) =>
    lang === "ID" ? item.labelID : item.labelEN;

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={lang === "ID" ? "Menu navigasi" : "Navigation menu"}
    >
      {/* Backdrop semi-transparan — hero/konten masih terlihat samar */}
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark"
        onClick={onClose}
        aria-label={lang === "ID" ? "Tutup menu" : "Close menu"}
      />

        <div className="relative z-10 flex min-h-0 flex-1 flex-col safe-top safe-bottom">
        <div className="relative flex h-[76px] shrink-0 items-center justify-end px-5 sm:h-[100px] sm:px-8">
          <Link
            href="/"
            onClick={onClose}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hover:opacity-90 transition-opacity"
            aria-label="Gadang Barubah"
          >
            <BrandLogo className="h-[60px] sm:h-[76px]" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label={lang === "ID" ? "Tutup menu" : "Close menu"}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 sm:px-12 py-6 sm:py-10">
          <ul className="mx-auto flex max-w-lg flex-col gap-1 sm:gap-2">
            {mobileLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center py-3 sm:py-4 font-serif text-[1.75rem] sm:text-4xl font-medium text-white transition-all hover:translate-x-1 hover:text-brand-orange"
                >
                  <span className="mr-4 h-px w-0 bg-brand-orange transition-all group-hover:w-8" aria-hidden />
                  {getLabel(item)}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="group flex w-full items-center py-3 sm:py-4 font-serif text-[1.75rem] sm:text-4xl font-medium text-white transition-all hover:translate-x-1 hover:text-brand-orange"
              >
                <span className="mr-4 h-px w-0 bg-brand-orange transition-all group-hover:w-8" aria-hidden />
                {lang === "ID" ? "Kontak" : "Contact"}
              </button>
            </li>
          </ul>
        </nav>

        <div className="shrink-0 border-t border-white/15 bg-black/20 px-6 sm:px-12 py-6 sm:py-8 backdrop-blur-sm">
          <div className="mx-auto flex max-w-lg flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                {lang === "ID" ? "Bahasa" : "Language"}
              </span>
              <div className="flex gap-2">
                {(["ID", "EN"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={cn(
                      "min-w-[40px] rounded-[5px] px-3 py-1.5 font-sans text-sm transition-colors",
                      lang === code
                        ? "bg-brand-cream font-semibold text-brand"
                        : "border border-white/30 text-white hover:bg-white/10",
                    )}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
            <Link
              href="/reservasi"
              onClick={onClose}
              className="btn-brand-light sm:shrink-0"
            >
              {lang === "ID" ? "Reservasi Sekarang" : "Reserve Now"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SiteNav({ variant = "default" }: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { lang, setLang } = useSiteLanguage();
  const isTransparent = variant === "transparent";

  const closeMenu = useCallback(() => setOpen(false), []);
  const toggleMenu = useCallback(() => setOpen((v) => !v), []);
  const openContact = useCallback(() => {
    window.setTimeout(() => setContactOpen(true), 0);
  }, []);

  useEffect(() => {
    if (!isTransparent) {
      setPastHero(false);
      return;
    }

    const hero = document.getElementById("hero-section");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-1px 0px 0px 0px" },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [isTransparent]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  const navText = cn(
    "text-[13px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:text-brand-orange",
    isTransparent && TRANSPARENT_NAV_TEXT_SHADOW,
  );

  const otherLang = lang === "ID" ? "EN" : "ID";

  const langToggle = (
    <button
      type="button"
      onClick={() => setLang(otherLang)}
      className="flex h-9 min-w-9 max-[359px]:hidden items-center justify-center rounded-md border border-white/30 px-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
      aria-label={lang === "ID" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
    >
      {otherLang}
    </button>
  );

  const reserveLink = (
    <Link
      href="/reservasi"
      className="inline-flex h-9 items-center justify-center rounded-md bg-brand-cream px-3 text-xs font-semibold text-brand transition-colors hover:bg-white xl:px-5 xl:text-[13px]"
    >
      {lang === "ID" ? "Reservasi" : "Reserve"}
    </Link>
  );

  const menuTrigger = (
    <button
      type="button"
      className="-ml-2 flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-brand-orange"
      onClick={toggleMenu}
      aria-label={lang === "ID" ? "Menu navigasi" : "Navigation menu"}
      aria-expanded={open}
    >
      {open ? <X className="h-5 w-5" /> : <HamburgerIcon />}
    </button>
  );

  return (
    <>
      <header
        className={cn(
          "relative z-50 w-full transition-[background-color,box-shadow,border-color] duration-300",
          isTransparent
            ? "fixed top-0 left-0 right-0 border-b border-transparent bg-transparent shadow-none backdrop-blur-none"
            : "sticky top-0 bg-brand-dark",
        )}
      >
        {isTransparent ? (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 z-0 h-[calc(100%+4.5rem)] bg-gradient-to-b from-black/95 via-black/65 to-transparent transition-opacity duration-500 ease-out",
              pastHero ? "opacity-100" : "opacity-90",
            )}
            aria-hidden
          />
        ) : null}

        <div className="relative z-10 mx-auto hidden h-24 max-w-[1920px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-6 xl:grid xl:gap-5 xl:px-16">
          <div className="flex items-center justify-self-start gap-4 xl:gap-5">
            {FIGMA_LEFT_NAV.map((item) => (
              <Link key={item.href} href={item.href} className={navText}>
                {lang === "ID" ? item.labelID : item.labelEN}
              </Link>
            ))}
            {menuTrigger}
          </div>

          <Link
            href="/"
            className="justify-self-center hover:opacity-90 transition-opacity"
            aria-label="Gadang Barubah"
          >
            <BrandLogo className="h-[72px]" />
          </Link>

          <div className="flex items-center justify-self-end gap-4 xl:gap-5">
            <button type="button" onClick={() => setContactOpen(true)} className={navText}>
              {lang === "ID" ? "KONTAK" : "CONTACT"}
            </button>
            {langToggle}
            {reserveLink}
          </div>
        </div>

        <div className="relative z-10 safe-top xl:hidden">
          <div className="relative flex h-[76px] items-center justify-between gap-2 px-4">
            <div className="z-10 flex shrink-0 items-center">{menuTrigger}</div>
            <Link
              href="/"
              className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 hover:opacity-90"
              aria-label="Gadang Barubah"
            >
              <BrandLogo className="h-[58px]" />
            </Link>
            <div className="z-10 flex shrink-0 items-center gap-2">
              {langToggle}
              {reserveLink}
            </div>
          </div>
        </div>
      </header>

      <NavFullscreenMenu
        open={open}
        onClose={closeMenu}
        onOpenContact={openContact}
        lang={lang}
        setLang={setLang}
      />
      <ContactChooserDialog open={contactOpen} onOpenChange={setContactOpen} />
    </>
  );
}
