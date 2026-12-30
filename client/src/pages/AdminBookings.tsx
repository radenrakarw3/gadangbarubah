import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import AdminLoadError from "@/components/admin/AdminLoadError";
import AdminShell from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downloadCsv } from "@/lib/csv";
import {
  RESERVATION_STATUS_LABELS,
  formatOutletLabel,
  formatReservationDate,
  waStatusLink,
  type ReservationRow,
  type ReservationStatus,
} from "@/lib/reservation-admin";
import { cn } from "@/lib/utils";

const OUTLET_FILTERS = [
  { id: "", label: "Semua" },
  { id: "pollux-cikarang", label: "Cikarang" },
  { id: "bintaro", label: "Bintaro" },
] as const;

const statusLabel = (row: ReservationRow) =>
  RESERVATION_STATUS_LABELS[row.status as ReservationStatus] ?? row.status;

export default function AdminBookings() {
  const [outlet, setOutlet] = useState("");
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, refetch } = useQuery<{ data: ReservationRow[] }>({
    queryKey: ["/api/admin/reservations"],
    refetchInterval: 60_000,
  });

  const rows = useMemo(() => {
    const word = search.trim().toLowerCase();
    return (data?.data ?? [])
      .filter((row) => !outlet || row.outlet === outlet)
      .filter((row) =>
        [row.namaLengkap, row.noWhatsApp, row.email].some((value) => value?.toLowerCase().includes(word)),
      )
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [data, outlet, search]);

  const download = () =>
    downloadCsv(
      `reservasi-gadang-barubah-${new Date().toLocaleDateString("sv-SE")}.csv`,
      ["Nama", "Nomor HP", "Email", "Outlet", "Tanggal", "Jam", "Jumlah tamu", "Meja", "Status", "Catatan"],
      rows.map((row) => [
        row.namaLengkap,
        row.noWhatsApp,
        row.email,
        formatOutletLabel(row.outlet),
        String(row.tanggalReservasi),
        row.waktuReservasi,
        row.jumlahTamu,
        row.tipeMeja === "vip" ? "VIP Room" : "Reguler",
        statusLabel(row),
        row.catatan,
      ]),
    );

  return (
    <>
      <Helmet>
        <title>Data reservasi - Admin Gadang Barubah</title>
      </Helmet>
      <AdminShell
        title="Data reservasi"
        subtitle="Semua nama, nomor HP, dan email yang masuk dari form reservasi tersimpan di sini."
        backHref="/admin"
        action={
          <Button onClick={download} disabled={rows.length === 0}>
            Unduh untuk Excel
          </Button>
        }
      >
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama, nomor HP, atau email"
            aria-label="Cari reservasi"
            className="h-11 bg-white text-base sm:max-w-sm"
          />
          <div className="flex gap-2">
            {OUTLET_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={outlet === item.id}
                onClick={() => setOutlet(item.id)}
                className={cn(
                  "min-h-11 border px-4 font-semibold",
                  outlet === item.id ? "border-brand bg-brand text-white" : "border-border bg-white hover:bg-muted",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <p className="text-muted-foreground">Memuat data...</p>
        ) : isError ? (
          <AdminLoadError what="Data reservasi" onRetry={() => refetch()} />
        ) : rows.length === 0 ? (
          <p className="border border-border bg-white px-5 py-10 text-center text-muted-foreground">
            {search || outlet ? "Tidak ada yang cocok dengan pencarian ini." : "Belum ada reservasi masuk."}
          </p>
        ) : (
          <ul className="divide-y divide-border border border-border bg-white">
            {rows.map((row) => (
              <li key={row.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="min-w-0">
                  <p className="text-[17px] font-semibold">{row.namaLengkap}</p>
                  <p className="break-words text-[15px]">
                    {row.noWhatsApp}
                    {row.email ? `, ${row.email}` : ""}
                  </p>
                  <p className="text-[15px] text-muted-foreground">
                    {formatOutletLabel(row.outlet)}, {formatReservationDate(String(row.tanggalReservasi))} pukul{" "}
                    {row.waktuReservasi}, {row.jumlahTamu} tamu
                  </p>
                  <p className="text-[15px] font-semibold text-brand">{statusLabel(row)}</p>
                </div>
                <Button variant="outline" asChild className="shrink-0">
                  <a href={waStatusLink(row)} target="_blank" rel="noopener noreferrer">
                    Kirim WA
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </AdminShell>
    </>
  );
}
