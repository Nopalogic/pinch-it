import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Skeleton placeholder for LinkDetailPage.
 * Each Skeleton block mirrors the dimensions and position of its real counterpart
 * so the layout does not shift when data arrives.
 */
export function LinkDetailSkeleton() {
  return (
    <section className="space-y-4">
      {/* Back button */}
      <Skeleton className="h-9 w-32 rounded-md" />

      <Card>
        <CardContent>
          {/* Header row: title + action buttons */}
          <div className="flex justify-between items-start">
            <div className="space-y-2 max-w-md">
              <Skeleton className="h-7 w-72 rounded" />
              <Skeleton className="h-7 w-48 rounded" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="size-9 rounded-md" />
              <Skeleton className="h-9 w-24 rounded-md" />
            </div>
          </div>

          {/* Short URL */}
          <Skeleton className="mt-3 h-5 w-40 rounded" />

          {/* Original URL row */}
          <div className="flex items-center gap-2 mt-2">
            <Skeleton className="size-4 rounded shrink-0" />
            <Skeleton className="h-4 w-64 rounded" />
          </div>

          <Separator className="my-2" />

          {/* Created at */}
          <Skeleton className="h-5 w-48 rounded" />
        </CardContent>
      </Card>
    </section>
  );
}
