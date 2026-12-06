import "server-only";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function uploadImage(token: string, file: File) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${BASE_URL}/api/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  const result = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(result.message || "Could not upload the image");
  }

  const data = result.payload ?? result;
  return data.url as string;
}