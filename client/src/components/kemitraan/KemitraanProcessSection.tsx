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
    <section id="kemitraan-process-section" className="songket relative scroll-mt-20 border-y border-white/10 bg-brand-dark py-14 sm:scroll-mt-24 sm:py-16">
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading tone="dark" title={copy.title} />

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {copy.steps.map((step, index) => (
            <li key={index} className="relative flex flex-col">
              {index < copy.steps.length - 1 ? (
                <span
                  className="absolute left-[1.125rem] top-10 hidden h-px w-[calc(100%+1rem)] bg-white/20 lg:block"
                  aria-hidden
                />
              ) : null}
              <span className="relative flex h-9 w-9 bg-brand-dark items-center justify-center rounded-full border border-brand-orange font-semibold text-brand-orange">
                {index + 1}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default memo(KemitraanProcessSection);
