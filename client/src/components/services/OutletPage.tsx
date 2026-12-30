import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "../SEOHead";
import { contactByKey } from "@/lib/siteContent";
import { useSiteText } from "@/lib/siteText";
import cikarangCover from "@assets/DSC07220_1758567803910.jpg";
import bintaroCover from "@assets/outlet-bintaro-1_1781246285353.jpg";
import vipRoom from "@assets/DSC03262_1758567860387.jpg";
import exterior from "@assets/DSC07220_1758567803910.jpg";
import interior from "@assets/DSC03165_1758566711557.jpg";
import wall from "@assets/DSC03147_1758567860387.jpg";
import guests from "@assets/DSC05515_1758567860387.jpg";
import waiter from "@assets/DSC04478_1758567860387.jpg";
import menuBook from "@assets/DSC03155_1758567860387.jpg";
import familyTable from "@assets/DSC03214_1758567860387.jpg";
import dining from "@assets/DSC03262_1758567860387.jpg";
import booth from "@assets/DSC03081_1758567885552.jpg";
import street from "@assets/DSC03078_1758567885565.jpg";
import buffet from "@assets/DSC03388_1758567885565.jpg";

/** Urutan foto mengikuti nomor teks `outlet.atmosphere.N` di editor teks. */
const ATMOSPHERE = [exterior, interior, wall, guests, waiter, menuBook, familyTable, dining, booth, street, buffet]
  .map((src, index) => ({ src, n: (index + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 }));

const OUTLETS = [
  {
    n: 1,
    key: "cikarang",
    photo: cikarangCover,
    maps: "https://maps.app.goo.gl/jP1JMKQZBU9AXSLz5",
  },
  {
    n: 2,
    key: "bintaro",
    photo: bintaroCover,
    maps: "https://maps.google.com/?q=Jl.+Menteng+Raya+No.28+Blok+FG+Jurang+Mangu+Barat",
  },
] as const;

const wa = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export default function OutletPage() {
  const { t } = useSiteText();

  return (
    <PublicPageLayout>
      <SEOHead pageKey="outlet" />
      <PageHero title={t("outlet.hero.title")} subtitle={t("outlet.hero.subtitle")} photo="page.outlet" />

      <div className="page-body space-y-20 sm:space-y-28">
        <section className="grid gap-14 md:grid-cols-2 md:gap-8">
          {OUTLETS.map((outlet) => {
            const contact = contactByKey(outlet.key);
            return (
              <article key={outlet.key} className="flex flex-col">
                <img src={outlet.photo} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
                <h2 className="mt-5 font-serif text-[1.75rem] leading-tight text-brand">
                  {t(`outlet.location.${outlet.n}.name`)}
                </h2>
                <p className="mt-3 leading-relaxed text-foreground/80">{t(`outlet.location.${outlet.n}.description`)}</p>
                <dl className="mt-5 grid flex-1 grid-cols-[6.5rem_1fr] content-start gap-y-2 border-t border-border pt-5">
                  <dt className="text-muted-foreground">{t("outlet.location.addressLabel")}</dt>
                  <dd className="whitespace-pre-line">{t(`outlet.location.${outlet.n}.address`)}</dd>
                  <dt className="text-muted-foreground">{t("outlet.location.hoursLabel")}</dt>
                  <dd>{t(`outlet.location.${outlet.n}.hours`)}</dd>
                  <dt className="text-muted-foreground">WhatsApp</dt>
                  <dd>
                    <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">
                      {contact.display}
                    </a>
                  </dd>
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={wa(contact.whatsapp, t("outlet.location.reserveMessage"))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand"
                    data-testid={`button-reservation-${outlet.key}`}
                  >
                    {t("outlet.location.reserveButton")}
                  </a>
                  <a href={outlet.maps} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    {t("outlet.location.mapsButton")}
                  </a>
                </div>
              </article>
            );
          })}
        </section>

        <section className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
          <img src={vipRoom} alt="VIP room Gadang Barubah" className="aspect-[3/2] w-full object-cover" loading="lazy" />
          <div>
            <SectionHeading title={t("outlet.vip.title")} subtitle={t("outlet.vip.description")} className="mb-5 sm:mb-6" />
            <ul className="space-y-1.5 text-[17px]">
              <li>
                {t("outlet.vip.capacityLabel")}: {t("outlet.vip.capacityValue")}
              </li>
              <li>{t("outlet.vip.privateArea")}</li>
              <li>{t("outlet.vip.personalService")}</li>
              <li>{t("outlet.vip.specialMenu")}</li>
            </ul>
            <p className="mt-6 font-semibold">{t("outlet.vip.button")}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {(["cikarang", "bintaro"] as const).map((key) => (
                <a
                  key={key}
                  href={wa(contactByKey(key).whatsapp, t("outlet.vip.message"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand"
                >
                  {key === "cikarang" ? "Cikarang" : "Bintaro"}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title={t("outlet.atmosphere.title")} subtitle={t("outlet.atmosphere.subtitle")} />
          <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12" tabIndex={0}>
            {ATMOSPHERE.map(({ src, n }) => (
              <li key={n} className="w-[78vw] max-w-[420px] shrink-0 snap-start">
                <img src={src} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
                <p className="mt-3 font-serif text-xl">{t(`outlet.atmosphere.${n}.title`)}</p>
                <p className="mt-0.5 text-muted-foreground">{t(`outlet.atmosphere.${n}.description`)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PublicPageLayout>
  );
}
