import { memo } from "react";
import SectionHeading from "@/components/SectionHeading";
import { useSiteText } from "@/lib/siteText";

function KemitraanWhySection() {
  const { t, tl } = useSiteText();

  return (
    <section id="kemitraan-why-section" className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <SectionHeading title={t("kemitraan.why.title")} subtitle={t("kemitraan.why.intro")} className="mb-0 sm:mb-0" />
        <ul className="border-t border-brand">
          {tl("kemitraan.why.bullets").map((item) => (
            <li key={item} className="border-b border-border py-4 text-[17px]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default memo(KemitraanWhySection);
