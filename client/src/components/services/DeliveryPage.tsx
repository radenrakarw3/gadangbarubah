import { Clock, MessageCircle, PackageCheck, Truck } from "lucide-react";
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/siteContent";
import { renderTemplate, useSiteText } from "@/lib/siteText";

const FEATURE_ICONS = [Truck, PackageCheck, MessageCircle];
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
      <PageHero title={t("delivery.hero.title")} subtitle={t("delivery.hero.subtitle")} />

      <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-16">
          <ul className="grid gap-8 sm:grid-cols-3">
            {FEATURES.map((n, index) => {
              const Icon = FEATURE_ICONS[index];
              return (
                <li key={n} className="flex items-start gap-4 sm:flex-col sm:items-center sm:text-center">
                  <Icon className="h-7 w-7 shrink-0 text-brand-orange" strokeWidth={1.75} aria-hidden />
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-brand">
                      {t(`delivery.features.${n}.title`)}
                    </h2>
                    <p className="mt-1 text-[15px] text-muted-foreground">{t(`delivery.features.${n}.desc`)}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <section>
            <SectionHeading title={t("delivery.areas.title")} />
            <ul className="divide-y divide-border border-y border-border">
              {AREAS.map((n) => (
                <li key={n} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold">{t(`delivery.areas.${n}.name`)}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" aria-hidden />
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
            <ol className="mx-auto max-w-xl space-y-4">
              {steps.map((step, index) => (
                <li key={index} className="flex items-baseline gap-4">
                  <span className="w-6 shrink-0 font-serif text-2xl font-semibold text-brand-orange">
                    {index + 1}
                  </span>
                  <span className="text-base leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 text-center">
              <Button asChild size="lg">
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
