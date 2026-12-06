"use server";

import { getAccessToken } from "@/lib/auth/token";
import { uploadImage } from "@/lib/api/upload.api";
import { runAction, type ActionResult } from "@/lib/helpers/run-action";

const MAX_SIZE = 4 * 1024 * 1024; 
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export async function uploadImageAction(formData: FormData): Promise<ActionResult<string>> {
  const token = await getAccessToken();
  if (!token) return { success: false, message: "Please log in again" };

  const file = formData.get("image");
  if (!(file instanceof File)) return { success: false, message: "No image selected" };
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { success: false, message: "Only JPG, PNG, GIF or WEBP images are allowed" };
  }
  if (file.size > MAX_SIZE) return { success: false, message: "The image must be 4MB or less" };

  return runAction(() => uploadImage(token, file));
}