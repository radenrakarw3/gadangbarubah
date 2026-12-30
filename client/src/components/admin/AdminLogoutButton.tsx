import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/lib/admin-auth";
import { ADMIN_LOGIN_PATH } from "@shared/admin-portals";

export default function AdminLogoutButton() {
  const { toast } = useToast();
  const { logout } = useAdminAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    const ok = await logout();
    if (ok) {
      window.location.replace(ADMIN_LOGIN_PATH);
      return;
    }
    toast({
      title: "Belum bisa keluar",
      description: "Periksa koneksi internet lalu coba lagi.",
      variant: "destructive",
    });
    setLoggingOut(false);
  };

  return (
    <Button
      variant="ghost"
      onClick={handleLogout}
      disabled={loggingOut}
      data-testid="button-admin-logout"
    >
      Keluar
    </Button>
  );
}
