import { useCallback, useState } from "react";

import { CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Link } from "../types";

export function LinkShareDialog({
  data,
  ...props
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: Omit<Link, "clicks" | "createdAt">;
}) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      const baseUrl =
        typeof window !== "undefined" ? window.location.origin : "";
      await navigator.clipboard.writeText(`${baseUrl}/${data.shortCode}`);

      setIsCopied(true);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }, [data.shortCode]);
  return (
    <Dialog {...props}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share your PinchIt Link</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="flex justify-between items-center h-12 w-full min-w-0 rounded-lg border border-input px-3 py-1 text-base">
          <h4>{`pinch.it/${data.shortCode}`}</h4>
          <Button onClick={handleCopy}>
            <CopyIcon />
            <span>{isCopied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
