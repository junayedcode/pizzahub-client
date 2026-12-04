
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const getSession = async () => {
  return await auth.api.getSession({
    headers: await headers(),
  });
};

export const getToken = async () => {
  const session = await getSession();

  if (!session) redirect("/login");

  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  if (!token) redirect("/unauthorized");

  return token;
};

export const authFetch = async (
  api: string,
  options: RequestInit = {}
) => {
  const token = await getToken();

  const requestHeaders = new Headers(options.headers);
  requestHeaders.set("Authorization", `Bearer ${token}`);

  return await fetch(api, {
    ...options,
    headers: requestHeaders,
  });
};

export const requireUser = async () => {
  const session = await getSession();
  const user = session?.user;

  if (!user) redirect("/login");

  return user;
};

export const requiredRole = async (
  role: "admin" | "vendor" | "customer"
) => {
  const user = await requireUser();

  if (user.role !== role) {
    redirect("/unauthorized");
  }

  return user;
};
