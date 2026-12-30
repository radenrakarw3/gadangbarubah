import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: ReactNode;
  /** Foto latar; tanpa foto, hero memakai motif songket */
  image?: string;
  children?: ReactNode;
}

/** Pembuka semua halaman dalam: marun, motif songket, judul serif, garis oranye. */
export default function PageHero({ title, subtitle, eyebrow, image, children }: PageHeroProps) {
  return (
    <section className="songket relative overflow-hidden bg-brand-dark text-white">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-45"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-brand-dark/55 to-brand-dark"
            aria-hidden
          />
        </>
      ) : null}

      <div
        className={cn(
          "relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8",
          image ? "py-20 sm:py-28 lg:py-32" : "py-12 sm:py-16 lg:py-20",
        )}
      >
        {eyebrow ? (
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-brand-orange">{eyebrow}</p>
        ) : null}
        <h1 className="text-balance font-serif text-[2.375rem] font-medium leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        <div className="brand-rule mt-5" aria-hidden />
        {subtitle ? (
          <p className="mt-5 max-w-xl whitespace-pre-line text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
