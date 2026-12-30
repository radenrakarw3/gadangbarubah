import { useQuery } from "@tanstack/react-query";
import { dishPrint } from "@/lib/ukiran";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SEOHead from "@/components/SEOHead";
import { useSiteLanguage } from "@/lib/language";
import { menuListQueryKey, menuPublicQueryOptions } from "@/lib/menu";
import { isEphemeralDiskImagePath } from "@/lib/media-path";
import { useSiteText } from "@/lib/siteText";
import type { MenuCategory, MenuItem } from "@shared/schema";
import menuPdfCikarang from "@assets/menu-cikarang.pdf";
import menuPdfBintaro from "@assets/menu-bintaro.pdf";

const MENU_PDFS = [
  {
    id: "cikarang",
    href: menuPdfCikarang,
    labelID: "Menu Cikarang (PDF)",
    labelEN: "Cikarang Menu (PDF)",
  },
  {
    id: "bintaro",
    href: menuPdfBintaro,
    labelID: "Menu Bintaro (PDF)",
    labelEN: "Bintaro Menu (PDF)",
  },
] as const;

type PublicMenuCategory = MenuCategory & { items: MenuItem[] };

function MenuText({ item, lang, className }: { item: MenuItem; lang: "ID" | "EN"; className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-[1.375rem] leading-tight">{lang === "ID" ? item.nameId : item.nameEn}</h3>
        {item.tag ? <span className="shrink-0 text-sm font-semibold text-brand-copper">{item.tag}</span> : null}
      </div>
      <p className="mt-1.5 leading-relaxed text-muted-foreground">
        {lang === "ID" ? item.descriptionId : item.descriptionEn}
      </p>
    </div>
  );
}

export default function MenuPage() {
  const { lang } = useSiteLanguage();
  const { t } = useSiteText();

  const { data, isLoading } = useQuery<{
    success: boolean;
    categories: PublicMenuCategory[];
  }>({
    queryKey: menuListQueryKey(),
    ...menuPublicQueryOptions,
  });

  const categories = (data?.categories ?? []).filter((cat) => cat.items.length > 0);

  return (
    <PublicPageLayout>
      <SEOHead pageKey="menu" />

      <PageHero title={t("menu.title")} subtitle={t("menu.subtitle")} photo="page.menu" />

      <div className="page-body space-y-16 sm:space-y-24">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[8/5] w-full" />
            ))}
          </div>
        ) : null}

        {!isLoading && categories.length === 0 ? (
          <p className="py-8 text-muted-foreground">{t("menu.empty")}</p>
        ) : null}

        {categories.map((category) => {
          const pictureFor = (item: MenuItem) =>
            item.imagePath && !isEphemeralDiskImagePath(item.imagePath)
              ? item.imagePath
              : dishPrint(item.nameId);
          const withPhoto = category.items.filter(pictureFor);
          const textOnly = category.items.filter((item) => !pictureFor(item));
          return (
            <section key={category.id}>
              <SectionHeading title={lang === "ID" ? category.nameId : category.nameEn} />
              {withPhoto.length > 0 ? (
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {withPhoto.map((item) => (
                    <article key={item.id}>
                      <img
                        src={pictureFor(item)}
                        alt={lang === "ID" ? item.nameId : item.nameEn}
                        className="aspect-[8/5] w-full object-cover"
                        loading="lazy"
                      />
                      <MenuText item={item} lang={lang} className="mt-4" />
                    </article>
                  ))}
                </div>
              ) : null}
              {textOnly.length > 0 ? (
                <ul
                  className={cn(
                    "grid gap-x-12 border-t border-brand md:grid-cols-2",
                    withPhoto.length > 0 && "mt-12",
                  )}
                >
                  {textOnly.map((item) => (
                    <li key={item.id} className="border-b border-border py-5">
                      <MenuText item={item} lang={lang} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}

        <section className="border-t border-brand pt-10">
          <SectionHeading title={t("menu.pdf.title")} subtitle={t("menu.pdf.description")} />
          <div className="flex flex-col gap-3 sm:flex-row">
            {MENU_PDFS.map((pdf) => (
              <a key={pdf.id} href={pdf.href} target="_blank" rel="noopener noreferrer" className="btn-brand">
                {lang === "ID" ? pdf.labelID : pdf.labelEN}
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{t("menu.pdf.note")}</p>
        </section>
      </div>
    </PublicPageLayout>
  );
}
