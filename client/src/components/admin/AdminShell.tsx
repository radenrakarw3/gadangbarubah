import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";

interface AdminShellProps {
  title: string;
  subtitle?: string;
  /** Kosongkan di halaman pertama setelah login */
  backHref?: string;
  /** Dipakai kalau tombol kembali perlu pemeriksaan dulu, misalnya ada tulisan belum disimpan */
  onBack?: () => void;
  backLabel?: string;
  /** Tombol utama halaman ini, misalnya "Artikel baru" */
  action?: ReactNode;
  children: ReactNode;
}

/** Satu kerangka untuk semua halaman admin. */
export default function AdminShell({
  title,
  subtitle,
  backHref,
  onBack,
  backLabel = "Kembali",
  action,
  children,
}: AdminShellProps) {
  const backClass = "inline-flex min-h-11 items-center gap-2 pr-2 font-semibold text-brand hover:underline";
  return (
    <div className="min-h-screen bg-[#f6f5f4]">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
          {onBack ? (
            <button type="button" onClick={onBack} className={backClass}>
              <ArrowLeft className="h-5 w-5" aria-hidden />
              {backLabel}
            </button>
          ) : backHref ? (
            <Link href={backHref} className={backClass}>
              <ArrowLeft className="h-5 w-5" aria-hidden />
              {backLabel}
            </Link>
          ) : (
            <BrandLogo alt="Gadang Barubah" className="h-14" />
          )}
          <AdminLogoutButton />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[1.625rem] font-bold leading-tight">{title}</h1>
            {subtitle ? <p className="mt-1 max-w-[60ch] text-base text-muted-foreground">{subtitle}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
        {children}
      </main>
    </div>
  );
}
