import { memo, useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import RouteFallback from "@/components/RouteFallback";
import { useAdminAuth } from "@/lib/admin-auth";
import {
  homePathForRole,
  ADMIN_LOGIN_PATH,
  roleAllowedForPortal,
  type AdminPortal,
} from "@shared/admin-portals";

function safeAdminNextPath(path: string): string {
  if (!path.startsWith("/admin") || path.startsWith("/admin/login")) {
    return "/admin";
  }
  return path;
}

export function ProtectedAdminRoute({
  portal,
  children,
}: {
  portal: AdminPortal;
  children: ReactNode;
}) {
  const [location, navigate] = useLocation();
  const { loading, user, role } = useAdminAuth();

  useEffect(() => {
    if (loading) return;

    if (user && role && !roleAllowedForPortal(role, portal)) {
      navigate(homePathForRole(role), { replace: true });
      return;
    }

    if (!user) {
      const next = portal === "main" ? `?next=${encodeURIComponent(safeAdminNextPath(location))}` : "";
      navigate(`${ADMIN_LOGIN_PATH}${next}`, { replace: true });
    }
  }, [loading, user, role, portal, location, navigate]);

  if (loading) return <RouteFallback />;

  if (!user || !role || !roleAllowedForPortal(role, portal)) {
    return <RouteFallback />;
  }

  return <>{children}</>;
}

export default memo(ProtectedAdminRoute);
