import { requireUser } from "@/lib/core/server";
import { redirect } from "next/navigation";

export default async function DashboardIndex() {
  const user = await requireUser();

  redirect(`/dashboard/${user.role}`);
}