// Small API helpers used by client components.

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Get the Better Auth JWT from the same Next.js app.
export async function getAuthToken() {
  try {
    const response = await fetch("/api/auth/token", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (!response.ok) {
      return "";
    }

    const result = await response.json();
    return result.token || "";
  } catch (error) {
    console.error("Get token error:", error);
    return "";
  }
}

// Fetch a protected Express API with the Bearer token.
export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = await getAuthToken();
  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  return await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });
}

// Read a file as a base64 data URL.
export function readFileAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(String(reader.result || ""));
    };

    reader.onerror = () => {
      reject(new Error("Could not read image file"));
    };

    reader.readAsDataURL(file);
  });
}

// Upload selected image files to ImgBB through our backend.
export async function uploadImages(files: File[]) {
  const base64Images = [];

  for (const file of files) {
    const base64 = await readFileAsBase64(file);
    base64Images.push(base64);
  }

  const response = await apiFetch("/upload", {
    method: "POST",
    body: JSON.stringify({ images: base64Images }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Image upload failed");
  }

  return Array.isArray(result.data) ? result.data : [];
}

// Show a short date like 04 Dec 2026.
export function formatDate(value?: string) {
  if (!value) {
    return "N/A";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
