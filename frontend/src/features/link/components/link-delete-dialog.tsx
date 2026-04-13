"use client";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";

import { useDeleteLink } from "../apis/delete-link";
import { Link } from "../types";

export function LinkDeleteDialog({
  data,
  ...props
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: Omit<Link, "clicks" | "createdAt">;
}) {
  const router = useRouter();

  const { mutate: deleteLink } = useDeleteLink({
    mutationConfig: {
      onSuccess: () => {
        props.onOpenChange(false);
        router.replace("/u/links");
        toast.success("Link deleted successfully");
      },
    },
  });

  return (
    <ConfirmDialog
      {...props}
      title="Delete link"
      desc="Are you sure you want to delete this link? This action will be undone."
      confirmText="Delete link"
      destructive
      handleConfirm={() => deleteLink(data.id)}
      className="sm:max-w-sm"
    />
  );
}
