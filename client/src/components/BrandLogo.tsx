import logoFull from "@assets/logo-lengkap.webp";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  /** Kosongkan kalau logo sudah berada di dalam link yang punya label */
  alt?: string;
}

/** Satu-satunya sumber logo di website: mahkota dengan tulisan Gadang Barubah. Atur tinggi lewat className. */
export default function BrandLogo({ className, alt = "" }: BrandLogoProps) {
  return (
    <img
      src={logoFull}
      alt={alt}
      width={640}
      height={609}
      decoding="async"
      draggable={false}
      className={cn("h-28 w-auto shrink-0 object-contain", className)}
    />
  );
}
