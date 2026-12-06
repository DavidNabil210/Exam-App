"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { profileSchema, type ProfileFields } from "@/lib/schemas/user.schema";
import { updateProfileAction } from "@/actions/user.actions";
import type { AppUser } from "@/lib/types/auth";
import { PhoneInput } from "@/components/shared/phone-input";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";
import { DeleteAccountDialog } from "./delete-account-dialog";

function toLocalPhone(phone: string | null) {
  return (phone ?? "").replace(/^\+?20/, "").replace(/^0/, "");
}

function toFormValues(user: AppUser): ProfileFields {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    phone: toLocalPhone(user.phone),
  };
}

export function ProfileForm({ user }: { user: AppUser }) {
  const router = useRouter();
  const { update } = useSession(); 
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFields>({
    resolver: zodResolver(profileSchema),
    defaultValues: toFormValues(user),
  });

  async function onSubmit(values: ProfileFields) {
    setServerError(undefined);

    const result = await updateProfileAction(values);

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    await update({ user: result.data });
    reset(toFormValues(result.data));
    router.refresh();

    toast.success("Your profile has been updated.");
  }

  const fieldClass = (hasError: boolean) => cn("auth-input", hasError && "auth-input-error");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="firstName" className="auth-label">
            First name
          </label>
          <input id="firstName" className={fieldClass(!!errors.firstName)} {...register("firstName")} />
          {errors.firstName && <p className="auth-field-error">{errors.firstName.message}</p>}
        </div>

        <div>
          <label htmlFor="lastName" className="auth-label">
            Last name
          </label>
          <input id="lastName" className={fieldClass(!!errors.lastName)} {...register("lastName")} />
          {errors.lastName && <p className="auth-field-error">{errors.lastName.message}</p>}
        </div>
      </div>

      {/* Username and email can't be changed with this API → read-only, not part of the form */}
      <div>
        <label htmlFor="username" className="auth-label">
          Username
        </label>
        <input
          id="username"
          value={user.username}
          readOnly
          className="auth-input cursor-not-allowed bg-gray-50 text-gray-500"
        />
      </div>

      <div>
        <label htmlFor="email" className="auth-label">
          Email
        </label>
        <input
          id="email"
          value={user.email ?? ""}
          readOnly
          className="auth-input cursor-not-allowed bg-gray-50 text-gray-500"
        />
      </div>

      <div>
        <label htmlFor="phone" className="auth-label">
          Phone
        </label>
        <PhoneInput id="phone" invalid={!!errors.phone} {...register("phone")} />
        {errors.phone && <p className="auth-field-error">{errors.phone.message}</p>}
      </div>

      <FormError message={serverError} />

      <div className="grid grid-cols-2 gap-3 pt-4">
        <DeleteAccountDialog />

        <button type="submit" disabled={isSubmitting || !isDirty} className="auth-button">
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}