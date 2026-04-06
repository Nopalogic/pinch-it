"use client";

import Link from "next/link";

import { SignUpForm } from "../components/sign-up-form";
import { useAuthRedirect } from "../hooks/use-auth-redirect";

export default function SignUpPage() {
  useAuthRedirect();

  return (
    <div className="relative container grid h-svh flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative h-full overflow-hidden bg-primary max-lg:hidden"></div>
      <div className="p-4 lg:p-8">
        <div className="mx-auto flex w-full max-w-sm flex-col justify-center space-y-4">
          <div className="flex flex-col space-y-2 text-start">
            <h2 className="text-lg font-semibold tracking-tight text-primary">
              Sign up
            </h2>
            <p className="text-sm text-muted-foreground space-x-1">
              <span>
                Enter your email and password to create an account. <br />
                Already have an account?
              </span>
              <Link
                href="/auth/sign-in"
                className="underline underline-offset-4 hover:text-primary"
              >
                Sign In
              </Link>
            </p>
          </div>
          <SignUpForm />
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
        </div>
      </div>
    </div>
  );
}
