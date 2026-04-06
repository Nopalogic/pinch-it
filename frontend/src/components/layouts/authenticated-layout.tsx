"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

import { AppSidebar } from "./sidebar";

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: authData, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !authData) {
      router.replace("/auth/sign-in");
    }
  }, [router, authData, isPending]);

  return (
    <SidebarProvider>
      <AppSidebar collapsible="icon" variant="floating" />
      <SidebarInset
        className={cn(
          "@container/content",
          "has-data-[layout=fixed]:h-svh",
          "peer-data-[variant=inset]:has-data-[layout=fixed]:h-[calc(100svh-(var(--spacing)*4))]",
        )}
      >
        <main className="px-4 py-4">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
