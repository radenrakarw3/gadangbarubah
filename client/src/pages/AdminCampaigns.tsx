import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { Helmet } from "react-helmet-async";
import AdminLoadError from "@/components/admin/AdminLoadError";
import AdminShell from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { shrinkImage } from "@/lib/shrink-image";
import { todayISO } from "@/lib/siteContent";
import type { Campaign } from "@shared/schema";

const CAMPAIGNS_KEY = ["/api/admin/campaigns"];
const emptyForm = () => ({ title: "", validFrom: todayISO(), validUntil: "" });

type State = "live" | "scheduled" | "ended" | "off";
const STATE_LABEL: Record<State, string> = {
  live: "Sedang tampil",
  scheduled: "Menunggu tanggal mulai",
  ended: "Sudah berakhir",
  off: "Tidak aktif",
};

function stateOf(campaign: Campaign): State {
  const now = Date.now();
  if (new Date(campaign.validUntil).getTime() < now) return "ended";
  if (campaign.status !== "active") return "off";
  return new Date(campaign.validFrom).getTime() > now ? "scheduled" : "live";
}

async function send(path: string, init: RequestInit) {
  const res = await apiFetch(path, init);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || "Coba lagi beberapa saat.");
  return body;
}

const day = (value: string | Date) => format(new Date(value), "d MMM yyyy", { locale: idLocale });

export default function AdminCampaigns() {
  const { toast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const { data, isLoading, isError, refetch } = useQuery<{ campaigns: Campaign[] }>({ queryKey: CAMPAIGNS_KEY });
  const campaigns = data?.campaigns ?? [];

  const done = (title: string, description?: string) => {
    toast({ title, description });
    queryClient.invalidateQueries({ queryKey: CAMPAIGNS_KEY });
  };
  const failed = (title: string) => (error: Error) =>
    toast({ title, description: error.message, variant: "destructive" });

  const create = useMutation({
    mutationFn: async (image: File) => {
      const body = new FormData();
      body.append("image", await shrinkImage(image, 1200));
      body.append("title", form.title.trim());
      body.append("validFrom", form.validFrom);
      body.append("validUntil", form.validUntil);
      return send("/api/admin/campaigns", { method: "POST", body });
    },
    onSuccess: () => {
      done(
        form.validFrom > todayISO() ? "Popup terjadwal" : "Popup sudah tampil di beranda",
        "Popup lain otomatis dimatikan.",
      );
      setForm(emptyForm());
      setFile(null);
    },
    onError: failed("Popup belum tersimpan"),
  });

  const toggle = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "active" | "inactive" }) =>
      send(`/api/admin/campaigns/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }),
    onSuccess: (_result, { status }) => done(status === "active" ? "Popup diaktifkan" : "Popup dimatikan"),
    onError: failed("Status belum berubah"),
  });

  const remove = useMutation({
    mutationFn: (id: string) => send(`/api/admin/campaigns/${id}`, { method: "DELETE" }),
    onSuccess: () => done("Popup dihapus"),
    onError: failed("Popup belum terhapus"),
  });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!file) {
      toast({ title: "Pilih gambar popup dulu", variant: "destructive" });
      return;
    }
    create.mutate(file);
  };

  const busy = toggle.isPending || remove.isPending;

  return (
    <>
      <Helmet>
        <title>Popup promo - Admin Gadang Barubah</title>
      </Helmet>
      <AdminShell
        title="Popup promo"
        subtitle="Satu gambar yang muncul saat beranda dibuka. Setiap tamu melihatnya sekali sehari."
        backHref="/admin"
      >
        <div className="space-y-10">
          <form onSubmit={submit} className="grid gap-6 border border-border bg-white p-5 sm:p-6 md:grid-cols-[260px_1fr]">
            <div>
              <label
                htmlFor="popup-image"
                className="flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden border border-dashed border-foreground/40 bg-muted text-center"
              >
                {preview ? (
                  <img src={preview} alt="Pratinjau popup" className="h-full w-full object-contain" />
                ) : (
                  <span className="px-6 text-[15px] text-muted-foreground">
                    Pilih gambar
                    <br />
                    1080 x 1080 px atau 1080 x 1350 px
                  </span>
                )}
              </label>
              <input
                id="popup-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => {
                  const next = event.target.files?.[0];
                  if (next) setFile(next);
                  event.currentTarget.value = "";
                }}
              />
              <p className="mt-2 text-sm text-muted-foreground">
                {file ? "Klik gambar untuk menggantinya." : "JPG, PNG, atau WebP. Gambar tampil utuh, tidak dipotong."}
              </p>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="popup-title">Judul popup</Label>
                <Input
                  id="popup-title"
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  placeholder="Contoh: Promo buka puasa"
                  required
                />
                <p className="text-sm text-muted-foreground">Dibacakan untuk tamu tunanetra, tidak tampil di layar.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="popup-from">Mulai tampil</Label>
                  <Input
                    id="popup-from"
                    type="date"
                    value={form.validFrom}
                    onChange={(event) => setForm({ ...form, validFrom: event.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="popup-until">Terakhir tampil</Label>
                  <Input
                    id="popup-until"
                    type="date"
                    min={form.validFrom}
                    value={form.validUntil}
                    onChange={(event) => setForm({ ...form, validUntil: event.target.value })}
                    required
                  />
                </div>
              </div>
              <Button type="submit" disabled={create.isPending} data-testid="button-create-campaign">
                {create.isPending ? "Menyimpan..." : "Simpan dan tampilkan"}
              </Button>
            </div>
          </form>

          <section>
            <h2 className="mb-3 text-lg font-bold">Popup yang sudah ada</h2>
            {isLoading ? (
              <p className="text-muted-foreground">Memuat popup...</p>
            ) : isError ? (
              <AdminLoadError what="Daftar popup" onRetry={() => refetch()} />
            ) : campaigns.length === 0 ? (
              <p className="text-muted-foreground">Belum ada popup. Isi form di atas untuk membuat yang pertama.</p>
            ) : (
              <ul className="divide-y divide-border border border-border bg-white">
                {campaigns.map((campaign) => {
                  const state = stateOf(campaign);
                  const active = campaign.status === "active";
                  return (
                    <li key={campaign.id} className="flex flex-wrap items-center gap-4 p-4 sm:px-5" data-testid={`campaign-${campaign.id}`}>
                      <img src={campaign.imagePath} alt="" className="h-20 w-20 shrink-0 bg-muted object-contain" />
                      <div className="min-w-[12rem] flex-1">
                        <p className="text-[17px] font-semibold">{campaign.title}</p>
                        <p className="text-[15px]">
                          {day(campaign.validFrom)} sampai {day(campaign.validUntil)}
                        </p>
                        <p className={state === "live" ? "text-[15px] font-semibold text-green-700" : "text-[15px] text-muted-foreground"}>
                          {STATE_LABEL[state]}, dilihat {campaign.viewCount} kali
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {state === "live" ? (
                          <Button asChild variant="outline">
                            <a href="/?campaign=1" target="_blank" rel="noopener noreferrer">
                              Lihat
                            </a>
                          </Button>
                        ) : null}
                        {state !== "ended" ? (
                          <Button
                            variant="outline"
                            disabled={busy}
                            onClick={() => toggle.mutate({ id: campaign.id, status: active ? "inactive" : "active" })}
                          >
                            {active ? "Matikan" : "Aktifkan"}
                          </Button>
                        ) : null}
                        <Button
                          variant="ghost"
                          disabled={busy}
                          onClick={() => {
                            if (window.confirm(`Hapus popup "${campaign.title}"?`)) remove.mutate(campaign.id);
                          }}
                        >
                          Hapus
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </AdminShell>
    </>
  );
}
