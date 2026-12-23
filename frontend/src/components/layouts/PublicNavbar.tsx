"use client";

import Link from "next/link";
import Image from "next/image";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/layouts/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

export function PublicNavbar() {
  const { lang } = useLanguage();

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-amber-200/60 bg-[#FAF7F2]/90 px-4 backdrop-blur">
      <div className="flex items-center gap-2.5">
        <SidebarTrigger />

        {/* Mobile-only Brand Logo + Title */}
        <Link href="/" className="flex items-center gap-2 md:hidden">
          <Image
            src="/images/logo-iskcon.png"
            alt="ISKCON Mahendranagar"
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <span className="font-serif text-sm font-bold text-[#2C221E]">
            {lang === "np" ? "इस्कन महेन्द्रनगर" : "ISKCON Mahendranagar"}
          </span>
        </Link>

        {/* Desktop Greeting */}
        <span className="hidden text-sm font-medium text-[#2C221E] md:inline-block">
          {lang === "np"
            ? "हरे कृष्ण! श्री श्री राधा कृष्ण मन्दिरमा स्वागत छ"
            : "Hare Krishna! Welcome to Sri Sri Radha Krishna Mandir"}
        </span>
      </div>

      {/* Right Navbar Actions */}
      <div className="flex items-center gap-2.5">
        <LanguageSwitcher />
        <Button
          render={<Link href="/donate" />}
          nativeButton={false}
          size="sm"
          className="bg-[#E06D1B] text-white hover:bg-[#c95e14]"
        >
          {lang === "np" ? "सेवा दान" : "Donate Seva"}
        </Button>
      </div>
    </header>
  );
}
