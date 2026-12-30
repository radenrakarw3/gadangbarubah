import { Link } from "wouter";
import { Checkbox } from "@/components/ui/checkbox";
import { renderTemplate, useSiteText } from "@/lib/siteText";
import { cn } from "@/lib/utils";

interface PrivacyConsentFieldProps {
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  lang: "ID" | "EN";
  id?: string;
  className?: string;
  /** Untuk form hero di atas foto gelap */
  variant?: "dark" | "light";
  /** Ukuran lebih kecil untuk bar hero */
  compact?: boolean;
}

export default function PrivacyConsentField({
  checked,
  onCheckedChange,
  id = "privacy-consent",
  className,
  variant = "light",
  compact = false,
}: PrivacyConsentFieldProps) {
  const isDark = variant === "dark";
  const { t } = useSiteText();

  return (
    <div className={cn("flex", compact ? "items-center gap-2" : "items-start gap-2.5", className)}>
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(v) => onCheckedChange(v === true)}
        className={cn(
          "shrink-0 border-white/40 data-[state=checked]:bg-brand data-[state=checked]:border-brand",
          compact ? "h-3.5 w-3.5" : "mt-0.5",
          !isDark && "border-brand/30 data-[state=checked]:bg-brand data-[state=checked]:border-brand",
        )}
        aria-required
      />
      <label
        htmlFor={id}
        className={cn(
          "cursor-pointer ",
          compact ? "whitespace-nowrap text-[10px] leading-none sm:text-[11px]" : "text-xs leading-snug sm:text-[13px]",
          isDark ? "text-white/90" : "text-foreground/90",
        )}
      >
        {renderTemplate(t("global.consent.text"), {
          terms: (
            <Link href="/terms" className="underline underline-offset-2 hover:opacity-80">
              {t("global.consent.terms")}
            </Link>
          ),
          privacy: (
            <Link href="/privacy" className="underline underline-offset-2 hover:opacity-80">
              {t("global.consent.privacy")}
            </Link>
          ),
        })}
      </label>
    </div>
  );
}
