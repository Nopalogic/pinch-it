"use client";

import { notFound, useParams, useRouter } from "next/navigation";

import {
  ChevronLeftIcon,
  CornerDownRightIcon,
  ShareIcon,
  TrashIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { useGetLinkDetail } from "../apis/get-link-detail";
import { LinkDetailSkeleton } from "../components/link-detail-skeleton";
import { useLinkDialog } from "../stores";
import { dateTimeFormat } from "../utils/date-time-format";

export default function LinkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { setOpen } = useLinkDialog();

  const { data: link, isLoading } = useGetLinkDetail({
    linkId: slug,
    queryConfig: { enabled: !!slug },
  });

  if (isLoading) return <LinkDetailSkeleton />;
  if (!link) notFound();

  return (
    <section className="space-y-4">
      <Button variant="ghost" onClick={() => router.back()}>
        <ChevronLeftIcon /> Back to list
      </Button>

      <Card>
        <CardContent>
          <div className="flex justify-between items-start">
            <h1 className="max-w-md font-bold text-2xl line-clamp-2">
              {link.title}
            </h1>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={() => setOpen("delete", link)}
              >
                <TrashIcon />
              </Button>
              <Button
                variant="secondary"
                onClick={() => setOpen("share", link)}
              >
                <ShareIcon /> Share
              </Button>
            </div>
          </div>

          <h3 className="text-primary text-base">{`pinch.it/${link.shortCode}`}</h3>

          <div className="flex items-start gap-2 text-muted-foreground">
            <CornerDownRightIcon className="size-4 shrink-0" />
            <h4 className="text-sm line-clamp-1 cursor-pointer">
              {link.originalUrl}
            </h4>
          </div>

          <Separator className="my-2" />

          <h4>{dateTimeFormat(link.createdAt)}</h4>
        </CardContent>
      </Card>
    </section>
  );
}
