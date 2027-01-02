import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/modules/ops-hub/components/ui/sidebar";

import OpsSidebar from "@/modules/ops-hub/components/ops-sidebar";

export default function OpsHubLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider defaultOpen={true}>
      {/* SIDEBAR OPS HUB */}
      <OpsSidebar />

      {/* MAIN CONTENT WRAPPER */}
      <SidebarInset className="min-w-0 bg-[#FBECEF]">

        {/* TEMPORARY SIDEBAR TRIGGER */}
        <div className="p-4">
          <SidebarTrigger className="cursor-pointer"/>
        </div>

        {/* TODO (Group B): Navbar Ops Hub */}

        {/* PAGE CONTENT */}
        <div className="flex-1 p-6">
          {children}
        </div>

      </SidebarInset>

      {/* TODO (Group B): Chatbox Ops Hub */}
    </SidebarProvider>
  );
}