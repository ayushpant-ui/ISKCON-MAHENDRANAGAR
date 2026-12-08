import Link from "next/link";
import Image from "next/image";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layouts/AppSidebar";
import { Button } from "@/components/ui/button";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar isAdmin={false} />
      <SidebarInset className="min-w-0 bg-[#FAF7F2]">
        {/* Top Utility Navbar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-amber-200/60 bg-[#FAF7F2]/90 px-4 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <SidebarTrigger />

            {/* Mobile-only Brand Logo + Title (since sidebar is collapsed into drawer on mobile) */}
            <Link href="/" className="flex items-center gap-2 md:hidden">
              <Image
                src="/images/logo-iskcon.png"
                alt="ISKCON Mahendranagar"
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <span className="font-serif text-sm font-bold text-[#2C221E]">
                ISKCON Mahendranagar
              </span>
            </Link>

            {/* Desktop Greeting */}
            <span className="hidden text-sm font-medium text-[#2C221E] md:inline-block">
              Hare Krishna! Welcome to Sri Sri Radha Krishna Mandir
            </span>
          </div>

          {/* Right Navbar Actions */}
          <div className="flex items-center gap-2">
            <Button
              render={<Link href="/donate" />}
              nativeButton={false}
              size="sm"
              className="bg-[#E06D1B] text-white hover:bg-[#c95e14]"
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