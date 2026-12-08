"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { sidebarNavGroups, adminNavGroup } from "@/config/navigation";

export function AppSidebar({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon" variant="inset">
      {/* Sticky Temple Brand Header with Official Logo */}
      <SidebarHeader className="border-b border-amber-200/60 py-3">
        <Link
          href="/"
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-2.5 px-1.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
            <Image
              src="/images/logo-iskcon.png"
              alt="ISKCON Mahendranagar Logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
              priority
            />
          </div>

          <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
            <span className="font-serif text-sm font-bold leading-tight text-[#2C221E]">
              ISKCON Mahendranagar
            </span>
            <span className="text-[11px] text-muted-foreground">
              Hare Krishna Movement
            </span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Scrollable Navigation Groups */}
      <SidebarContent>
        {sidebarNavGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        render={<Link href={item.href} />}
                        isActive={isActive}
                        tooltip={item.title}
                        onClick={() => setOpenMobile(false)}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {item.badge && (
                        <SidebarMenuBadge className="bg-amber-100 text-amber-800">
                          {item.badge}
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        {/* Conditional Admin Section */}
        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>{adminNavGroup.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminNavGroup.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={pathname.startsWith(item.href)}
                      tooltip={item.title}
                      onClick={() => setOpenMobile(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      {/* Sticky Bottom Footer */}
      <SidebarFooter className="border-t border-amber-200/60 p-3 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
        <p className="truncate">Bhimdatta, Kanchanpur</p>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}