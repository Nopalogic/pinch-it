"use client";

import { Button } from "@/components/ui/button";

import { useSignUpForm } from "../hooks/use-sign-up-form";
import { AuthFormField } from "./auth-form-field";
import { OAuthSection } from "./oauth-section";

export function SignUpForm() {
  const { form, onSubmit } = useSignUpForm();
  const { isSubmitting } = form.formState;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-3">
      <AuthFormField
        name="name"
        control={form.control}
        label="Name"
        placeholder="your name"
      />
      <AuthFormField
        name="email"
        control={form.control}
        label="Email"
        placeholder="mail@example.com"
        type="email"
      />
      <AuthFormField
        name="password"
        control={form.control}
        label="Password"
        placeholder="your password"
        type="password"
      />

      <Button className="mt-2" disabled={isSubmitting}>
        Sign Up
      </Button>

      <OAuthSection isSubmitting={isSubmitting} />
    </form>
  );
}
