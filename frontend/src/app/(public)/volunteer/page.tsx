"use client";

import { Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VolunteerForm } from "@/components/volunteer/VolunteerForm";

export default function VolunteerPage() {
  const { lang } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-2xl border border-[#E2D6C3] bg-gradient-to-r from-[#2C221E] to-[#3D2B22] p-6 text-[#FAF7F2] md:p-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200">
          <Users className="h-3.5 w-3.5 text-amber-400" />
          <span>{lang === "np" ? "स्वयंसेवक सेवा" : "Join Our Seva Team"}</span>
        </div>
        <h1 className="mt-2 font-serif text-2xl font-bold text-white md:text-3xl">
          {lang === "np" ? "स्वयंसेवक दर्ता" : "Become a Temple Volunteer"}
        </h1>
        <p className="mt-1 text-xs text-amber-100/85 md:text-sm">
          {lang === "np"
            ? "प्रसाद वितरण, पर्व व्यवस्थापन, कीर्तन र युवा कार्यक्रमहरूमा सहभागी हुन दर्ता गर्नुहोस्।"
            : "Serve Sri Sri Radha Krishna in prasadam distribution, festivals, kirtan, and youth outreach."}
        </p>
      </section>

      <VolunteerForm />
    </div>
  );
}
