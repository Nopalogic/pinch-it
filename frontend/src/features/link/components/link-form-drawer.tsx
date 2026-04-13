import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer";

import { useMediaQuery } from "@/hooks/use-media-query";

import type { LinkType } from "../validations";
import { LinkFormFields } from "./link-form-fields";

/** Unique id for the form element so the footer submit button can reference it. */
const FORM_ID = "links-form";

interface LinkFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  form: UseFormReturn<LinkType>;
  onSubmit: SubmitHandler<LinkType>;
}

/**
 * Drawer shell shared by LinkCreateDrawer and LinkUpdateDrawer.
 * Owns the responsive direction logic, header, scrollable form body,
 * and footer — the two concrete drawers only differ in title/description
 * and which form hook they use.
 */
export function LinkFormDrawer({
  open,
  onOpenChange,
  title,
  description,
  form,
  onSubmit,
}: LinkFormDrawerProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Drawer
      open={open}
      onOpenChange={(isOpen) => {
        onOpenChange(isOpen);
        if (!isOpen) form.reset();
      }}
      direction={isMobile ? "bottom" : "right"}
    >
      <DrawerContent>
        <DrawerHeader className="text-start">
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>

        <form
          id={FORM_ID}
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex-1 space-y-6 overflow-y-auto px-4"
        >
          <LinkFormFields control={form.control} />
        </form>

        <DrawerFooter className="gap-2">
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
          <Button form={FORM_ID} type="submit">
            Save changes
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
