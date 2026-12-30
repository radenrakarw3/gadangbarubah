import waiter from "@assets/ukiran/manatiang-piriang.webp";
import { memo } from "react";
import SectionHeading from "@/components/SectionHeading";
import { useSiteText } from "@/lib/siteText";

function KemitraanWhySection() {
  const { t, tl } = useSiteText();

  return (
    <section id="kemitraan-why-section" className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <img
          src={waiter}
          alt="Gambar cukil pelayan rumah makan Padang membawa susunan piring di lengannya"
          className="foto-etiket aspect-[4/3] w-full object-cover"
          loading="lazy"
        />
        <div>
          <SectionHeading title={t("kemitraan.why.title")} subtitle={t("kemitraan.why.intro")} className="mb-6 sm:mb-6" />
          <ul className="border-t border-brand">
            {tl("kemitraan.why.bullets").map((item) => (
              <li key={item} className="border-b border-border py-3.5 text-[17px]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default memo(KemitraanWhySection);
