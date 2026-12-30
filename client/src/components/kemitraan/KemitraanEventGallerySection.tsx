import { usePagePhotos } from "@/lib/page-photos";
import SectionHeading from "@/components/SectionHeading";
import { memo } from "react";
import { useSiteText } from "@/lib/siteText";
import { KEMITRAAN_GALLERY } from "@/lib/kemitraanContent";

/** Lebar foto bergantian supaya terbaca sebagai album, bukan kotak seragam */
const LAYOUT = [
  "md:col-span-7",
  "md:col-span-5 md:self-end",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-6",
  "md:col-span-6",
];

function KemitraanEventGallerySection() {
  const { t } = useSiteText();
  const copy = {
    title: t("kemitraan.gallery.title"),
    subtitle: t("kemitraan.gallery.subtitle"),
  };
  const photoFor = usePagePhotos();

  return (
    <section
      id="kemitraan-gallery-section"
      className="scroll-mt-20 bg-background py-14 sm:scroll-mt-24 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading title={copy.title} subtitle={copy.subtitle} />

        <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
          {KEMITRAAN_GALLERY.map((id, index) => (
            <figure key={id} className={LAYOUT[index % LAYOUT.length]}>
              <img src={photoFor(`kemitraan.gallery.${id}`)} alt="" className="foto-etiket aspect-[3/2] w-full object-cover" loading="lazy" decoding="async" draggable={false} />
              <figcaption className="mt-2.5 text-[17px]">{t(`kemitraan.gallery.${id}.label`)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(KemitraanEventGallerySection);
