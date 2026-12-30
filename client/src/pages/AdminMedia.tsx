import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import AdminImagePreview from "@/components/admin/AdminImagePreview";
import AdminLoadError from "@/components/admin/AdminLoadError";
import AdminShell from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { shrinkImage } from "@/lib/shrink-image";
import { siteMediaQueryKey } from "@/lib/site-media";
import type { SiteMediaKey } from "@shared/site-media";

type AdminMediaRow = {
  key: SiteMediaKey;
  group: string;
  label: string;
  width: number;
  height: number;
  note?: string;
  imagePath: string | null;
};

/** Ukuran foto yang diatur di halaman lain, supaya tim marketing punya satu daftar lengkap. */
const OTHER_SIZES = [
  ["Foto menu makanan", "1600 x 1000 px"],
  ["Foto artikel", "1600 x 1000 px"],
  ["Popup promo", "1080 x 1080 px atau 1080 x 1350 px"],
] as const;

export default function AdminMedia() {
  const { toast } = useToast();
  const [uploading, setUploading] = useState<SiteMediaKey | null>(null);

  const { data, isLoading, isError, refetch } = useQuery<{ data: AdminMediaRow[] }>({
    queryKey: ["/api/admin/site-media"],
  });
  const rows = data?.data ?? [];
  const groups = Array.from(new Set(rows.map((row) => row.group)));

  const upload = useMutation({
    mutationFn: async ({ row, file }: { row: AdminMediaRow; file: File }) => {
      setUploading(row.key);
      const bitmap = await createImageBitmap(file).catch(() => null);
      const body = new FormData();
      body.append("image", await shrinkImage(file, Math.max(row.width, row.height)));
      const res = await apiFetch(`/api/admin/site-media/${row.key}`, { method: "POST", body });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Coba lagi beberapa saat.");
      }
      const wanted = row.width / row.height;
      const actual = bitmap ? bitmap.width / bitmap.height : wanted;
      return Math.abs(actual / wanted - 1) > 0.06;
    },
    onSuccess: (cropped, { row }) => {
      toast({
        title: "Foto diganti",
        description: cropped
          ? `Bentuk fotonya beda, jadi pinggirnya terpotong. Supaya utuh, pakai ${row.width} x ${row.height} px.`
          : "Sudah tampil di website.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/site-media"] });
      queryClient.invalidateQueries({ queryKey: siteMediaQueryKey() });
    },
    onError: (error: Error) => {
      toast({ title: "Foto belum terganti", description: error.message, variant: "destructive" });
    },
    onSettled: () => setUploading(null),
  });

  const restore = useMutation({
    mutationFn: async (row: AdminMediaRow) => {
      const res = await apiFetch(`/api/admin/site-media/${row.key}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Coba lagi beberapa saat.");
    },
    onSuccess: () => {
      toast({ title: "Foto bawaan dipakai lagi" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/site-media"] });
      queryClient.invalidateQueries({ queryKey: siteMediaQueryKey() });
    },
    onError: (error: Error) => {
      toast({ title: "Foto belum dikembalikan", description: error.message, variant: "destructive" });
    },
  });

  return (
    <>
      <Helmet>
        <title>Foto website - Admin Gadang Barubah</title>
      </Helmet>
      <AdminShell
        title="Foto website"
        subtitle="Siapkan foto sesuai ukuran di tiap baris supaya tidak terpotong. Bentuk JPG, PNG, atau WebP."
        backHref="/admin"
      >
        {isLoading ? (
          <p className="text-muted-foreground">Memuat foto...</p>
        ) : isError ? (
          <AdminLoadError what="Daftar foto" onRetry={() => refetch()} />
        ) : (
          <div className="space-y-8">
            {groups.map((group) => (
              <section key={group}>
                <h2 className="mb-2 text-lg font-bold">{group}</h2>
                <ul className="divide-y divide-border border border-border bg-white">
                  {rows
                    .filter((row) => row.group === group)
                    .map((row) => (
                      <li key={row.key} className="flex flex-wrap items-center gap-4 p-4 sm:px-5">
                        <div className="flex h-20 w-24 shrink-0 items-center justify-center bg-muted">
                          {row.imagePath ? (
                            <AdminImagePreview src={row.imagePath} alt="" className="h-full w-full" />
                          ) : (
                            <span className="px-2 text-center text-sm text-muted-foreground">Foto bawaan</span>
                          )}
                        </div>
                        <div className="min-w-[12rem] flex-1">
                          <p className="text-[17px] font-semibold">{row.label}</p>
                          <p className="text-[15px]">
                            {row.width} x {row.height} px
                          </p>
                          {row.note ? <p className="text-[15px] text-muted-foreground">{row.note}</p> : null}
                        </div>
                        <input
                          id={`media-${row.key}`}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) upload.mutate({ row, file });
                            event.currentTarget.value = "";
                          }}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          disabled={upload.isPending}
                          onClick={() => document.getElementById(`media-${row.key}`)?.click()}
                        >
                          {uploading === row.key ? "Mengunggah..." : "Ganti foto"}
                        </Button>
                        {row.imagePath ? (
                          <Button
                            type="button"
                            variant="ghost"
                            disabled={upload.isPending || restore.isPending}
                            onClick={() => {
                              if (window.confirm(`Hapus foto "${row.label}" dan pakai foto bawaan lagi?`)) restore.mutate(row);
                            }}
                          >
                            Pakai bawaan
                          </Button>
                        ) : null}
                      </li>
                    ))}
                </ul>
              </section>
            ))}
            <section>
              <h2 className="mb-2 text-lg font-bold">Diatur di halaman lain</h2>
              <ul className="divide-y divide-border border border-border bg-white">
                {OTHER_SIZES.map(([label, size]) => (
                  <li key={label} className="flex justify-between gap-4 px-4 py-3 sm:px-5">
                    <span>{label}</span>
                    <span>{size}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </AdminShell>
    </>
  );
}
