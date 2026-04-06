"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";

interface OAuthSectionProps {
  isSubmitting: boolean;
  onGoogleClick?: () => void;
}

/**
 * Reusable OAuth section: "Or continue with" divider + Google sign-in button.
 * Used by both SignInForm and SignUpForm.
 */
export function OAuthSection({
  isSubmitting,
  onGoogleClick,
}: OAuthSectionProps) {
  return (
    <>
      <div className="relative my-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
      <Button
        className="gap-2"
        variant="outline"
        type="button"
        disabled={isSubmitting}
        onClick={onGoogleClick}
      >
        <Image
          src="/icons/google.svg"
          alt="google"
          width={18}
          height={18}
          className="h-4 w-4"
        />
        <span>Google</span>
      </Button>
    </>
  );
}
