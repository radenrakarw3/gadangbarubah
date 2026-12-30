import SectionHeading from "@/components/SectionHeading";
import { memo } from "react";
import { usePagePhotos } from "@/lib/page-photos";
import { useSiteText } from "@/lib/siteText";
import { KEMITRAAN_SERVICES } from "@/lib/kemitraanContent";
import {
  scrollToKemitraanInquiry,
  setPendingKemitraanService,
} from "@/lib/kemitraanSelection";

function KemitraanServicesSection() {
  const { t } = useSiteText();
  const photoFor = usePagePhotos();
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
    <section id="kemitraan-services-section" className="scroll-mt-20 bg-brand-dark py-14 text-white sm:scroll-mt-24 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading tone="dark" title={sectionTitle} subtitle={sectionSubtitle} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {KEMITRAAN_SERVICES.map((service) => (
            <button key={service.id} type="button" onClick={() => handleSelect(service)} className="group flex flex-col items-start text-left">
              <img
                src={photoFor(`service.${service.id}`)}
                alt=""
                className="foto-etiket aspect-square w-full object-cover"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <h3 className="mt-4 font-serif text-xl leading-tight sm:text-[1.375rem]">{t(`kemitraan.services.${service.id}.name`)}</h3>
              <p className="mt-1.5 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-white/75 sm:text-base">
                {t(`kemitraan.services.${service.id}.desc`)}
              </p>
              <span className="mt-2 font-semibold underline decoration-brand-orange decoration-2 underline-offset-4 group-hover:decoration-white">
                {t("kemitraan.services.cta")}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(KemitraanServicesSection);
