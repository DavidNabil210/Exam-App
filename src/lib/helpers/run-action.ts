import { getErrorMessage } from "./get-error-message";

export type ActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; message: string };

export async function runAction<T>(apiCall: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    const data = await apiCall();
    return { success: true, data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}