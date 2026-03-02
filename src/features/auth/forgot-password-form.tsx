import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type z from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { loginSchema } from "./form-schema";

const formSchema = loginSchema.pick({ email: true });

type FormSchema = z.infer<typeof formSchema>;

export function ForgotPasswordForm() {
  const [success, setSuccess] = useState(false);
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    form.clearErrors();
    console.log(data);

    const { data: response, error } = await authClient.requestPasswordReset({
      email: data.email,
    });

    console.log(response);
    if (error) {
      if (!error.message) error.message = "Something went wrong";
      toast.error(error.message, { duration: 7_000 });
      form.setFocus("email");
      form.setError("email", { message: error.message });
      return;
    }

    toast.success(response.message, { duration: 10_000 });
    setSuccess(true);
    return;
  });

  const loading = form.formState.isSubmitting;

  return (
    <form method="post" onSubmit={onSubmit}>
      <FieldGroup>
        <Field>
          <div className="text-lg text-center font-bold tracking-wide">
            Forgot Password
          </div>
          <span className="text-sm text-muted-foreground text-center">
            Enter your email address and we will send you a link to reset your
            password.
          </span>
        </Field>

        {success && (
          <Field>
            <div className="text-sm text-center text-green-500 bg-green-600/10 p-2 rounded-md">
              If your email is in our system, you will receive an email with
              instructions about how to reset your password in a few minutes.
            </div>
          </Field>
        )}

        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="x0k5o@example.com"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Field>
          <Button
            type="submit"
            className="w-full"
            disabled={loading || success}
          >
            {loading ? "Loading..." : "Reset Password"}
          </Button>
        </Field>

        <FieldDescription>
          Back to <Link to="/login">Login</Link>
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}
