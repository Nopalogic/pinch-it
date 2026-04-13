'use client'

import { useLinkDialog } from "../stores";
import { LinkCreateDrawer } from "./link-create-drawer";
import { LinkDeleteDialog } from "./link-delete-dialog";
import { LinkShareDialog } from "./link-share-dialog";
import { LinkUpdateDrawer } from "./link-update-drawer";

export function LinkDialogs() {
  const { open, data, close } = useLinkDialog();

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) close();
  };

  return (
    <>
      {open === "create" && (
        <LinkCreateDrawer open onOpenChange={handleOpenChange} />
      )}
      {open === "update" && data && (
        <LinkUpdateDrawer open onOpenChange={handleOpenChange} data={data} />
      )}
      {open === "delete" && data && (
        <LinkDeleteDialog open onOpenChange={handleOpenChange} data={data} />
      )}
      {open === "share" && data && (
        <LinkShareDialog open onOpenChange={handleOpenChange} data={data} />
      )}
    </>
  );
}
