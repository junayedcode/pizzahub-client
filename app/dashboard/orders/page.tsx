import { requiredRole } from "@/lib/core/server";
import CustomerOrdersClient from "./orders-client";

export default async function CustomerOrdersPage() {
  await requiredRole("customer");

  return <CustomerOrdersClient />;
}
