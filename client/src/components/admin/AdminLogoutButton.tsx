import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/lib/admin-auth";
import { loginPathForPortal, portalFromPath } from "@shared/admin-portals";

export default function AdminLogoutButton() {
  const [location] = useLocation();
  const { toast } = useToast();
  const { logout } = useAdminAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    const portal = portalFromPath(location) ?? "main";
    const ok = await logout();
    if (ok) {
      window.location.replace(loginPathForPortal(portal));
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
