import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

/** Judul bagian yang sama di seluruh website, selalu rata kiri. `dark` untuk latar marun. */
export default function SectionHeading({ title, subtitle, tone = "light", className }: SectionHeadingProps) {
  return (
    <header className={cn("mb-7 sm:mb-9", className)}>
      <h2
        className={cn(
          "max-w-[24ch] text-balance font-serif text-[1.875rem] leading-[1.12] sm:text-[2.5rem]",
          tone === "dark" ? "text-white" : "text-brand",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-3 max-w-[56ch] whitespace-pre-line text-pretty text-[17px] leading-relaxed",
            tone === "dark" ? "text-white/75" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
