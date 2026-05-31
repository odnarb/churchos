import { Navigate, Outlet, useLocation } from "react-router";
import { isAuthed } from "../auth";

export function RequireAuth() {
  const loc = useLocation();
  if (!isAuthed()) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return <Outlet />;
}
