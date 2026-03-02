import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6),
    newPassword: z.string().min(6),
    confirmPassword: z.string().min(6),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
  });

type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export function ChangePasswordForm({ onSuccess }: { onSuccess?: () => void }) {
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    console.log(data);

    const { error } = await authClient.changePassword(data);
    if (error) {
      if (error.code === "INVALID_PASSWORD") {
        form.setError("currentPassword", {
          message: "Current password is incorrect",
        });
        form.setFocus("currentPassword");
        return;
      }

      console.error(error);
      if (!error.message) error.message = "Something went wrong";
      toast.error(error.message, { duration: 8_000 });
      return;
    }

    toast.success("Password changed successfully");
    form.reset();
    onSuccess?.();
  });

  const loading = form.formState.isSubmitting;

  return (
    <form action="post" onSubmit={onSubmit}>
      <FieldGroup>
        <Controller
          control={form.control}
          name="currentPassword"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel data-invalid={fieldState.invalid}>
                Current Password
              </FieldLabel>

              <Input
                id={field.name}
                type="password"
                placeholder="••••••••"
                {...field}
              />

              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="newPassword"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel data-invalid={fieldState.invalid}>
                New Password
              </FieldLabel>

              <Input
                id={field.name}
                type="password"
                placeholder="••••••••"
                {...field}
              />

              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel data-invalid={fieldState.invalid}>
                Confirm Password
              </FieldLabel>

              <Input
                id={field.name}
                type="password"
                placeholder="••••••••"
                {...field}
              />

              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </FieldGroup>
    </form>
  );
}
