"use server";

import { revalidatePath } from "next/cache";
import { getAccessToken } from "@/lib/auth/token";
import {
  createDiploma,
  deleteDiploma,
  setDiplomaImmutable,
  updateDiploma,
} from "@/lib/api/admin/diplomas.admin.api";
import { diplomaSchema, type DiplomaFields } from "@/lib/schemas/diploma.schema";
import { runAction, type ActionResult } from "@/lib/helpers/run-action";

const NOT_LOGGED_IN = { success: false, message: "Please log in again" } as const;


function toRequest(values: DiplomaFields) {
  return {
    title: values.title,
    ...(values.description && { description: values.description }),
    ...(values.image && { image: values.image }),
  };
}

export async function createDiplomaAction(values: DiplomaFields): Promise<ActionResult<string>> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = diplomaSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(async () => {
    const { diploma } = await createDiploma(token, toRequest(parsed.data));
    return diploma.id; 
  });

  if (result.success) revalidatePath("/admin/diplomas");
  return result;
}

export async function updateDiplomaAction(
  id: string,
  values: DiplomaFields
): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = diplomaSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(() =>
    updateDiploma(token, id, {
      ...toRequest(parsed.data),
      description: parsed.data.description, 
    })
  );

  if (result.success) revalidatePath("/admin/diplomas", "layout"); 
  return result;
}

export async function deleteDiplomaAction(id: string): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const result = await runAction(() => deleteDiploma(token, id));
  if (result.success) revalidatePath("/admin/diplomas");
  return result;
}

export async function setDiplomaImmutableAction(
  id: string,
  immutable: boolean
): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const result = await runAction(() => setDiplomaImmutable(token, id, immutable));
  if (result.success) revalidatePath("/admin/diplomas", "layout");
  return result;
}