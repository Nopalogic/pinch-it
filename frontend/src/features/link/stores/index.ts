import { createDialogStore } from "@/stores/create-dialog-store";

import { Link } from "../types";

export const useLinkDialog =
  createDialogStore<Omit<Link, "clicks" | "createdAt">>();
