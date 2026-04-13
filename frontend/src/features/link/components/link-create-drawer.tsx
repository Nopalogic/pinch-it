import { useCreateForm } from "../hooks/use-create-form";
import { LinkFormDrawer } from "./link-form-drawer";

interface LinkCreateDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LinkCreateDrawer({
  open,
  onOpenChange,
}: LinkCreateDrawerProps) {
  const { form, onSubmit } = useCreateForm({
    onSuccess: () => onOpenChange(false),
  });

  return (
    <LinkFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title="Create link"
      description="Create a new shortened link."
      form={form}
      onSubmit={onSubmit}
    />
  );
}
