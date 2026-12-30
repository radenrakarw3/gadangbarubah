import { usePagePhotos } from "@/lib/page-photos";
import { Link } from "wouter";
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "../SEOHead";
import { contactByKey } from "@/lib/siteContent";
import { useSiteText } from "@/lib/siteText";

/** Nomor foto sama dengan nomor teks `outlet.atmosphere.N` di editor teks. */
const ATMOSPHERE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

const OUTLETS = [
  {
    n: 1,
    key: "cikarang",
    maps: "https://maps.app.goo.gl/jP1JMKQZBU9AXSLz5",
  },
  {
    n: 2,
    key: "bintaro",
    maps: "https://maps.google.com/?q=Jl.+Menteng+Raya+No.28+Blok+FG+Jurang+Mangu+Barat",
  },
] as const;

const contactOutletId = (key: "cikarang" | "bintaro") => (key === "cikarang" ? "pollux-cikarang" : "bintaro");

export default function OutletPage() {
  const { t } = useSiteText();
  const photoFor = usePagePhotos();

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
                <img src={photoFor(`outlet.${outlet.key}.photo`)} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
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
                  <Link
                    href={`/reservasi?outlet=${contactOutletId(outlet.key)}`}
                    className="btn-brand"
                    data-testid={`button-reservation-${outlet.key}`}
                  >
                    {t("outlet.location.reserveButton")}
                  </Link>
                  <a href={outlet.maps} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    {t("outlet.location.mapsButton")}
                  </a>
                </div>
              </article>
            );
          })}
        </section>

        <section className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
          <img src={photoFor("outlet.vip")} alt="VIP room Gadang Barubah" className="aspect-[3/2] w-full object-cover" loading="lazy" />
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
                <Link
                  key={key}
                  href={`/reservasi?outlet=${contactOutletId(key)}&meja=vip`}
                  className="btn-brand"
                >
                  {key === "cikarang" ? "Cikarang" : "Bintaro"}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title={t("outlet.atmosphere.title")} subtitle={t("outlet.atmosphere.subtitle")} />
          <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12" tabIndex={0}>
            {ATMOSPHERE.map((n) => (
              <li key={n} className="w-[78vw] max-w-[420px] shrink-0 snap-start">
                <img src={photoFor(`outlet.atmosphere.${n}`)} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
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
