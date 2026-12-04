
import { requireUser } from "@/lib/core/server";
import ProfileClient from "./profile-client";

export default async function ProfilePage() {
  const user = await requireUser();

  const profileUser = user as typeof user & {
    role?: string;
    phone?: string;
  };

  return (
    <ProfileClient
      user={{
        name: user.name ?? "",
        email: user.email ?? "",
        image: user.image ?? "",
        phone: profileUser.phone ?? "",
        role: profileUser.role ?? "customer",
      }}
    />
  );
}
