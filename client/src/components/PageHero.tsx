import type { ReactNode } from "react";
import { usePagePhotos, type PagePhotoKey } from "@/lib/page-photos";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Foto 4:3 di samping judul. Tanpa foto, pembuka halaman jadi ringkas. */
  photo?: PagePhotoKey;
  /** Gambar cukil untuk halaman yang memang tidak punya foto */
  print?: string;
  children?: ReactNode;
}

/** Pembuka semua halaman dalam: judul di kiri, foto utuh di kanan tanpa lapisan warna. */
export default function PageHero({ title, subtitle, photo, print, children }: PageHeroProps) {
  const photoFor = usePagePhotos();
  const image = photo ? photoFor(photo) : print;

  return (
    <section className="bg-brand-dark text-white">
      <div className={cn("mx-auto max-w-[1440px]", image && "lg:grid lg:grid-cols-[1fr_52%] lg:items-stretch")}>
        <div
          className={cn(
            "flex flex-col justify-end px-5 sm:px-8 lg:px-16",
            image ? "order-1 py-10 sm:py-12 lg:order-none lg:py-16" : "pb-10 pt-12 sm:pb-14 sm:pt-16",
          )}
        >
          <h1 className="max-w-[16ch] text-balance font-serif text-[2.5rem] leading-[1.06] sm:text-[3.25rem] xl:text-[4rem]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-5 max-w-[46ch] whitespace-pre-line text-pretty text-[17px] leading-relaxed text-white/80">
              {subtitle}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {image ? (
          <img
            src={image}
            alt=""
            className="aspect-[4/3] w-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
        ) : null}
      </div>
    </section>
  );
}
