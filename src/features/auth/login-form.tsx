import { zodResolver } from "@hookform/resolvers/zod";
import {
  IconBrandGithub,
  IconBrandGoogle,
  IconEye,
  IconEyeOff,
} from "@tabler/icons-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { authClient } from "@/lib/auth-client";
import { authQueryOptions } from "@/lib/auth-queries";
import { Route } from "@/routes/__root";
import { type LoginSchema, loginSchema } from "./form-schema";

export function LoginForm() {
  const { queryClient } = Route.useRouteContext();
  const navigate = useNavigate();
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const handleLogin = async (data: LoginSchema) => {
    console.log(data);

    const { error } = await authClient.signIn.email(data);
    if (error) {
      if (!error.message) error.message = "Something went wrong";
      toast.error(error.message, { duration: 7_000 });
      form.setValue("password", "");
      form.setFocus("email");
      return;
    }

    toast.success("Login successful");
    queryClient.invalidateQueries(authQueryOptions());
    await navigate({ to: "/" });
  };

  const loading = form.formState.isSubmitting;

  return (
    <form
      method="post"
      className="space-y-6"
      onSubmit={form.handleSubmit(handleLogin)}
    >
      <FieldGroup>
        <Field>
          <div className="text-lg text-center font-bold tracking-wide">
            Login
          </div>
          <span className="text-sm text-muted-foreground text-center">
            Enter your email and password to login to your account.
          </span>
        </Field>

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
                placeholder="iam@example.id"
                autoFocus
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="password"
          render={({ field, fieldState }) => {
            // biome-ignore lint/correctness/useHookAtTopLevel: this is a render prop
            const [showPassword, setShowPassword] = useState(false);
            return (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  <div className="">Password</div>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-muted-foreground hover:underline ml-auto"
                    tabIndex={-1}
                  >
                    Forgot password?
                  </Link>
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    type={showPassword ? "text" : "password"}
                    aria-invalid={fieldState.invalid}
                    placeholder="********"
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <IconEyeOff /> : <IconEye />}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            );
          }}
        />

        <Field>
          <Button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </Field>

        <FieldSeparator>Or</FieldSeparator>

        <Field className="grid gap-4 sm:grid-cols-2">
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              authClient.signIn.social({ provider: "github" });
            }}
          >
            <IconBrandGithub />
            <span>Continue with Github</span>
          </Button>
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              authClient.signIn.social({ provider: "google" });
            }}
            disabled
          >
            <IconBrandGoogle />
            <span>Continue with Google</span>
          </Button>
        </Field>
      </FieldGroup>

      <FieldDescription className="text-center">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium underline underline-offset-4"
        >
          Register
        </Link>
      </FieldDescription>
    </form>
  );
}
