"use client";

import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SignInForm } from "../components/sign-in-form";
import { useAuthRedirect } from "../hooks/use-auth-redirect";

export default function SignInPage() {
  useAuthRedirect();

  return (
    <main className="flex h-screen w-full items-center justify-center bg-accent">
      <Card className="gap-4 md:max-w-md">
        <CardHeader>
          <CardTitle className="text-lg tracking-tight text-primary">
            Sign in
          </CardTitle>
          <CardDescription>
            Enter your email and password below to <br /> log into your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SignInForm />
          <p className="text-sm text-center text-muted-foreground space-x-1 mt-3">
            <span>Don&apos;t have an account?</span>
            <Link
              href="/auth/sign-up"
              className="underline underline-offset-4 hover:text-primary"
            >
              Sign Up
            </Link>
          </p>
        </CardContent>
        <CardFooter>
          <p className="px-8 text-center text-sm text-muted-foreground">
            By clicking sign in, you agree to our{" "}
            <a
              href="/terms"
              className="underline underline-offset-4 hover:text-primary"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/privacy"
              className="underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </a>
            .
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
