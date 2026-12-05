import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../lib/api";
import type { ReactNode } from "react";

/** Redirects to the admin login if there is no stored session token. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  if (!isLoggedIn()) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}
