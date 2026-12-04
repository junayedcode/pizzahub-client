import { requiredRole } from "@/lib/core/server";
import AdminDashboardClient from "./admin-dashboard-client";

export default async function AdminDashboard() {
  await requiredRole("admin");

  return <AdminDashboardClient />;
}