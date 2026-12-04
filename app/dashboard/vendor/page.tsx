import { requiredRole } from "@/lib/core/server";
import VendorDashboardClient from "./vendor-dashboard-client";

export default async function VendorDashboard() {
  await requiredRole("vendor");

  return <VendorDashboardClient />;
}