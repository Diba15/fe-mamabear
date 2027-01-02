"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Package,
  FlaskConical,
  ChartNoAxesCombined,
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "./ui/sidebar";

import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

// NAVIGATION ITEMS
const navigationItems = [
  {
    title: "Dashboard",
    href: "/ops-hub",
    icon: LayoutDashboard,
  },
  {
    title: "Order hub",
    href: "/ops-hub/orderHub",
    icon: ClipboardList,
  },
  {
    title: "Stock & warehouse",
    href: "/ops-hub/stock",
    icon: Package,
  },
  {
    title: "Production",
    href: "/ops-hub/production",
    icon: FlaskConical,
    badge: "Phase 2",
  },
  {
    title: "Sales",
    href: "/ops-hub/sales",
    icon: ChartNoAxesCombined,
  },
];

export default function OpsSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="offcanvas"
      className="border-r border-[#EAD9DD] text-brown"
    >
      {/* SIDEBAR HEADER */}
      <SidebarHeader className="bg-white px-6 py-6">
        <h2 className="text-2xl font-semibold">Ops Hub</h2>

        <p className="text-sm">Internal operations</p>
      </SidebarHeader>

      {/* SIDEBAR CONTENT */}
      <SidebarContent className="bg-white">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.href === "/ops-hub"
                    ? pathname === item.href
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                        />
                      }
                      isActive={isActive}
                      className={`
                        h-11 rounded-full px-4 text-brown
                        transition-colors duration-200
                      ${
                      isActive
                        ? "bg-soft-pink hover:bg-soft-pink hover:text-brown"
                        : "hover:bg-soft-pink/50 hover:text-brown"
                      }
                        data-[active=true]:bg-soft-pink
                      data-[active=true]:text-brown
                      `}
                    >
                      <Icon />

                      <span>{item.title}</span>

                      {item.badge && (
                        <Badge className="ml-auto bg-soft-pink text-brown">
                          {item.badge}
                        </Badge>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* SIDEBAR FOOTER */}
      <SidebarFooter className="bg-white p-4">
        <div className="rounded-xl bg-[#FBECEF] p-4">
          <h3 className="text-sm font-semibold">Last import</h3>

          <p className="mt-2 text-sm">No recent import.</p>

          <Button
            variant="outline"
            disabled
            className="mt-3 w-full rounded-full border-[#694B3C] bg-transparent text-[#694B3C]"
          >
            Import new data
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
