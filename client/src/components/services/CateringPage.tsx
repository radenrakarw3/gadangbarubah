import PublicPageLayout from "../PublicPageLayout";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "../SEOHead";
import { COMPANY, FROZEN_FOOD_LINKTREE, contactByKey } from "@/lib/siteContent";
import { usePagePhotos } from "@/lib/page-photos";
import { useSiteText } from "@/lib/siteText";
import gulai from "@assets/ukiran/gulai-kambing.webp";
import nasiBox from "@assets/ukiran/nasi-box.webp";
import nasiTumpeng from "@assets/ukiran/nasi-tumpeng.webp";
import buffetPhoto from "@assets/catering-buffet_1781246285353.jpg";

const SERVICES = ["mealbox", "buffet", "snackbox", "stall", "home-delivery", "rental-room"] as const;
const PACKAGES = [1, 2, 3] as const;
const PACKAGE_PRINTS = [nasiTumpeng, nasiBox, gulai];
const FOUR = [1, 2, 3, 4] as const;

const wa = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export default function CateringPage() {
  const { t, tl, lang } = useSiteText();
  const photoFor = usePagePhotos();
  const b2b = contactByKey("acara");

  const consultHref = wa(
    COMPANY.cateringWhatsapp,
    `Halo ${b2b.name}, saya ingin konsultasi katering/acara Gadang Barubah.`,
  );
  const priceListHref = wa(
    COMPANY.cateringWhatsapp,
    `Halo ${b2b.name}, saya ingin minta price list katering Gadang Barubah.`,
  );
  const packageHref = (name: string, minOrder: string) =>
    wa(
      COMPANY.packageWhatsapp,
      lang === "ID"
        ? `Halo Gadang Barubah, saya ingin pesan ${name} (minimal ${minOrder}).`
        : `Hello Gadang Barubah, I'd like to order ${name} (minimum ${minOrder}).`,
    );

  return (
    <PublicPageLayout>
      <SEOHead pageKey="catering" />
      <PageHero title={t("catering.hero.title")} subtitle={t("catering.hero.subtitle")} photo="page.catering">
        <a href={consultHref} target="_blank" rel="noopener noreferrer" className="btn-brand-light">
          {t("catering.contact.consultButton")}
        </a>
      </PageHero>

      <div className="page-body space-y-20 sm:space-y-28">
        <section>
          <SectionHeading title={t("home.catering.collageTitle")} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {SERVICES.map((id) => (
              <article key={id}>
                <img
                  src={photoFor(`service.${id}`)}
                  alt=""
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
                <h3 className="mt-4 font-serif text-xl leading-tight sm:text-[1.375rem]">
                  {t(`home.services.${id}.name`)}
                </h3>
                <p className="mt-1.5 whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                  {t(`home.services.${id}.description`)}
                </p>
                {id === "rental-room" ? (
                  <a
                    href={FROZEN_FOOD_LINKTREE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mt-2 inline-block"
                  >
                    {lang === "ID" ? "Beli online" : "Buy online"}
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title={t("catering.packages.title")} />
          <div className="grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((n, index) => {
              const name = t(`catering.packages.${n}.name`);
              const minOrder = t(`catering.packages.${n}.minOrder`);
              return (
                <article key={n} className="etiket flex flex-col text-center">
                  <img src={PACKAGE_PRINTS[index]} alt="" className="aspect-[8/5] w-full object-cover" loading="lazy" />
                  <h3 className="mt-6 font-serif text-[1.625rem] leading-tight text-brand">{name}</h3>
                  <p className="mt-2 text-lg font-bold">{t(`catering.packages.${n}.price`)}</p>
                  <p className="text-muted-foreground">
                    {t("catering.packages.minOrderLabel")} {minOrder}
                  </p>
                  <p className="mt-4 flex-1 leading-relaxed text-foreground/80">
                    {tl(`catering.packages.${n}.includes`).join(", ")}
                  </p>
                  <a
                    href={packageHref(name, minOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand mt-6"
                  >
                    {t("catering.packages.orderButton")}
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <img
            src={buffetPhoto}
            alt="Meja buffet katering Gadang Barubah"
            className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            loading="lazy"
          />
          <div className="self-center">
            <SectionHeading title={t("catering.why.title")} />
            <dl className="space-y-5">
              {FOUR.map((n) => (
                <div key={n}>
                  <dt className="font-serif text-[1.375rem]">{t(`catering.why.${n}.title`)}</dt>
                  <dd className="mt-0.5 text-[17px] text-foreground/80">{t(`catering.why.${n}.desc`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section>
          <SectionHeading title={t("catering.menu.title")} />
          <div className="grid gap-x-8 gap-y-8 border-t border-brand pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR.map((n) => (
              <div key={n}>
                <h3 className="font-serif text-xl text-brand">{t(`catering.menu.${n}.category`)}</h3>
                <ul className="mt-3 space-y-1.5 text-foreground/80">
                  {tl(`catering.menu.${n}.items`).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title={t("catering.venue.title")} />
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            {(["onsite", "offsite"] as const).map((place) => (
              <div key={place} className="border-t border-brand pt-5">
                <h3 className="font-serif text-[1.375rem]">{t(`catering.venue.${place}.title`)}</h3>
                <p className="mt-2 whitespace-pre-line leading-relaxed text-foreground/80">
                  {t(`catering.venue.${place}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <SectionHeading title={t("catering.booking.title")} />
            <ol className="space-y-5">
              {FOUR.map((n) => (
                <li key={n} className="grid grid-cols-[2rem_1fr]">
                  <span className="font-serif text-[1.375rem] leading-snug text-brand">{n}</span>
                  <div>
                    <h3 className="font-serif text-[1.375rem] leading-snug">{t(`catering.booking.${n}.title`)}</h3>
                    <p className="mt-0.5 text-foreground/80">{t(`catering.booking.${n}.desc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground">{t("catering.booking.note")}</p>
          </div>
          <div className="etiket-marun self-start">
            <h3 className="font-serif text-2xl">{t("catering.contact.title")}</h3>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-white/80">
              {tl("catering.contact.lines").join("\n")}
            </p>
            <p className="mt-4 text-lg font-semibold">
              {b2b.name}, {b2b.display}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a href={consultHref} target="_blank" rel="noopener noreferrer" className="btn-brand-light">
                {t("catering.contact.consultButton")}
              </a>
              <a href={priceListHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                {t("catering.contact.priceListButton")}
              </a>
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
