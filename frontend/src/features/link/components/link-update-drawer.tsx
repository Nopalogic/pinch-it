import { useUpdateForm } from "../hooks/use-update-form";
import type { Link } from "../types";
import { LinkFormDrawer } from "./link-form-drawer";

interface LinkUpdateDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: Omit<Link, "clicks" | "createdAt">;
}

export function LinkUpdateDrawer({
  open,
  onOpenChange,
  data,
}: LinkUpdateDrawerProps) {
  const { form, onSubmit } = useUpdateForm({
    data,
    onSuccess: () => onOpenChange(false),
  });

  return (
    <LinkFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title="Update link"
      description="Edit your shortened link."
      form={form}
      onSubmit={onSubmit}
    />
  );
}
