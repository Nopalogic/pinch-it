import { useRouter } from "next/navigation";

import { deleteCookie } from "cookies-next/client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";

import { authClient } from "@/lib/auth-client";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignOutDialog({ open, onOpenChange }: DialogProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          deleteCookie("token");
          router.replace("/auth/sign-in");
        },
      },
    });
  };

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Sign out"
      desc="Are you sure you want to sign out? You will need to sign in again to access your account."
      confirmText="Sign out"
      destructive
      handleConfirm={handleSignOut}
      className="sm:max-w-sm"
    />
  );
}
