"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { apiFetch } from "@/lib/api";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "DEVOTEE";
}

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  useEffect(() => {
    apiFetch<AdminUser>("/auth/me")
      .then((user) => {
        if (user.role !== "ADMIN") {
          router.replace("/admin/login");
          return;
        }
        setAdmin(user);
      })
      .catch(() => {
        router.replace("/admin/login");
      });
  }, [router]);

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF7F2]">
        <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset className="min-w-0 bg-[#FAF7F2]">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-amber-200/60 bg-[#FAF7F2]/90 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <span className="text-sm font-semibold text-[#2C221E]">
              Temple Admin Panel
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            Hare Krishna, <strong className="text-[#2C221E]">{admin.name}</strong>
          </span>
        </header>

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}