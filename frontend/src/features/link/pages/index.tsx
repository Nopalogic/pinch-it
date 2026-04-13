"use client";

import { Button } from "@/components/ui/button";

import { useGetLinks } from "../apis/get-links";
import { LinkCard, LinkCardSkeleton } from "../components/link-card";
import { EmptyLinks } from "../components/link-empty";
import { useLinkDialog } from "../stores";

export default function LinkPage() {
  const { setOpen } = useLinkDialog();
  const { data: shortUrls, isPending } = useGetLinks();
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Links</h2>
          <p className="text-muted-foreground">
            Here&apos;s a list of your links.
          </p>
        </div>
        <Button onClick={() => setOpen("create")}>Create Link</Button>
      </div>
      <div className="grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isPending ? (
          Array(3)
            .fill(null)
            .map((_, index) => <LinkCardSkeleton key={index} />)
        ) : shortUrls?.length ? (
          shortUrls.map((url) => <LinkCard key={url.id} {...url} />)
        ) : (
          <EmptyLinks />
        )}
      </div>
    </>
  );
}
