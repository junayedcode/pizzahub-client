
import { requiredRole } from "@/lib/core/server";
import CustomerDashboardClient from "./customer-dashboard-client";

export default async function CustomerDashboard() {
  await requiredRole("customer");

  return <CustomerDashboardClient />;
}
