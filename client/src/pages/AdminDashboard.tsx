import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import AdminLoadError from "@/components/admin/AdminLoadError";
import AdminShell from "@/components/admin/AdminShell";
import type { CateringInquiry, Reservation } from "@shared/schema";

type AdminLink = { href: string; title: string; description: string; count?: number };

function LinkGroup({ title, links }: { title: string; links: AdminLink[] }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-bold">{title}</h2>
      <ul className="divide-y divide-border border border-border bg-white">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex min-h-[72px] items-center gap-4 px-4 py-3 hover:bg-muted sm:px-5">
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-semibold">{link.title}</span>
                <span className="block text-[15px] text-muted-foreground">{link.description}</span>
              </span>
              {link.count ? (
                <span className="shrink-0 rounded-full bg-brand px-3 py-1 text-sm font-semibold text-white">
                  {link.count} baru
                </span>
              ) : null}
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Halaman pertama admin utama. Kasir cabang langsung masuk ke daftar reservasi. */
export default function AdminDashboard() {
  const reservations = useQuery<{ data: Reservation[] }>({
    queryKey: ["/api/admin/reservations?status=pending"],
    refetchInterval: 60_000,
  });
  const inquiries = useQuery<{ data: CateringInquiry[] }>({
    queryKey: ["/api/admin/catering-inquiries"],
    refetchInterval: 60_000,
  });
  const failed = reservations.isError || inquiries.isError;

  return (
    <>
      <Helmet>
        <title>Admin Gadang Barubah</title>
      </Helmet>
      <AdminShell title="Mau mengerjakan apa?">
        <div className="space-y-8">
          {failed ? (
            <AdminLoadError
              what="Data"
              onRetry={() => {
                reservations.refetch();
                inquiries.refetch();
              }}
            />
          ) : null}
          <LinkGroup
            title="Pelanggan"
            links={[
              {
                href: "/admin/bookings",
                title: "Data reservasi",
                description: "Nama, nomor HP, dan email tamu dari kedua cabang. Bisa diunduh ke Excel.",
                count: reservations.data?.data.length,
              },
              {
                href: "/admin/inquiries",
                title: "Permintaan katering dan kemitraan",
                description: "Orang yang mengisi form acara. Balas lewat WhatsApp dari sini.",
                count: inquiries.data?.data.filter((row) => row.status === "pending").length,
              },
            ]}
          />
          <LinkGroup
            title="Isi website"
            links={[
              { href: "/admin/whats-on", title: "Artikel", description: "Tulis dan terbitkan Kabar Terkini." },
              { href: "/admin/teks", title: "Teks halaman", description: "Ubah kalimat di semua halaman." },
              { href: "/admin/media", title: "Foto website", description: "Ganti foto, lengkap dengan ukuran yang pas." },
              { href: "/admin/menu", title: "Menu makanan", description: "Tambah hidangan, foto, dan kategori." },
              { href: "/admin/campaigns", title: "Popup promo", description: "Gambar promo yang muncul di beranda." },
            ]}
          />
          <LinkGroup
            title="Pengaturan"
            links={[
              { href: "/admin/users", title: "Akun admin dan kasir", description: "Tambah atau hapus akun." },
            ]}
          />
        </div>
      </AdminShell>
    </>
  );
}
