"use server";

import { getAccessToken } from "@/lib/auth/token";
import { changePassword, deleteAccount, updateProfile } from "@/lib/api/users/users.api";
import {
  changePasswordSchema,
  profileSchema,
  type ChangePasswordFields,
  type ProfileFields,
} from "@/lib/schemas/user.schema";
import { runAction, type ActionResult } from "@/lib/helpers/run-action";
import type { AppUser } from "@/lib/types/auth";

const NOT_LOGGED_IN = { success: false, message: "Please log in again" } as const;

export async function updateProfileAction(values: ProfileFields): Promise<ActionResult<AppUser>> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  const { firstName, lastName, phone } = parsed.data;

  return runAction(async () => {
    const { user } = await updateProfile(token, {
      firstName,
      lastName,
      ...(phone && { phone: `0${phone}` }),
    });
    return user; 
  });
}

export async function changePasswordAction(values: ChangePasswordFields): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = changePasswordSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  return runAction(() => changePassword(token, parsed.data));
}

export async function deleteAccountAction(): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  return runAction(() => deleteAccount(token));
}