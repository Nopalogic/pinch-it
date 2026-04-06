"use client";

import { Loader2, LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useSignInForm } from "../hooks/use-sign-in-form";
import { AuthFormField } from "./auth-form-field";
import { OAuthSection } from "./oauth-section";

export function SignInForm() {
  const { form, onSubmit } = useSignInForm();
  const { isSubmitting } = form.formState;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-3">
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
        {isSubmitting ? <Loader2 className="animate-spin" /> : <LogIn />}
        Sign in
      </Button>

      <OAuthSection isSubmitting={isSubmitting} />
    </form>
  );
}
