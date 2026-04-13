"use client";

import { useCallback, useState } from "react";

import Link from "next/link";

import {
  CalendarIcon,
  CheckIcon,
  CopyIcon,
  CornerDownRightIcon,
  MousePointerClickIcon,
  PenIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useLinkDialog } from "../stores";
import { Link as LinkCardProps } from "../types";

const dateFormatter = new Intl.DateTimeFormat("en-ID", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function LinkCard({
  id,
  title,
  originalUrl,
  shortCode,
  clicks,
  createdAt,
}: LinkCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { setOpen } = useLinkDialog();

  const handleCopy = useCallback(async () => {
    try {
      const baseUrl =
        typeof window !== "undefined" ? window.location.origin : "";
      await navigator.clipboard.writeText(`${baseUrl}/${shortCode}`);

      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }, [shortCode]);

  const handleEdit = () => {
    setOpen("update", { id, title, originalUrl, shortCode });
  };

  const formattedDate = dateFormatter.format(new Date(createdAt));

  return (
    <Card className="transition-all hover:shadow-md">
      <CardContent className="flex justify-between gap-4">
        <div className="flex min-w-0 flex-1 flex-col space-y-4">
          <div className="space-y-1">
            <div className="flex items-start   justify-between gap-4">
              <div className="min-w-0 flex-1">
                <Link
                  href={`/u/links/${shortCode}`}
                  className="text-xl font-semibold line-clamp-1 hover:underline"
                  title={title}
                >
                  {title}
                </Link>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/${shortCode}`}
                    className="text-primary text-sm font-medium hover:underline"
                  >
                    pinch.it/{shortCode}
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-primary hover:bg-primary/10"
                    onClick={handleCopy}
                    aria-label="Copy short link"
                  >
                    {isCopied ? (
                      <CheckIcon className="size-4" />
                    ) : (
                      <CopyIcon className="size-4" />
                    )}
                  </Button>
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
                onClick={handleEdit}
                aria-label="Edit link"
              >
                <PenIcon className="size-4" />
              </Button>
            </div>

            <div className="flex items-start gap-2 text-muted-foreground">
              <CornerDownRightIcon className="size-4 shrink-0" />
              <Link
                href={originalUrl}
                className="text-sm line-clamp-1 hover:text-foreground hover:underline"
                title={originalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {originalUrl}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MousePointerClickIcon className="size-4" />
              <p>
                <span className="font-medium text-foreground">{clicks}</span>{" "}
                clicks
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <CalendarIcon className="size-4" />
              <p>{formattedDate}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function LinkCardSkeleton() {
  return (
    <Card>
      <CardContent className="flex justify-between gap-4 p-6">
        <div className="flex w-full flex-col space-y-4">
          <div className="grid gap-3">
            <Skeleton className="h-7 w-2/3 max-w-75" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="size-6 rounded-md" />
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Skeleton className="size-4" />
              <Skeleton className="h-4 w-1/2 max-w-100" />
            </div>
          </div>
        </div>
        <div className="shrink-0">
          <Skeleton className="size-9 rounded-md" />
        </div>
      </CardContent>
    </Card>
  );
}
