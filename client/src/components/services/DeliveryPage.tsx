import { MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/siteContent";
import { renderTemplate, useSiteText } from "@/lib/siteText";

const AREAS = [1, 2, 3, 4] as const;
const FEATURES = [1, 2, 3] as const;
const STEPS = [2, 3, 4] as const;

export default function DeliveryPage() {
  const { t, lang } = useSiteText();
  const orderHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    lang === "ID"
      ? "Halo Gadang Barubah, saya ingin pesan delivery."
      : "Hello Gadang Barubah, I'd like to order a delivery.",
  )}`;

  const steps = [
    renderTemplate(t("delivery.order.1"), { phone: <strong>{COMPANY.phoneDisplay}</strong> }),
    ...STEPS.map((n) => t(`delivery.order.${n}`)),
  ];

  return (
    <PublicPageLayout>
      <SEOHead pageKey="delivery" />
      <PageHero photo="page.delivery" title={t("delivery.hero.title")} subtitle={t("delivery.hero.subtitle")} />

      <div className="page-body">
        <div className="space-y-16 sm:space-y-24">
          <ul className="grid gap-8 sm:grid-cols-3">
            {FEATURES.map((n) => (
              <li key={n} className="border-t border-brand pt-4">
                <h2 className="font-serif text-[1.375rem]">{t(`delivery.features.${n}.title`)}</h2>
                <p className="mt-1 text-foreground/80">{t(`delivery.features.${n}.desc`)}</p>
              </li>
            ))}
          </ul>

          <section>
            <SectionHeading title={t("delivery.areas.title")} />
            <ul className="divide-y divide-border border-t border-brand">
              {AREAS.map((n) => (
                <li key={n} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold">{t(`delivery.areas.${n}.name`)}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      {t(`delivery.areas.${n}.time`)}
                    </p>
                  </div>
                  <p className="font-semibold tabular-nums text-brand">{t(`delivery.areas.${n}.fee`)}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading title={t("delivery.order.title")} />
            <ol className="max-w-xl space-y-4">
              {steps.map((step, index) => (
                <li key={index} className="flex items-baseline gap-4">
                  <span className="w-6 shrink-0 font-serif text-2xl text-brand">
                    {index + 1}
                  </span>
                  <span className="text-base leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Button variant="etiket" asChild>
                <a href={orderHref} target="_blank" rel="noopener noreferrer" data-testid="button-order-now">
                  <MessageCircle aria-hidden />
                  {t("delivery.order.button")}
                </a>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </PublicPageLayout>
  );
}
