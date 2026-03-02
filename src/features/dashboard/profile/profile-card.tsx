import { zodResolver } from "@hookform/resolvers/zod";
import { useRouteContext } from "@tanstack/react-router";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { AvatarUpload } from "@/components/custom/avatar-upload";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { authClient } from "@/lib/auth-client";
import { ChangePasswordDialog } from "./change-password-dialog";

const profileSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.email(),
  image: z.url().optional(),
});

type ProfileSchema = z.infer<typeof profileSchema>;

export function ProfileCard() {
  const { user } = useAuth();
  const { queryClient } = useRouteContext({ from: "/_authed" });

  const form = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      image: user?.image ?? undefined,
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    console.log(data);

    const { error } = await authClient.updateUser({
      name: data.name,
      image: data.image,
    });

    if (error) {
      console.error(error);
      return;
    }

    toast.success("Profile updated successfully");
    void queryClient.invalidateQueries({ queryKey: ["user"] });
  });

  const loading = form.formState.isSubmitting;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Manage your profile</CardDescription>
        <CardAction>
          <ChangePasswordDialog />
        </CardAction>
      </CardHeader>

      <CardContent>
        <form method="post" onSubmit={onSubmit}>
          <FieldGroup>
            <AvatarUpload
              className=""
              defaultAvatar={user?.image ?? undefined}
              onFileChange={(file) => {
                console.log(file);
              }}
            />

            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>

                  <Input {...field} />

                  {fieldState.invalid && (
                    <FieldError>
                      {fieldState.error?.message ?? "Invalid name"}
                    </FieldError>
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>

                  <Input type="email" disabled {...field} />

                  {fieldState.invalid && (
                    <FieldError>
                      {fieldState.error?.message ?? "Invalid email"}
                    </FieldError>
                  )}
                </Field>
              )}
            />

            <Field>
              <Button type="submit">{loading ? "Saving..." : "Save"}</Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
