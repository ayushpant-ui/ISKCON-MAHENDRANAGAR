import Link from "next/link";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layouts/AppSidebar";
import { Button } from "@/components/ui/button";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar isAdmin={false} />
      <SidebarInset className="bg-[#FAF7F2] min-w-0">
        {/* Top Utility Navbar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-amber-200/60 bg-[#FAF7F2]/90 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <span className="hidden text-sm font-medium text-[#2C221E] sm:inline-block">
              Hare Krishna! Welcome to Sri Sri Radha Krishna Mandir
            </span>
          </div>

          {/* Right Navbar Actions — Easy to expand with Language Toggle or Profile later */}
          <div className="flex items-center gap-2">
            <Button
              render={<Link href="/donate" />}
              size="sm"
              className="bg-[#E06D1B] hover:bg-[#c95e14] text-white"
            >
              Donate Seva
            </Button>
          </div>
        </header>

        {/* Main Page Content */}
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}