import SectionHeading from "@/components/SectionHeading";
import { memo } from "react";
import { Check } from "lucide-react";
import { useSiteText } from "@/lib/siteText";
import { KEMITRAAN_WHY_HIGHLIGHTS } from "@/lib/kemitraanContent";

function KemitraanWhySection() {
  const { t, tl } = useSiteText();
  const copy = {
    title: t("kemitraan.why.title"),
    intro: t("kemitraan.why.intro"),
    bullets: tl("kemitraan.why.bullets"),
    highlights: KEMITRAAN_WHY_HIGHLIGHTS.map((n) => ({
      value: t(`kemitraan.why.highlight${n}.value`),
      label: t(`kemitraan.why.highlight${n}.label`),
    })),
  };

  return (
    <section id="kemitraan-why-section" className="scroll-mt-20 bg-brand-sand py-14 sm:scroll-mt-24 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading align="left" title={copy.title} subtitle={copy.intro} className="mb-0 sm:mb-0" />

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {copy.bullets.map((item, index) => (
                <li key={`${index}-${item}`} className="flex gap-2.5 text-sm text-black/85 sm:text-base">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {copy.highlights.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center rounded-lg border border-brand/10 bg-white/60 px-3 py-6 text-center sm:py-8"
              >
                <span className="font-serif text-3xl font-semibold text-brand sm:text-4xl">{item.value}</span>
                <span className="mt-2 text-xs leading-snug text-black/60 sm:text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(KemitraanWhySection);
