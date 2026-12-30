import procession from "@assets/ukiran/arak-arakan.webp";
import processionSmall from "@assets/ukiran/arak-arakan-kecil.webp";
import { Link } from "wouter";
import { Instagram } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { FooterContactCards } from "@/components/ContactChooser";
import { SITE_NAV, SOCIAL_LINKS } from "@/lib/siteContent";
import { useSiteText } from "@/lib/siteText";

const HELP_NAV = [
  { href: "/faq", key: "global.footer.faq" },
  { href: "/services/outlet", key: "global.footer.outlets" },
  { href: "/services/delivery", key: "global.footer.delivery" },
  { href: "/terms", key: "global.footer.terms" },
  { href: "/privacy", key: "global.footer.privacy" },
] as const;

const linkClass =
  "block py-1.5 text-[15px] leading-snug text-white/80 transition-colors hover:text-brand-orange";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-brand-orange hover:text-brand-orange"
      aria-label={label}
    >
      {children}
    </a>
  );
}

export default function SiteFooter() {
  const { t } = useSiteText();

  return (
    <footer className="mt-auto w-full shrink-0 bg-brand-dark text-white">
      <img
        src={processionSmall}
        srcSet={`${processionSmall} 1600w, ${procession} 2800w`}
        sizes="(min-width: 640px) 100vw, 800px"
        alt=""
        width={2800}
        height={700}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="mx-auto block h-[200px] w-full object-cover object-[38%_100%] sm:h-auto"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:pb-16 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <BrandLogo alt="Gadang Barubah" />
            <p className="mt-6 text-[15px] font-semibold">{t("global.company.name")}</p>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-white/70">{t("global.company.address")}</p>
            <div className="mt-5 flex items-center gap-3">
              <SocialIcon href={SOCIAL_LINKS.tiktok} label="TikTok">
                <TikTokIcon className="h-[18px] w-[18px]" />
              </SocialIcon>
              <SocialIcon href={SOCIAL_LINKS.instagram} label="Instagram">
                <Instagram className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </SocialIcon>
            </div>
          </div>

          <nav aria-label={t("global.footer.navigateHeading")}>
            <p className="mb-3 font-serif text-xl">{t("global.footer.navigateHeading")}</p>
            {SITE_NAV.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <nav aria-label={t("global.footer.helpHeading")}>
            <p className="mb-3 font-serif text-xl">{t("global.footer.helpHeading")}</p>
            {HELP_NAV.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {t(item.key)}
              </Link>
            ))}
          </nav>
        </div>

        <section aria-label={t("global.nav.contact")} className="mt-12">
          <p className="mb-2 font-serif text-xl">{t("global.nav.contact")}</p>
          <FooterContactCards />
        </section>

        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/65">{t("global.footer.copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
