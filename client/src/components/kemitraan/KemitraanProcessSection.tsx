import SectionHeading from "@/components/SectionHeading";
import { memo } from "react";
import { useSiteText } from "@/lib/siteText";
import { KEMITRAAN_PROCESS_STEPS } from "@/lib/kemitraanContent";

function KemitraanProcessSection() {
  const { t } = useSiteText();
  const copy = {
    title: t("kemitraan.process.title"),
    steps: KEMITRAAN_PROCESS_STEPS.map((n) => ({
      title: t(`kemitraan.process.${n}.title`),
      desc: t(`kemitraan.process.${n}.desc`),
    })),
  };

  return (
    <section id="kemitraan-process-section" className="scroll-mt-20 bg-brand-sand py-14 sm:scroll-mt-24 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading title={copy.title} />
        <ol className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((step, index) => (
            <li key={index} className="border-t border-brand pt-4">
              <h3 className="font-serif text-[1.375rem]">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-foreground/80">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default memo(KemitraanProcessSection);
