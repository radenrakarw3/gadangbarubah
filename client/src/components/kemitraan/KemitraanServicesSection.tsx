import SectionHeading from "@/components/SectionHeading";
import { memo } from "react";
import { useSiteText } from "@/lib/siteText";
import { KEMITRAAN_SERVICES } from "@/lib/kemitraanContent";
import {
  scrollToKemitraanInquiry,
  setPendingKemitraanService,
} from "@/lib/kemitraanSelection";

function KemitraanServicesSection() {
  const { t } = useSiteText();
  const sectionTitle = t("kemitraan.services.title");
  const sectionSubtitle = t("kemitraan.services.subtitle");

  const handleSelect = (service: (typeof KEMITRAAN_SERVICES)[number]) => {
    if ("externalHref" in service && service.externalHref) {
      window.open(service.externalHref, "_blank", "noopener,noreferrer");
      return;
    }
    setPendingKemitraanService(service.cateringType);
    scrollToKemitraanInquiry(true);
  };

  return (
    <section id="kemitraan-services-section" className="songket relative scroll-mt-20 bg-brand-dark py-14 sm:scroll-mt-24 sm:py-20">
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading tone="dark" title={sectionTitle} subtitle={sectionSubtitle} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {KEMITRAAN_SERVICES.map((service) => {
            const name = t(`kemitraan.services.${service.id}.name`);
            const desc = t(`kemitraan.services.${service.id}.desc`);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleSelect(service)}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/15 bg-brand-dark text-left transition-colors hover:border-brand-orange"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={service.image}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent" aria-hidden />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-semibold text-white">{name}</h3>
                  <p className="mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed text-white/65">{desc}</p>
                  <span className="mt-4 text-sm font-semibold text-brand-orange">
                    {t("kemitraan.services.cta")}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(KemitraanServicesSection);
