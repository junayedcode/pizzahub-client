import { requireUser } from "@/lib/core/server";
import ProfileClient from "./profile-client";

export default async function ProfilePage() {
  const user = await requireUser();

  const profileUser = user as typeof user & {
    role?: string;
    phone?: string;
    businessName?: string;
    subscriptionPlan?: string;
    subscriptionExpiresAt?: string | null;
    isBlocked?: boolean;
    createdAt?: string;
  };

  return (
    <ProfileClient
      user={{
        _id: user.id,
        name: user.name ?? "",
        email: user.email ?? "",
        image: user.image ?? "",
        phone: profileUser.phone ?? "",
        role: profileUser.role ?? "customer",
        businessName: profileUser.businessName ?? "",
        subscriptionPlan: profileUser.subscriptionPlan ?? "free",
        subscriptionExpiresAt: profileUser.subscriptionExpiresAt ?? null,
        isBlocked: profileUser.isBlocked === true,
        createdAt: profileUser.createdAt ?? null,
      }}
    />
  );
}
