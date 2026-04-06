"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  useSidebar,
} from "@/components/ui/sidebar";

import { type NavGroup as NavGroupProps, type NavItem } from "./types";

export function NavItems({ title, items }: NavGroupProps) {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      {title && <SidebarGroupLabel>{title}</SidebarGroupLabel>}
      <SidebarMenu>
        {items.map((item) => {
          const key = `${item.title}-${item.url}`;

          if (!item.url && !item.items) {
            return (
              <SidebarMenuItem key={key}>
                <SidebarMenuButton tooltip={item.title}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          }

          return <SidebarMenuLink key={key} href={pathname} item={item} />;
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}

export function NavItemsSkeleton() {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <SidebarMenuSkeleton key={index} />
          ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function SidebarMenuLink({ item, href }: { item: NavItem; href: string }) {
  const { setOpenMobile } = useSidebar();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={checkIsActive(href, item)}
        tooltip={item.title}
      >
        <Link href={item.url} onClick={() => setOpenMobile(false)}>
          {item.icon && <item.icon />}
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function checkIsActive(href: string, item: NavItem) {
  return (
    href === item.url || // /endpint
    href.split("?")[0] === item.url || // endpoint?search=param
    href.split("/")[2] === item.url?.split("/")[2] // /path/path
  );
}
