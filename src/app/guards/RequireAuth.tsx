import { Navigate, useLocation } from "react-router";
import type { ReactNode } from "react";
import { useAuth } from "../../features/auth/authContext";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p role="status">Checking your session...</p>;
  }

  if (!session) {
    return <Navigate replace to="/login" state={{ from: location.pathname }} />;
  }

  if (!session.user.email_confirmed_at) {
    return <Navigate replace to="/verify-email" />;
  }

  return children;
}
