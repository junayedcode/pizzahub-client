import { requireUser } from "@/lib/core/server";
import { headers } from "next/headers";
import {redirect} from "next/navigation";

export default async function DashboardIndex(){
    const user = await requireUser()
    // await auth.api.getSeaaion({headers:await headers()})
    redirect(`/dashboard/${user.role}`)
}