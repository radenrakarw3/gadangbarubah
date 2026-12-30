import procession from "@assets/ukiran/arak-arakan.webp";
import processionSmall from "@assets/ukiran/arak-arakan-kecil.webp";
import { Link } from "wouter";
import { Instagram } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { FooterContactCards } from "@/components/ContactChooser";
import { COMPANY, FOOTER_NAV_LEFT, SOCIAL_LINKS } from "@/lib/siteContent";
import { useSiteLanguage } from "@/lib/language";

const FOOTER_COL1_EN: Record<string, string> = {
  "/about": "About Us",
  "/menu": "Menu",
  "/reservasi": "Reserve",
  "/whats-on": "What's On",
  "/catering": "Catering",
  "/kemitraan": "Partnership",
  "/career": "Careers",
};

const FOOTER_COL2 = [
  { href: "/faq", labelID: "FAQ", labelEN: "FAQ" },
  { href: "/services/outlet", labelID: "Lokasi Outlet", labelEN: "Our Outlets" },
  { href: "/services/delivery", labelID: "Delivery", labelEN: "Delivery" },
  { href: "/terms", labelID: "Syarat dan Ketentuan", labelEN: "Terms and Conditions" },
  { href: "/privacy", labelID: "Kebijakan Privasi", labelEN: "Privacy Policy" },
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
  const { lang } = useSiteLanguage();
  const year = new Date().getFullYear();

  const col1Label = (href: string, label: string) =>
    lang === "EN" ? (FOOTER_COL1_EN[href] ?? label) : label;

  const copyright =
    lang === "ID"
      ? `© ${year} PT Gadang Barubah Indonesia. Hak Cipta Dilindungi.`
      : `© ${year} PT Gadang Barubah Indonesia. All Rights Reserved.`;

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
            <p className="mt-6 text-[15px] font-semibold">{COMPANY.name}</p>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-white/70">{COMPANY.address}</p>
            <div className="mt-5 flex items-center gap-3">
              <SocialIcon href={SOCIAL_LINKS.tiktok} label="TikTok">
                <TikTokIcon className="h-[18px] w-[18px]" />
              </SocialIcon>
              <SocialIcon href={SOCIAL_LINKS.instagram} label="Instagram">
                <Instagram className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </SocialIcon>
            </div>
          </div>

          <nav aria-label={lang === "ID" ? "Navigasi" : "Navigate"}>
            <p className="mb-3 font-serif text-xl">{lang === "ID" ? "Navigasi" : "Navigate"}</p>
            {FOOTER_NAV_LEFT.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {col1Label(item.href, item.label)}
              </Link>
            ))}
          </nav>

          <nav aria-label={lang === "ID" ? "Bantuan" : "Help"}>
            <p className="mb-3 font-serif text-xl">{lang === "ID" ? "Bantuan" : "Help"}</p>
            {FOOTER_COL2.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {lang === "ID" ? item.labelID : item.labelEN}
              </Link>
            ))}
          </nav>
        </div>

        <section aria-label={lang === "ID" ? "Kontak" : "Contact"} className="mt-12">
          <p className="mb-2 font-serif text-xl">{lang === "ID" ? "Kontak" : "Contact"}</p>
          <FooterContactCards />
        </section>

        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/65">{copyright}</p>
      </div>
    </footer>
  );
}
