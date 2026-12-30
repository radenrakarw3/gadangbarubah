import randang from "@assets/ukiran/randang.webp";
import { Link } from "wouter";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "@/components/SEOHead";
import { contactByKey } from "@/lib/siteContent";
import { useSiteText } from "@/lib/siteText";
import aboutTitle from "@assets/about-title-gadang-barubah.svg";
import dishes from "@assets/DSC07168_1758564588951.jpg";
import waiter from "@assets/DSC02371_1758564588950.jpg";
import table from "@assets/DSC02436_1758564588903.jpg";
import cikarangImg from "@assets/outlet-cikarang-1_1781246285353.jpg";
import bintaroImg from "@assets/outlet-bintaro-1_1781246285353.jpg";

const PILLARS = [1, 2, 3] as const;
const STORY = [1, 2, 3, 4] as const;

export default function AboutPage() {
  const { t, tl } = useSiteText();

  const outlets = [
    { key: "cikarang", photo: cikarangImg, extra: t("about.visit.cikarang.vip") },
    { key: "bintaro", photo: bintaroImg, extra: null },
  ] as const;

  return (
    <PublicPageLayout>
      <SEOHead pageKey="about" />

      <PageHero
        photo="page.about"
        title={
          <img
            src={aboutTitle}
            alt="Gadang Barubah"
            className="h-auto w-full max-w-[460px] brightness-0 invert"
            width={562}
            height={74}
            draggable={false}
          />
        }
        subtitle={t("about.hero.tagline")}
      />

      <div className="page-body space-y-20 sm:space-y-28">
        <section className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <img
            src={dishes}
            alt="Hidangan Padang disajikan di piring-piring kecil"
            className="aspect-[4/5] w-full object-cover lg:sticky lg:top-28"
            loading="lazy"
          />
          <div>
            <SectionHeading title={t("about.story.title")} />
            <div className="space-y-9">
              {STORY.map((n) => (
                <div key={n}>
                  <h3 className="font-serif text-[1.375rem] leading-snug">{t(`about.story.${n}.title`)}</h3>
                  <p className="mt-2 max-w-[62ch] whitespace-pre-line text-[17px] leading-[1.7] text-foreground/80">
                    {t(`about.story.${n}.body`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[7fr_6fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading title={t("about.philosophy.title")} />
            <dl className="space-y-7">
              {PILLARS.map((n) => (
                <div key={n}>
                  <dt className="font-serif text-2xl text-brand">{t(`about.philosophy.${n}.title`)}</dt>
                  <dd className="mt-1.5 max-w-[56ch] whitespace-pre-line text-[17px] leading-relaxed text-foreground/80">
                    {t(`about.philosophy.${n}.description`)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={randang}
            alt="Gambar cukil dua perempuan Minang memasak rendang di kuali besar"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </section>

        <section className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <img src={waiter} alt="Pramusaji membawa hidangan" className="aspect-[2/3] w-full object-cover" loading="lazy" />
            <img src={table} alt="Nasi Padang dan es tebak" className="aspect-[2/3] w-full object-cover" loading="lazy" />
          </div>
          <div>
            <SectionHeading title={t("about.table.title")} className="mb-5 sm:mb-6" />
            <div className="space-y-4 text-[17px] leading-[1.7] text-foreground/80">
              {tl("about.table.paragraphs").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="outlet">
          <SectionHeading title={t("about.visit.title")} subtitle={t("about.visit.subtitle")} />
          <div className="grid gap-10 md:grid-cols-2 md:gap-6">
            {outlets.map((outlet) => {
              const contact = contactByKey(outlet.key);
              return (
                <article key={outlet.key}>
                  <img
                    src={outlet.photo}
                    alt={t(`about.visit.${outlet.key}.name`)}
                    className="aspect-[3/2] w-full object-cover"
                    loading="lazy"
                  />
                  <h3 className="mt-5 font-serif text-2xl text-brand">{t(`about.visit.${outlet.key}.name`)}</h3>
                  <p className="mt-2 max-w-[46ch] whitespace-pre-line leading-relaxed text-foreground/80">
                    {t(`about.visit.${outlet.key}.address`)}
                  </p>
                  <p className="mt-2 text-foreground/80">{t("about.visit.hours")}</p>
                  {outlet.extra ? <p className="mt-1 text-foreground/80">{outlet.extra}</p> : null}
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mt-3 inline-block"
                  >
                    WhatsApp {contact.display}
                  </a>
                </article>
              );
            })}
          </div>
          <Link href="/services/outlet" className="btn-brand mt-10">
            {t("about.visit.detailButton")}
          </Link>
        </section>
      </div>
    </PublicPageLayout>
  );
}
