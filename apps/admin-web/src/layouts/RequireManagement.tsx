import { Navigate, Outlet } from "react-router-dom";
import { useAdmin, type AdminCapability } from "./AdminLayout";

export function RequireManagement({ capability = "canManage" }: { capability?: AdminCapability }) {
  const admin = useAdmin();
  return admin[capability] ? <Outlet context={admin} /> : <Navigate to="/403" replace />;
}
