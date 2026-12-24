"use client";

import { Search } from "lucide-react";
import { EventCategory } from "@/types/event";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES: { value: EventCategory | "ALL"; en: string; np: string }[] = [
  { value: "ALL", en: "All Events", np: "सबै कार्यक्रम" },
  { value: "FESTIVAL", en: "Festivals", np: "पर्वहरू" },
  { value: "KIRTAN", en: "Kirtan", np: "कीर्तन" },
  { value: "YOUTH", en: "Youth", np: "युवा" },
  { value: "SATSANG", en: "Satsang", np: "सत्संग" },
];

interface EventsFilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: EventCategory | "ALL";
  onCategoryChange: (cat: EventCategory | "ALL") => void;
}

export function EventsFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: EventsFilterBarProps) {
  const { lang } = useLanguage();

  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2D6C3] bg-white p-4 sm:flex-row sm:items-center">
      <div className="relative max-w-md flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5D54]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={
            lang === "np"
              ? "कार्यक्रम वा पर्व खोज्नुहोस्..."
              : "Search festivals, kirtans, or venue..."
          }
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] py-2 pl-9 pr-3 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => onCategoryChange(cat.value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              selectedCategory === cat.value
                ? "bg-[#E06D1B] text-white"
                : "border border-[#E2D6C3] bg-[#FAF7F2] text-[#2C221E] hover:border-[#E06D1B]"
            }`}
          >
            {cat[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}
