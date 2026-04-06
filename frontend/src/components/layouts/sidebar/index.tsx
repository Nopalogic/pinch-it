"use client";

import { ComponentProps } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { authClient } from "@/lib/auth-client";

import { AppTitle } from "./app-title";
import { NAV_ITEMS } from "./constants";
import { NavItems } from "./nav-items";
import { NavUser } from "./nav-user";

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  const { data: authData } = authClient.useSession();

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <AppTitle />
      </SidebarHeader>
      <SidebarContent>
        <NavItems items={NAV_ITEMS} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={authData?.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
