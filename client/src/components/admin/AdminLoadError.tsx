import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/** Dipakai saat data gagal dibuka, supaya tidak dikira datanya kosong atau hilang. */
export default function AdminLoadError({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <Card role="alert">
      <CardContent className="space-y-3 py-10 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-amber-600" aria-hidden />
        <p className="font-semibold">{what} belum bisa dibuka</p>
        <p className="mx-auto max-w-md text-sm text-muted-foreground">
          Ini gangguan koneksi atau sesi login, bukan tanda datanya terhapus. Coba muat ulang. Kalau
          masih sama, keluar lalu login lagi.
        </p>
        <Button variant="outline" onClick={onRetry}>
          Muat ulang
        </Button>
      </CardContent>
    </Card>
  );
}
