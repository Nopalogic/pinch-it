import { LinkIcon } from "lucide-react";

export function EmptyLinks() {
  return (
    <div className="h-full bg-muted/30 rounded-md flex flex-col items-center py-4 gap-4">
      <div className="size-8 rounded-md bg-accent flex items-center justify-center">
        <LinkIcon size={16} />
      </div>
      <div className="text-center">
        <h2 className="font-semibold text-lg">No Short URLs</h2>
        <p className="max-w-xs text-pretty">
          You haven&apos;t created any short urls yet. Get started by creating
          your first short url.
        </p>
      </div>
    </div>
  );
}
