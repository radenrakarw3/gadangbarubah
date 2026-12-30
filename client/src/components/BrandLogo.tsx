import logoFull from "@assets/logo-lengkap.webp";
import logoMark from "@assets/logo-mark.webp";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  /** `mark` = lambang gonjong saja, `full` = lambang dan tulisan */
  variant?: "mark" | "full";
  className?: string;
  /** Kosongkan kalau logo sudah berada di dalam link yang punya label */
  alt?: string;
}

/** Satu-satunya sumber logo di website. Ukuran diatur lewat className (tinggi). */
export default function BrandLogo({ variant = "mark", className, alt = "" }: BrandLogoProps) {
  const isMark = variant === "mark";
  return (
    <img
      src={isMark ? logoMark : logoFull}
      alt={alt}
      width={isMark ? 480 : 640}
      height={isMark ? 355 : 610}
      decoding="async"
      draggable={false}
      className={cn("w-auto shrink-0 object-contain", isMark ? "h-9" : "h-28", className)}
    />
  );
}
