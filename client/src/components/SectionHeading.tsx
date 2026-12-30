import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}

/** Judul bagian yang sama di seluruh website. `dark` untuk latar marun. */
export default function SectionHeading({
  title,
  subtitle,
  tone = "light",
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <header className={cn("mb-8 sm:mb-10", centered && "text-center", className)}>
      <h2
        className={cn(
          "text-balance font-serif text-[1.875rem] font-semibold leading-tight sm:text-4xl",
          tone === "dark" ? "text-white" : "text-brand",
        )}
      >
        {title}
      </h2>
      <div className={cn("brand-rule mt-3", !centered && "!mx-0")} aria-hidden />
      {subtitle ? (
        <p
          className={cn(
            "mt-4 max-w-xl whitespace-pre-line text-pretty text-base leading-relaxed",
            centered && "mx-auto",
            tone === "dark" ? "text-white/75" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
